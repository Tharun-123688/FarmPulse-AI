# FarmPulse AI — Training & Evaluation Workspace

Used for **Phase 2** (Google Colab Free MobileNetV2 training on the 38-class PlantVillage dataset) and independent held-out test evaluation.

## Notebook Location
- `notebooks/train_plantvillage_mobilenetv2.ipynb` — Beginner-friendly Google Colab training notebook (GPU with automatic CPU fallback) for all 38 classes of `spMohanty/PlantVillage-Dataset` (`raw/color`).

## Reserved Directories (gitignored)
- `datasets/` — Local held-out test subsets or real-world field verification samples
- `checkpoints/` — Intermediate checkpoints during training/export
