"""Safe, non-chemical plant care guidance and PlantVillage label utilities."""

import re
from typing import Any, Dict, List, Optional

PLANTVILLAGE_SUPPORTED_CROPS = [
    "Apple",
    "Blueberry",
    "Cherry",
    "Corn (Maize)",
    "Grape",
    "Orange",
    "Peach",
    "Bell Pepper",
    "Potato",
    "Raspberry",
    "Soybean",
    "Squash",
    "Strawberry",
    "Tomato",
]

# Aliases mapping common user inputs to PlantVillage crop groups
SUPPORTED_CROP_ALIASES: Dict[str, str] = {
    "apple": "apple",
    "blueberry": "blueberry",
    "cherry": "cherry",
    "corn": "corn",
    "maize": "corn",
    "sweet corn": "corn",
    "grape": "grape",
    "grapes": "grape",
    "orange": "orange",
    "citrus": "orange",
    "peach": "peach",
    "pepper": "pepper",
    "bell pepper": "pepper",
    "capsicum": "pepper",
    "potato": "potato",
    "raspberry": "raspberry",
    "soybean": "soybean",
    "soya": "soybean",
    "squash": "squash",
    "pumpkin": "squash",
    "strawberry": "strawberry",
    "tomato": "tomato",
}

UNSUPPORTED_COMMON_CROPS = {
    "rice",
    "paddy",
    "wheat",
    "barley",
    "oats",
    "sorghum",
    "jowar",
    "millet",
    "bajra",
    "ragi",
    "cotton",
    "sugarcane",
    "banana",
    "mango",
    "papaya",
    "guava",
    "chilli",
    "chili",
    "onion",
    "garlic",
    "groundnut",
    "peanut",
    "sunflower",
    "mustard",
    "chickpea",
    "pigeon pea",
    "turmeric",
    "ginger",
    "tea",
    "coffee",
    "coconut",
    "brinjal",
    "eggplant",
    "okra",
    "bhindi",
    "cabbage",
    "cauliflower",
    "spinach",
    "cucumber",
}


def _normalize_crop_key(raw_crop: str) -> str:
    lowered = raw_crop.lower()
    if "corn" in lowered or "maize" in lowered:
        return "corn"
    if "pepper" in lowered or "capsicum" in lowered:
        return "pepper"
    if "cherry" in lowered:
        return "cherry"
    for alias, group in SUPPORTED_CROP_ALIASES.items():
        if alias in lowered:
            return group
    return lowered.strip()


def resolve_user_crop_group(user_crop_name: Optional[str]) -> Dict[str, Any]:
    """
    Classify a user-entered crop name as supported (mapped to a PlantVillage group),
    unsupported (known crop outside PlantVillage's 14 crops), or unspecified.
    """
    if not user_crop_name:
        return {"group": None, "is_supported": None, "unsupported_match": None}

    cleaned = " ".join(user_crop_name.lower().strip().split())
    if not cleaned:
        return {"group": None, "is_supported": None, "unsupported_match": None}

    tokens = {tok.strip(".,()/ -") for tok in cleaned.split()}
    for unsupported in sorted(UNSUPPORTED_COMMON_CROPS, key=len, reverse=True):
        if " " in unsupported:
            if re.search(rf"\b{re.escape(unsupported)}\b", cleaned):
                return {"group": None, "is_supported": False, "unsupported_match": unsupported}
        elif unsupported == cleaned or unsupported in tokens:
            return {"group": None, "is_supported": False, "unsupported_match": unsupported}

    user_group = SUPPORTED_CROP_ALIASES.get(cleaned)
    if user_group is None:
        for alias in sorted(SUPPORTED_CROP_ALIASES.keys(), key=len, reverse=True):
            group = SUPPORTED_CROP_ALIASES[alias]
            if " " in alias:
                if re.search(rf"\b{re.escape(alias)}\b", cleaned):
                    user_group = group
                    break
            elif alias in tokens:
                user_group = group
                break

    if user_group:
        return {"group": user_group, "is_supported": True, "unsupported_match": None}

    return {"group": None, "is_supported": None, "unsupported_match": None}


def format_plantvillage_label(raw_class: str) -> Dict[str, str]:
    """Parse a PlantVillage class string ('Crop___Condition') into readable labels."""
    if "___" in raw_class:
        raw_crop, raw_condition = raw_class.split("___", 1)
    else:
        raw_crop, raw_condition = raw_class, "Unknown"

    crop_label = (
        raw_crop.replace("_(including_sour)", "")
        .replace(",_bell", " (Bell)")
        .replace("_(maize)", " (Maize)")
        .replace("_", " ")
        .strip()
    )
    condition_clean = raw_condition.replace("_", " ").strip()
    is_healthy = condition_clean.lower() == "healthy"
    condition_label = "Healthy" if is_healthy else condition_clean
    display_name = f"{crop_label} — {condition_label}"

    return {
        "raw_class": raw_class,
        "crop_label": crop_label,
        "condition_label": condition_label,
        "display_name": display_name,
        "is_healthy": is_healthy,
    }


