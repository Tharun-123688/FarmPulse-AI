import gc
from io import BytesIO
import json
import os
from pathlib import Path
import threading
from typing import Any, Dict, List, Optional

from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from PIL import Image, ImageOps, UnidentifiedImageError

from guidance import (
    annotate_predictions_for_crop,
    build_crop_validation_summary,
    build_prevention_guidance,
    format_plantvillage_label,
    resolve_crop_scope,
)

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_MODEL_PATH = BASE_DIR / "models" / "plantvillage_mobilenetv2.pth"
DEFAULT_CLASS_NAMES_PATH = BASE_DIR / "models" / "class_names.json"

ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp"}
MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024  # 5 MB

# Exact preprocessing parameters verified in evaluation_report.json
IMG_SIZE = 224
IMAGENET_MEAN = [0.485, 0.456, 0.406]
IMAGENET_STD = [0.229, 0.224, 0.225]
EXPECTED_NUM_CLASSES = 38

CONFIDENCE_THRESHOLD = float(os.getenv("CONFIDENCE_THRESHOLD", "0.70"))
AMBIGUITY_HIGH_THRESHOLD = 0.80
AMBIGUITY_MARGIN_THRESHOLD = 0.15

_MODEL_LOCK = threading.Lock()

MODEL_STATE: Dict[str, Any] = {
    "torch": None,
    "transform": None,
    "model": None,
    "class_names": [],
    "model_path": None,
    "model_configured": False,
    "model_loaded": False,
    "load_error": None,
}


def _resolve_model_path() -> Path:
    env_path = (os.getenv("MODEL_PATH") or "").strip()
    return Path(env_path) if env_path else DEFAULT_MODEL_PATH


def _resolve_class_names_path() -> Path:
    env_path = (os.getenv("CLASS_NAMES_PATH") or "").strip()
    return Path(env_path) if env_path else DEFAULT_CLASS_NAMES_PATH


def _load_class_names(class_names_path: Path, checkpoint: Any) -> List[str]:
    if class_names_path.is_file():
        payload = json.loads(class_names_path.read_text(encoding="utf-8"))
        if isinstance(payload, dict) and isinstance(payload.get("classes"), list):
            classes = payload["classes"]
        elif isinstance(payload, list):
            classes = payload
        else:
            raise ValueError("Invalid class_names.json format.")
    elif isinstance(checkpoint, dict) and isinstance(checkpoint.get("class_names"), list):
        classes = checkpoint["class_names"]
    else:
        raise FileNotFoundError("class_names.json was not found and checkpoint has no class_names.")

    if len(classes) != EXPECTED_NUM_CLASSES:
        raise ValueError(f"Expected {EXPECTED_NUM_CLASSES} classes, got {len(classes)}.")

    return [str(name) for name in classes]


def _configure_cpu_threads(torch_module: Any) -> None:
    raw_threads = (os.getenv("TORCH_NUM_THREADS") or os.getenv("OMP_NUM_THREADS") or "1").strip()
    try:
        num_threads = int(raw_threads)
    except ValueError:
        num_threads = 1
    if num_threads < 1:
        num_threads = 1
    try:
        torch_module.set_num_threads(num_threads)
    except RuntimeError:
        pass


def load_plant_disease_model() -> None:
    """Lazily import PyTorch/TorchVision and load MobileNetV2 weights into memory."""
    model_path = _resolve_model_path()
    class_names_path = _resolve_class_names_path()

    MODEL_STATE["torch"] = None
    MODEL_STATE["transform"] = None
    MODEL_STATE["model"] = None
    MODEL_STATE["class_names"] = []
    MODEL_STATE["model_path"] = str(model_path)
    MODEL_STATE["model_configured"] = model_path.is_file()
    MODEL_STATE["model_loaded"] = False
    MODEL_STATE["load_error"] = None

    if not model_path.is_file():
        MODEL_STATE["load_error"] = f"Model weights file not found at {model_path}."
        return

    checkpoint = None
    try:
        # Lazy imports keep startup memory low until the first analysis request.
        import torch
        from torchvision import transforms
        from torchvision.models import mobilenet_v2

        _configure_cpu_threads(torch)

        checkpoint = torch.load(model_path, map_location="cpu", weights_only=True)
        if not isinstance(checkpoint, dict) or "model_state_dict" not in checkpoint:
            raise ValueError("Checkpoint must be a dictionary containing 'model_state_dict'.")

        architecture = checkpoint.get("architecture", "mobilenet_v2")
        if architecture != "mobilenet_v2":
            raise ValueError(f"Unsupported architecture '{architecture}'; expected 'mobilenet_v2'.")

        class_names = _load_class_names(class_names_path, checkpoint)

        ckpt_classes = checkpoint.get("class_names")
        if isinstance(ckpt_classes, list) and list(ckpt_classes) != class_names:
            raise ValueError("Checkpoint class_names do not match class_names.json.")

        model = mobilenet_v2(weights=None, num_classes=len(class_names))
        model.load_state_dict(checkpoint["model_state_dict"], strict=True)
        model.eval()

        inference_transform = transforms.Compose(
            [
                transforms.Resize(256),
                transforms.CenterCrop(IMG_SIZE),
                transforms.ToTensor(),
                transforms.Normalize(mean=IMAGENET_MEAN, std=IMAGENET_STD),
            ]
        )

        MODEL_STATE["torch"] = torch
        MODEL_STATE["transform"] = inference_transform
        MODEL_STATE["model"] = model
        MODEL_STATE["class_names"] = class_names
        MODEL_STATE["model_loaded"] = True
    except Exception as exc:
        MODEL_STATE["torch"] = None
        MODEL_STATE["transform"] = None
        MODEL_STATE["model"] = None
        MODEL_STATE["model_loaded"] = False
        MODEL_STATE["load_error"] = str(exc)
    finally:
        if checkpoint is not None:
            del checkpoint
            gc.collect()


