# CivicConnect System - Quick Start

The system consists of two parts:
1.  **Backend**: Django (Python)
2.  **Frontend**: Next.js (TypeScript/React)

## How to Run

We have provided a convenience script to start both servers at once.

1.  Double-click `run_civic_connect.bat` in this folder.
2.  Two command windows will open:
    *   One for the Django backend (`http://localhost:8000`)
    *   One for the Next.js frontend (`http://localhost:3000`)

## Manual Startup

If you prefer to run them manually:

**Terminal 1 (Backend):**
```bash
cd civic-connect-backend
python manage.py runserver 0.0.0.0:8000
```

**Terminal 2 (Frontend):**
```bash
cd civic-connect-frontend
npm run dev
```

