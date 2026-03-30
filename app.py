from pathlib import Path
from typing import Any, Dict, Optional

import joblib
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os


def load_model(model_path: Optional[Path] = None):
    if model_path is None:
        model_path = Path(__file__).resolve().parent / "model.pkl"

    if not model_path.exists():
        raise FileNotFoundError(f"Model file not found at {model_path}")

    model_bundle = joblib.load(model_path)
    if isinstance(model_bundle, dict) and "pipeline" in model_bundle:
        model_obj = model_bundle["pipeline"]
        features_list = model_bundle.get("features")
    else:
        model_obj = model_bundle
        features_list = getattr(model_obj, "features", None)

    return model_obj, features_list


app = FastAPI(title="Axora Fraud Detection API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

try:
    model, model_features = load_model()
except Exception as e:
    print(f"Model loading failed: {e}")
    model, model_features = None, None

@app.get("/")
def home():
    return {"message": "Fraud Detection API is running 🚀"}


@app.post("/predict")
def predict(payload: Dict[str, Any]):
    if payload is None or not isinstance(payload, dict):
        raise HTTPException(status_code=400, detail="JSON payload required")

    
    df = pd.DataFrame([payload])

    if model_features:
        missing_cols = [f for f in model_features if f not in df.columns]
        for mc in missing_cols:
            df[mc] = 0
        df = df[model_features]

    try:
        pred_val = model.predict(df)[0]
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {exc}")

    probability = None
    if hasattr(model, "predict_proba"):
        try:
            probability = float(model.predict_proba(df)[0, 1])
        except Exception:
            probability = None

    return {
        "fraud": bool(pred_val),
        "fraud_probability": probability,
    }


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("app:app", host="0.0.0.0", port=port, reload=True)

