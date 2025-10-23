from fastapi import FastAPI
import pickle
import pandas as pd
import uvicorn
from fastapi.middleware.cors import CORSMiddleware


app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "Fraud Detection API is running 🚀"}

@app.post("/predict")
def predict_claim(claim_amount: float, provider_type: str, claim_type: str):
    print({
        "claim_amount": claim_amount,
        "provider_type": provider_type,
        "claim_type": claim_type
    })
    # Convert input into dataframe (must match training columns)
    data = pd.DataFrame([{
        "claim_amount": claim_amount,
        "provider_type": provider_type,
        "claim_type": claim_type
    }])

    # One-hot encode like training
    data = pd.get_dummies(data)
    
    # Align with training columns
    all_cols = ['claim_amount', 'provider_type_Hospital', 'provider_type_Pharmacy', 'claim_type_Surgery']
    for col in all_cols:
        if col not in data.columns:
            data[col] = 0
    data = data[all_cols]

    # Make prediction
    prediction = model.predict(data)[0]
    result = "Fraudulent" if prediction == 1 else "Legit"

    return {"prediction": result}

if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
