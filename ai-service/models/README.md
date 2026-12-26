# FarmPulse AI — Trained Models Directory

This directory stores trained plant disease classification artifacts (gitignored so large weights are never committed to Git):

- `plantvillage_mobilenetv2.pth` — MobileNetV2 weights trained on the 38-class PlantVillage dataset (generated in Phase 2 via Google Colab Free).
- `class_names.json` — Exact ordered list of 38 class labels matching the model output indices.
- `evaluation_report.json` — Held-out test metrics (macro-F1, per-class precision/recall, confusion matrix).
