# FarmPulse AI

**Grow Smarter. Farm Better.**

FarmPulse AI is a full-stack, multilingual agritech platform built with free and open-source technologies. It combines a 38-class MobileNetV2 plant disease screening service, a weather-aware crop planner, open government market price lookup, a student innovation hub, and an agribusiness company intelligence dashboard—all localized across **10 languages** with **Telugu (`te`)** as the default.

---

## Core Modules

1. **AI Crop Doctor (`/crop-doctor`)**
   - Uses a PyTorch **MobileNetV2** model trained on the 38-class **PlantVillage** dataset (`9,342,155` bytes, `98.66%` held-out test accuracy / `0.9839` macro-F1 on PlantVillage studio images).
   - Enforces JPEG/PNG/WebP + 5 MB validation, EXIF orientation handling, Top-3 predictions, cautious low-confidence/out-of-scope warnings, and non-chemical preventive hygiene guidance.
2. **Smart Crop Planner 2.0 (`/crop-planner`)**
   - Rule-based agronomic recommendation engine using season, soil type, water availability, and land area, enriched with live 7-day forecasts from the free **Open-Meteo** API (with automatic offline fallback).
   - Highlights field/water/weather warnings and unsuitable crops. Yield, cost, market price, and profit remain explicitly marked **Unavailable** when localized datasets are not connected.
3. **Market Intelligence (`/market-intelligence`)**
   - Crop-wise wholesale mandi price lookup, district/market comparison, and multi-date historical trends powered by **AGMARKNET** via India's Open Government Data Platform (`data.gov.in`, free `DATA_GOV_API_KEY`).
   - Displays data source and last-updated timestamp, and clearly shows **Unavailable** when offline or unconfigured.
4. **Student Innovation Hub (`/student-hub`)**
   - Project showcase with search, category, and status filters, plus authenticated **`student`**-only project submission, status tracking, and deletion in MongoDB (`student_projects`).
   - Includes a clearly labeled Sample Project Idea Library and verified open-access research links (Mohanty et al. 2016, PlantVillage, FAO, ICAR KrishiKosh, USDA Ag Data Commons, data.gov.in, Open-Meteo).
5. **Company Intelligence Dashboard (`/company-intelligence`)**
   - Searchable directory of verified Indian agritech and agribusiness companies with official websites, careers portals, technology stacks, source attribution, and last-updated dates.
   - Includes authenticated **`company`**-only internship/job opportunity publishing in MongoDB (`company_opportunities`).

**Additional Platform Capabilities:**
- **10-Language UI:** Telugu (default), Hindi, English, Tamil, Kannada, Malayalam, Marathi, Gujarati, Punjabi, and Bengali.
- **Authentication & RBAC:** JWT + `bcryptjs` authentication (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`) with `farmer`, `student`, and `company` roles.

---

## Architecture & Tech Stack

- **Frontend (`frontend/`):** React 19, Vite 6, Tailwind CSS v4, Lucide React, Framer Motion
- **Backend (`backend/`):** Node.js, Express 5, MongoDB + Mongoose, JWT, `bcryptjs`, Helmet, CORS, Multer
- **AI Service (`ai-service/`):** Python 3.14, FastAPI, Uvicorn, PyTorch (`2.10.0+cpu`), TorchVision (`0.25.0+cpu`), Pillow, scikit-learn

---

## Local Setup & Running

### Prerequisites
- Node.js LTS & npm
- Python 3.12+ (isolated `.venv` already configured in `ai-service/.venv`)
- MongoDB Community Server running locally (`mongodb://127.0.0.1:27017/farmpulse_ai`)

### Environment Variables
Copy the example files and fill in your local values (never commit `.env` files):
- `backend/.env` (from `backend/.env.example`): `PORT=5000`, `MONGODB_URI`, `FRONTEND_URL=http://localhost:5173`, `JWT_SECRET`, optional free `DATA_GOV_API_KEY`
- `ai-service/.env` (optional, from `ai-service/.env.example`): `AI_SERVICE_PORT=8000`

### One-Click Windows Launcher
Double-click `start_farmpulse.bat` in the project root (or run `.\start_farmpulse.bat` in PowerShell) to launch:
- FastAPI AI Service on `http://127.0.0.1:8000`
- Node Backend on `http://localhost:5000`
- React Frontend on `http://localhost:5173`

---

## Verified Testing Summary
- **Python & Node.js Syntax:** `py_compile` (`app.py`, `guidance.py`) and `node --check` across all backend `.js` files passed.
- **Frontend Production Build:** `npm run build` (`vite build`) passed (`2097` modules).
- **10-Language i18n Parity:** Verified across all 10 languages for Planner 2.0, Market Intelligence, Student Innovation Hub, and Company Intelligence.
- **API Integration Suite:** Verified FastAPI `/health` & `/analyze-leaf`, Node `/api/crop-doctor/*`, `/api/crop-planner/*`, `/api/market-intelligence/*`, `/api/student-hub/*`, `/api/company-intelligence/*`, `401` auth guards, and `404` handling.
