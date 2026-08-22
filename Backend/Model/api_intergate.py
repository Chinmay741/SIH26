import pickle
import pandas as pd
import numpy as np
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from sklearn.base import BaseEstimator, TransformerMixin

import sys
from train_enhanced_model import EnhancedGroundwaterPreprocessor

# Fix for pickling issue: When the model was saved, the class was in the '__main__' module.
# Uvicorn runs as '__main__', so we need to inject the class into it before unpickling.
sys.modules['__main__'].EnhancedGroundwaterPreprocessor = EnhancedGroundwaterPreprocessor

app = FastAPI(title="Enhanced Groundwater Prediction API")

# 2. Define the exact fields your API expects from the user
class GroundwaterRequest(BaseModel):
    District: str
    Tehsil: str
    Block: str
    Station: str
    Latitude: float
    Longitude: float
    Year: int
    Month: int
    # Optional fields
    Last_GWL: float = None
    Elevation: float = None
    API_Rainfall: float = None
    Soil_Moisture: float = None

pipeline = None

@app.on_event("startup")
def load_model():
    global pipeline
    try:
        # Load the 4.4MB enhanced pipeline
        with open("enhanced_groundwater_pipeline.pkl", "rb") as f:
            pipeline = pickle.load(f)
        print("Enhanced Pipeline loaded successfully!")
    except Exception as e:
        print(f"Error loading model: {e}")

@app.post("/predict")
def predict(request: GroundwaterRequest):
    if pipeline is None:
        raise HTTPException(status_code=500, detail="Model is not loaded")
    
    try:
        # 3. Convert the incoming JSON request into a Pandas DataFrame
        # The pipeline expects a DataFrame with these exact column names
        input_data = pd.DataFrame([request.dict(exclude_none=True)])
        
        # 4. Run prediction
        prediction = pipeline.predict(input_data)
        
        return {
            "status": "success", 
            "predicted_gwl_meters": float(prediction[0])
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))


# Run using 