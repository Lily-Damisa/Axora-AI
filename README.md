# Axora - React + Vite + Tailwind Starter

This is a lightweight starter for the Axora AI HMO dashboard (frontend).

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the dev server:
   ```bash
   npm run dev
   ```

3. Open http://localhost:5173

## What’s included
- Vite + React
- TailwindCSS (configured)
- Example pages:
  - Dashboard
  - Claims Processing (placeholder + CSV upload UI)
  - Fraud Detection (mock table & risk scores)

## Backend deployment (Render)

1. Push this repo to GitHub/GitLab.
2. In Render dashboard, create a new "Web Service" from your repo.
3. Use the `render.yaml` config (auto-detected) or set manually:
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app:app --host 0.0.0.0 --port $PORT`
4. Deploy. Note the service URL (e.g., `https://axora-backend.onrender.com`).

## Frontend deployment (Vercel)

1. Your frontend is already on Vercel at https://axora-ai.vercel.app/.
2. In Vercel dashboard > Project Settings > Environment Variables:
   - Add: `VITE_API_BASE_URL` = `https://<your-render-backend>.onrender.com`
3. Trigger a new deploy (push to repo or manual redeploy).
4. Frontend will now call the deployed backend.

### Local dev

- Backend: `pip install -r requirements.txt && uvicorn app:app --reload --host 0.0.0.0 --port 8000`
- Frontend: `npm install && npm run dev` (set `VITE_API_BASE_URL=http://localhost:8000` locally if needed).
