"""Safe, non-chemical plant care guidance and PlantVillage label utilities."""

from typing import Dict, List, Optional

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


def evaluate_crop_scope(user_crop_name: Optional[str], predicted_crop_label: str) -> Optional[str]:
    """
    Check whether the user-entered crop name conflicts with the supported
    14 PlantVillage crops or differs from the model's top predicted crop.
    """
    if not user_crop_name:
        return None

    cleaned = " ".join(user_crop_name.lower().strip().split())
    if not cleaned:
        return None

    tokens = {tok.strip(".,()/ -") for tok in cleaned.split()}
    for unsupported in UNSUPPORTED_COMMON_CROPS:
        if unsupported == cleaned or unsupported in tokens:
            return (
                f'Entered crop "{user_crop_name}" is outside the 14 crops included in the '
                "PlantVillage dataset. Any predicted class below is only a closest visual "
                "reference and must not be treated as a diagnosis for this crop."
            )

    user_group = SUPPORTED_CROP_ALIASES.get(cleaned)
    if user_group is None:
        for alias, group in SUPPORTED_CROP_ALIASES.items():
            if alias in tokens:
                user_group = group
                break

    pred_group = _normalize_crop_key(predicted_crop_label)
    if user_group and pred_group and user_group != pred_group:
        return (
            f'You entered crop "{user_crop_name}", while the closest visual match was for '
            f'"{predicted_crop_label}". Because leaf appearance or angle may be ambiguous, '
            "treat this output with caution and verify visually before acting."
        )

    return None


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