def resolve_crop_scope(user_crop_name: Optional[str], predicted_crop_label: str) -> Dict[str, Any]:
    """
    Evaluate whether the user-selected crop matches the model's highest predicted crop.
    Returns structured status plus a backward-compatible warning string.
    """
    resolved = resolve_user_crop_group(user_crop_name)
    user_group = resolved["group"]
    pred_group = _normalize_crop_key(predicted_crop_label)

    if resolved["is_supported"] is False:
        return {
            "status": "unsupported_crop",
            "user_crop_group": None,
            "predicted_crop_group": pred_group or None,
            "is_supported_crop": False,
            "warning": (
                f'Entered crop "{user_crop_name}" is outside the 14 crops included in the '
                "PlantVillage dataset. Any predicted class below is only a closest visual "
                "reference and must not be treated as a diagnosis for this crop."
            ),
        }

    if user_group and pred_group:
        if user_group != pred_group:
            return {
                "status": "crop_mismatch",
                "user_crop_group": user_group,
                "predicted_crop_group": pred_group,
                "is_supported_crop": True,
                "warning": (
                    "The AI's strongest visual match belongs to a different crop. "
                    "Please verify the uploaded image. "
                    f'You selected "{user_crop_name}", while the highest overall visual match '
                    f'was "{predicted_crop_label}".'
                ),
            }
        return {
            "status": "crop_match",
            "user_crop_group": user_group,
            "predicted_crop_group": pred_group,
            "is_supported_crop": True,
            "warning": None,
        }

    return {
        "status": "unspecified",
        "user_crop_group": None,
        "predicted_crop_group": pred_group or None,
        "is_supported_crop": None,
        "warning": None,
    }


def evaluate_crop_scope(user_crop_name: Optional[str], predicted_crop_label: str) -> Optional[str]:
    """
    Backward-compatible helper returning only the warning string (or None).
    """
    return resolve_crop_scope(user_crop_name, predicted_crop_label)["warning"]


def annotate_predictions_for_crop(
    predictions: List[Dict[str, Any]],
    user_crop_group: Optional[str],
    is_supported_crop: Optional[bool],
) -> List[Dict[str, Any]]:
    """
    Attach matches_selected_crop flag to each top prediction without altering
    rank, labels, or model confidence values.
    """
    annotated: List[Dict[str, Any]] = []
    for item in predictions:
        if user_crop_group is not None:
            matches: Optional[bool] = _normalize_crop_key(item.get("crop_label", "")) == user_crop_group
        elif is_supported_crop is False:
            matches = False
        else:
            matches = None
        annotated.append({**item, "matches_selected_crop": matches})
    return annotated


def build_crop_validation_summary(
    user_crop_name: Optional[str],
    top_predictions: List[Dict[str, Any]],
    crop_scope: Dict[str, Any],
    is_low_confidence: bool,
) -> Dict[str, Any]:
    """
    Build crop-selection-aware validation metadata separating highest overall
    prediction from highest matching-crop prediction in the top results.
    """
    status = crop_scope["status"]
    user_group = crop_scope["user_crop_group"]
    best = top_predictions[0] if top_predictions else None
    matching = [item for item in top_predictions if item.get("matches_selected_crop") is True]
    highest_matching = matching[0] if matching else None

    if status == "unsupported_crop":
        note = (
            f'"{user_crop_name}" is outside the 14 crops supported by the PlantVillage model, '
            "so no matching-crop prediction is available."
        )
    elif status == "crop_mismatch":
        if highest_matching is not None:
            note = (
                f'Lower-ranked visual matches for "{user_crop_name}" are shown separately '
                "for reference only and are not confirmed diagnoses."
            )
        else:
            note = (
                f'No reliable matching-crop result was found for "{user_crop_name}" '
                "among the top 3 visual matches. Please upload a clearer single-leaf photo."
            )
    elif status == "crop_match":
        note = (
            "The highest overall visual match belongs to your selected crop, "
            "but confidence is low or split. Do not treat this as a confirmed diagnosis."
            if is_low_confidence
            else "The highest overall visual match belongs to your selected crop."
        )
    else:
        note = None

    return {
        "status": status,
        "selected_crop": user_crop_name,
        "selected_crop_group": user_group,
        "is_supported_crop": crop_scope["is_supported_crop"],
        "is_low_confidence": bool(is_low_confidence),
        "highest_overall_matches_selected_crop": (
            status == "crop_match"
            if user_group is not None
            else (False if status == "unsupported_crop" else None)
        ),
        "matching_prediction_count": len(matching),
        "has_matching_prediction": len(matching) > 0,
        "highest_overall_prediction": best,
        "highest_matching_prediction": highest_matching,
        "matching_predictions": matching,
        "note": note,
    }