app = FastAPI(
    title="FarmPulse AI - Crop Doctor Service",
    description="Open-source FastAPI service running MobileNetV2 PlantVillage (38-class) inference.",
    version="0.2.0",
)


def is_model_configured() -> bool:
    return _resolve_model_path().is_file()


def ensure_model_loaded() -> bool:
    if MODEL_STATE["model_loaded"] and MODEL_STATE["model"] is not None:
        return True
    with _MODEL_LOCK:
        if MODEL_STATE["model_loaded"] and MODEL_STATE["model"] is not None:
            return True
        if is_model_configured() and MODEL_STATE["load_error"] is None:
            load_plant_disease_model()
        return bool(MODEL_STATE["model_loaded"] and MODEL_STATE["model"] is not None)


@app.get("/health")
def health_check():
    model_configured = is_model_configured()
    model_loaded = bool(MODEL_STATE["model_loaded"] and MODEL_STATE["model"] is not None)

    if model_loaded:
        message = "AI service is running with MobileNetV2 PlantVillage model loaded."
    elif model_configured and MODEL_STATE["load_error"]:
        message = "Model file detected, but loading failed. AI predictions are disabled."
    elif model_configured:
        message = "AI service is running. MobileNetV2 model is ready and will load on the first analysis request."
    else:
        message = "AI service is running. No trained plant disease model is configured yet."

    return {
        "status": "ok",
        "service": "farmpulse-ai-crop-doctor",
        "model_configured": model_configured,
        "model_loaded": model_loaded,
        "architecture": "mobilenet_v2" if model_loaded else None,
        "num_classes": len(MODEL_STATE["class_names"]) if model_loaded else 0,
        "confidence_threshold": CONFIDENCE_THRESHOLD,
        "model_load_error": None if model_loaded else MODEL_STATE["load_error"],
        "message": message,
    }


