from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import pickle
import numpy as np
import os

app = FastAPI(title="Restaurant Location Prediction API")

# Safe model loading
model = None
model_path = os.path.join(os.path.dirname(__file__), "..", "models", "model.pkl")
try:
    with open(model_path, "rb") as f:
        model = pickle.load(f)
except Exception:
    model = None

class RestaurantInput(BaseModel):
    population_density: float
    average_income: float
    competitor_count: int
    footfall: int
    nearby_amenities: int
    restaurant_type: int  # encoded (e.g., 0 = Cafe, 1 = Restaurant)
from fastapi import FastAPI
from datetime import datetime

app = FastAPI()

@app.get("/")
def health_check():
    return {
        "status": "API is running successfully",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0"
    }

@app.post("/predict")
def predict_location(data: RestaurantInput):
    if model is None:
        raise HTTPException(status_code=503, detail="Model not loaded. Place model.pkl in the models/ directory.")

    features = np.array([[
        data.population_density,
        data.average_income,
        data.competitor_count,
        data.footfall,
        data.nearby_amenities,
        data.restaurant_type
    ]])

    prediction = model.predict(features)[0]
    result = "Successful" if prediction == 1 else "Not Successful"

    return {"prediction": result}