def _classify_condition_category(raw_class: str) -> str:
    lowered = raw_class.lower()
    if "healthy" in lowered:
        return "healthy"
    if "bacterial" in lowered or "haunglongbing" in lowered:
        return "bacterial"
    if "virus" in lowered:
        return "viral"
    if "mite" in lowered:
        return "mite"
    return "fungal"


def build_prevention_guidance(
    raw_class: str,
    is_uncertain: bool,
    has_scope_warning: bool,
) -> Dict[str, object]:
    """Return safe, non-chemical general preventive care steps."""
    if is_uncertain or has_scope_warning:
        return {
            "category": "retake_and_verify",
            "title": "Recommended Next Steps (Cautious Guidance)",
            "steps": [
                "Take a sharp, well-lit photo of a single leaf against a plain background in indirect natural daylight.",
                "Avoid blurry shots, heavy shadows, glare, or multiple overlapping leaves in one frame.",
                "Inspect both the upper and lower leaf surfaces as well as stems and nearby plants for similar symptoms.",
                "Consult a local agricultural extension officer or Krishi Vigyan Kendra (KVK) before applying any treatment.",
            ],
            "safety_note": (
                "This screening aid is trained only on PlantVillage laboratory leaf images (38 classes across 14 crops) "
                "and is not a confirmed field diagnosis or chemical prescription."
            ),
        }

    category = _classify_condition_category(raw_class)

    guidance_map: Dict[str, Dict[str, object]] = {
        "healthy": {
            "title": "General Preventive Crop Care",
            "steps": [
                "Continue routine weekly scouting of upper and lower leaf surfaces to catch early stress signs.",
                "Water at the root zone during early morning so foliage dries quickly and humidity stays balanced.",
                "Maintain recommended plant spacing and clear weeds around the base to support healthy airflow.",
                "Keep field tools clean between plots to minimize accidental transfer of pathogens from other plants.",
            ],
        },
        "fungal": {
            "title": "Safe General Prevention & Field Hygiene",
            "steps": [
                "Avoid overhead watering where possible; water near the soil line early in the day so leaves dry faster.",
                "Carefully prune or remove severely spotted lower leaves and dispose of them away from healthy beds or compost.",
                "Improve air circulation around plants through proper spacing, staking, and weed management.",
                "Sanitize pruning shears after handling symptomatic plants and rotate susceptible crops in future seasons.",
            ],
        },
        "bacterial": {
            "title": "Safe General Prevention & Sanitation",
            "steps": [
                "Avoid working in the field when leaves are wet from rain or dew, as moisture spreads bacteria between plants.",
                "Isolate or carefully remove heavily affected foliage and sanitize hands and cutting tools afterward.",
                "Prefer drip or base irrigation instead of splashy overhead watering, and use certified clean seed or seedlings next cycle.",
                "Confirm the issue with a local agronomist or plant clinic before deciding on any targeted management.",
            ],
        },
        "viral": {
            "title": "Safe General Prevention & Vector Management",
            "steps": [
                "Inspect nearby plants and leaf undersides for sap-feeding insects such as whiteflies, aphids, or thrips.",
                "Keep weeds cleared around field borders, as weeds often harbor insects and plant viruses.",
                "Wash hands and tools after touching symptomatic plants, and isolate severely stunted plants to limit spread.",
                "Use resistant varieties and verified healthy nursery transplants in upcoming planting cycles.",
            ],
        },
        "mite": {
            "title": "Safe General Prevention & Monitoring",
            "steps": [
                "Check the undersides of leaves with a hand lens for fine webbing or tiny moving specks.",
                "Reduce dust and heat/drought stress with steady root-zone watering, as dry dusty foliage favors mites.",
                "Trim heavily damaged leaves and monitor neighboring plants closely over the next several days.",
                "Seek advice from your local agricultural extension service before choosing any intervention.",
            ],
        },
    }

    selected = guidance_map[category]
    return {
        "category": category,
        "title": selected["title"],
        "steps": selected["steps"],
        "safety_note": (
            "General preventive hygiene guidance only. Never apply chemical pesticides or fungicides without "
            "confirming the diagnosis and approved dosage with a qualified local agronomist or agricultural extension office."
        ),
    }
