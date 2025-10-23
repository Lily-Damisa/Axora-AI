from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
from pathlib import Path

# Load model bundle (pipeline + features)
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "model.pkl"
if not MODEL_PATH.exists():
    raise FileNotFoundError(f"Model file not found at {MODEL_PATH}")

model_bundle = joblib.load(MODEL_PATH)
# bundle expected to contain 'pipeline' and 'features'
if isinstance(model_bundle, dict) and "pipeline" in model_bundle:
    model = model_bundle["pipeline"]
    features = model_bundle["features"]
else:
    # backwards compatible: if a plain pipeline was saved
    model = model_bundle
    # try to infer feature names from pipeline if stored, else require client to send features in order
    features = getattr(model_bundle, "features", None)

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="Axora Fraud Detection API")

# Allow all origins for development; restrict in production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/predict")
def predict_fraud(payload: dict):
    """
    Accepts a JSON payload with feature names -> values.
    The server will construct input vector in the order expected by the trained pipeline (features).
    """
    if features is None:
        raise HTTPException(status_code=500, detail="Model feature list is not available on server.")
    import pandas as pd
    # Build input row following features order
    try:
        row = [payload.get(f, None) for f in features]
        df = pd.DataFrame([row], columns=features)
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Invalid input data: {e}")

    # Predict
    try:
        pred = model.predict(df)[0]
        proba = float(model.predict_proba(df)[0, 1]) if hasattr(model, "predict_proba") else None
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {e}")

    return {"fraud": bool(pred), "fraud_probability": proba}
