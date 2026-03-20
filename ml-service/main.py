from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random

app = FastAPI(title="AgriMarket ML API")

# THIS ALLOWS THE REACT BROWSER APP TO TALK TO PYTHON
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CropData(BaseModel):
    soil_type: str
    season: str
    temperature: float
    rainfall: float

class PriceData(BaseModel):
    crop: str
    state: str
    season: str

@app.get("/")
def read_root():
    return {"message": "🤖 AgriMarket ML Service is Running!"}

@app.post("/recommend")
def recommend_crop(data: CropData):
    crops = ["Wheat", "Rice", "Sugarcane", "Cotton", "Maize"]
    best_crop = random.choice(crops)
    return {
        "recommended_crop": best_crop,
        "confidence": round(random.uniform(85.0, 99.0), 2)
    }

@app.post("/predict")
def predict_price(data: PriceData):
    predicted_price = random.randint(1500, 4000)
    return {
        "crop": data.crop,
        "predicted_price_per_quintal": predicted_price,
        "trend": "upward" if predicted_price > 2500 else "downward"
    }
