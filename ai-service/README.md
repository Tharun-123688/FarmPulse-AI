# FarmPulse AI — Crop Doctor FastAPI Service

Open-source Python FastAPI microservice prepared for future plant disease detection model integration.

## Setup & Run

1. Open a terminal inside `ai-service/`:
   ```bash
   cd ai-service
   ```
2. (Optional) Install dependencies if not already installed:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the FastAPI service on port `8000`:
   ```bash
   uvicorn app:app --host 127.0.0.1 --port 8000 --reload
   ```

## Endpoints

- `GET /health` — Confirms FastAPI status and whether a trained model (`MODEL_PATH`) is loaded.
- `POST /analyze-leaf` — Validates an uploaded crop leaf image (`image/jpeg`, `image/png`, `image/webp`) and returns image metadata plus an honest `not_configured` status until a trained model is connected.