@app.post("/analyze-leaf")
async def analyze_leaf(
    file: UploadFile = File(...),
    crop_name: Optional[str] = Form(default=None),
    description: Optional[str] = Form(default=None),
):
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(
            status_code=400,
            detail="Unsupported image type. Allowed formats: JPEG, PNG, WebP.",
        )

    raw_bytes = await file.read()
    if not raw_bytes:
        raise HTTPException(status_code=400, detail="Uploaded image file is empty.")

    if len(raw_bytes) > MAX_FILE_SIZE_BYTES:
        raise HTTPException(
            status_code=400,
            detail="Image file size must not exceed 5 MB.",
        )

    try:
        with Image.open(BytesIO(raw_bytes)) as img_verify:
            img_verify.verify()
        with Image.open(BytesIO(raw_bytes)) as img_meta:
            img_oriented = ImageOps.exif_transpose(img_meta)
            width, height = img_oriented.size
            image_format = img_meta.format
            # Cap oversized smartphone photos safely while preserving >=512px short side
            # so Render Free (512 MB RAM) does not spike memory before Resize(256).
            short_side = min(width, height)
            if short_side > 512:
                scale = 512.0 / short_side
                target_size = (
                    max(512, int(round(width * scale))),
                    max(512, int(round(height * scale))),
                )
                img_oriented = img_oriented.resize(target_size, Image.Resampling.BILINEAR)
            rgb_image = img_oriented.convert("RGB")
    except (UnidentifiedImageError, OSError):
        raise HTTPException(
            status_code=400,
            detail="Uploaded file could not be decoded as a valid image.",
        )

    cleaned_crop = (crop_name or "").strip() or None
    cleaned_description = (description or "").strip() or None
    image_metadata = {
        "filename": file.filename,
        "content_type": file.content_type,
        "format": image_format,
        "width": width,
        "height": height,
        "size_bytes": len(raw_bytes),
    }

    model_configured = is_model_configured()
    model_loaded = ensure_model_loaded()

    if not model_loaded:
        return {
            "success": True,
            "analysis_status": "not_configured",
            "model_configured": model_configured,
            "model_loaded": False,
            "message": (
                "AI analysis is not configured yet. No trained plant disease model is loaded."
                if not model_configured
                else f"Trained model could not be loaded: {MODEL_STATE['load_error']}"
            ),
            "crop_name": cleaned_crop,
            "description": cleaned_description,
            "image_metadata": image_metadata,
        }

    torch = MODEL_STATE["torch"]
    inference_transform = MODEL_STATE["transform"]
    input_tensor = inference_transform(rgb_image).unsqueeze(0)
    with torch.inference_mode():
        logits = MODEL_STATE["model"](input_tensor)
        probs = torch.softmax(logits, dim=1)[0]
        top_probs, top_indices = torch.topk(probs, k=3)

    top_predictions = []
    class_names = MODEL_STATE["class_names"]
    for rank, (prob_t, idx_t) in enumerate(zip(top_probs.tolist(), top_indices.tolist()), start=1):
        parsed = format_plantvillage_label(class_names[idx_t])
        top_predictions.append(
            {
                "rank": rank,
                **parsed,
                "confidence": round(float(prob_t), 4),
                "confidence_percent": round(float(prob_t) * 100.0, 2),
            }
        )

    best = top_predictions[0]
    second_conf = top_predictions[1]["confidence"] if len(top_predictions) > 1 else 0.0
    confidence_gap = best["confidence"] - second_conf

    is_low_confidence = best["confidence"] < CONFIDENCE_THRESHOLD or (
        best["confidence"] < AMBIGUITY_HIGH_THRESHOLD and confidence_gap < AMBIGUITY_MARGIN_THRESHOLD
    )
    crop_scope = resolve_crop_scope(cleaned_crop, best["crop_label"])
    crop_scope_warning = crop_scope["warning"]
    top_predictions = annotate_predictions_for_crop(
        top_predictions,
        user_crop_group=crop_scope["user_crop_group"],
        is_supported_crop=crop_scope["is_supported_crop"],
    )
    best = top_predictions[0]
    crop_validation = build_crop_validation_summary(
        user_crop_name=cleaned_crop,
        top_predictions=top_predictions,
        crop_scope=crop_scope,
        is_low_confidence=is_low_confidence,
    )
    is_uncertain = bool(is_low_confidence or crop_scope_warning)

    if crop_scope_warning:
        analysis_status = "uncertain"
        confidence_level = "low"
        message = crop_scope_warning
    elif is_low_confidence:
        analysis_status = "low_confidence"
        confidence_level = "low"
        message = (
            f"Prediction confidence ({best['confidence_percent']:.1f}%) is below the safe screening threshold "
            f"({CONFIDENCE_THRESHOLD * 100:.0f}%) or closely split between classes. "
            "Do not treat this result as a confirmed diagnosis; please upload a clearer leaf photo or consult an expert."
        )
    else:
        analysis_status = "predicted"
        confidence_level = "high" if best["confidence"] >= 0.85 else "moderate"
        message = (
            f"Preliminary visual match: {best['display_name']} "
            f"({best['confidence_percent']:.1f}% confidence). "
            "Confirm with field inspection or an agricultural advisor before taking action."
        )

    prevention_guidance = build_prevention_guidance(
        raw_class=best["raw_class"],
        is_uncertain=is_low_confidence,
        has_scope_warning=bool(crop_scope_warning),
    )

    return {
        "success": True,
        "analysis_status": analysis_status,
        "model_configured": True,
        "model_loaded": True,
        "message": message,
        "crop_name": cleaned_crop,
        "description": cleaned_description,
        "predicted_class": best["raw_class"],
        "predicted_display": best["display_name"],
        "predicted_crop": best["crop_label"],
        "predicted_condition": best["condition_label"],
        "is_healthy": best["is_healthy"],
        "confidence": best["confidence"],
        "confidence_percent": best["confidence_percent"],
        "confidence_threshold": CONFIDENCE_THRESHOLD,
        "diagnosis_confidence_level": confidence_level,
        "is_uncertain": is_uncertain,
        "crop_scope_warning": crop_scope_warning,
        "crop_validation": crop_validation,
        "top_predictions": top_predictions,
        "prevention_guidance": prevention_guidance,
        "disclaimer": (
            "This AI output comes from a MobileNetV2 model trained on PlantVillage laboratory leaf images "
            "(38 classes across 14 crops). Real-world lighting, backgrounds, and regional pests differ; "
            "treat predictions as screening assistance, not a confirmed field diagnosis."
        ),
        "image_metadata": image_metadata,
    }
