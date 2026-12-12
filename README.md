# MedLens — Privacy-First AI Medical Lab Report Decoder

**MedLens** is a mobile-first Spatial Progressive Web App (PWA) built for **HackOdisha 6.0** that helps Indian families and elderly parents understand complex printed medical lab reports through deterministic visual range bars, plain-language clinical explanations, and 30-second spoken summaries in major Indian regional languages.

---

## Core Features

- **Safety-First Scope (Printed Lab Reports Only):** Intentionally rejects handwritten prescriptions to eliminate dangerous OCR/AI hallucinations in healthcare, focusing strictly on structured printed blood tests and pathology reports (PDF, JPG, PNG).
- **100% Privacy-First Local PII Auto-Masking:** Deterministic local redaction automatically strips patient names, phone numbers, email addresses, and UHIDs (`[REDACTED]`) before any text is sent to external AI models, with zero permanent report storage.
- **Hybrid Deterministic + Dual-Engine AI Pipeline:**
  - **Primary Fast Path (`Groq` — `openai/gpt-oss-120b`):** Extracts text locally from PDFs via `pdfplumber` for sub-second structured clinical JSON generation.
  - **Multimodal Vision & Resilience Path (`Google Gemini Flash`):** Handles camera photos, scanned image-only PDFs, and seamless automatic failover during rate limits.
  - **Mathematical Range Verification:** Programmatically normalizes standard and one-sided reference ranges (`< X`, `> X`) and computes `LOW`, `NORMAL`, and `HIGH` statuses directly from numeric values before rendering.
- **Multi-Language Text & 30-Second Regional Voice Summaries:** Supports **11 Indian languages** (`English`, `हिंदी`, `తెలుగు`, `ગુજરાતી`, `தமிழ்`, `मराठी`, `বাংলা`, `ಕನ್ನಡ`, `മലയാളം`, `ଓଡ଼ିଆ`, `ਪੰਜਾਬੀ`) with Indian neural voice synthesis (`edge-tts`) and automatic browser speech fallback (`window.speechSynthesis`).
- **Actionable Doctor Questions & 1-Click WhatsApp Share:** Generates 3 calm, non-alarmist questions for the patient's next clinic visit and formats a clean family summary for instant sharing on WhatsApp.
- **Offline/Instant Demo Mode:** Includes a 1-click built-in sample blood report with pre-cached multilingual translations for instant exploration without uploading a file.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React, TypeScript, Vite, Tailwind CSS, Lucide Icons, Spatial Frosted-Glass UI |
| **Backend** | Python, Flask, Pydantic, `pdfplumber`, `edge-tts` |
| **AI Inference** | Groq (`openai/gpt-oss-120b`), Google Gemini Flash (Multimodal Vision & Fallback) |
| **Deployment** | Cloudflare Workers / Pages (Frontend), Render (Backend API) |

---

## Project Architecture

```text
Medlens_Hackodisha_Project/
├── frontend/
│   ├── public/
│   │   ├── logo.png              # MedLens brand asset & favicon
│   │   └── manifest.json         # PWA configuration
│   ├── src/
│   │   ├── components/           # Header, UploadView, ResultsDashboard, RangeBar, AudioSummaryCard
│   │   ├── data/                 # Instant demo sample reports across supported languages
│   │   ├── i18n/                 # Full UI string localization dictionary
│   │   └── types/                # TypeScript definitions for biomarkers & API payloads
│   └── package.json
├── backend/
│   ├── services/
│   │   ├── ai_pipeline.py        # Dual-engine Groq/Gemini router & deterministic range math
│   │   ├── pii_masker.py         # Local regex/heuristic PII redaction layer
│   │   └── tts_service.py        # Dynamic Indian neural voice synthesis (edge-tts)
│   ├── schemas.py                # Strict Pydantic validation models
│   ├── app.py                    # Flask REST API (/api/analyze, /api/tts, /health)
│   └── requirements.txt
└── README.md
```

---

## Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com/naishal988/Medlens_Hackodisha_Project.git
cd Medlens_Hackodisha_Project
```

### 2. Backend Setup (Flask API)
```bash
cd backend
python -m venv venv

# Windows (PowerShell)
.\venv\Scripts\Activate.ps1

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file inside `backend/`:
```env
GROQ_API_KEY=your_groq_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

Run the Flask server:
```bash
python app.py
```

### 3. Frontend Setup (React + Vite)
Open a new terminal in the project root:
```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (optional if using local proxy/default):
```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the development server:
```bash
npm run dev
```

---

## API Endpoints

- `GET /health` — Health check confirming API and inference engine readiness.
- `POST /api/analyze` — Accepts a printed lab report (`PDF`, `JPG`, `PNG`) or cached report text along with `language`, masks PII locally, validates biomarkers deterministically, and returns structured JSON.
- `POST /api/tts` — Synthesizes a 30-second spoken clinical summary in the requested regional language (`audio/mpeg`) or signals clean browser speech fallback.

---

## Medical & Clinical Disclaimer

**MedLens** is built strictly for educational and informational purposes to help patients and families understand printed laboratory reports. It is **not a medical diagnostic tool** and does not replace consultation, diagnosis, or treatment from a qualified physician. Always correlate lab findings with a licensed healthcare professional.