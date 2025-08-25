from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd
from datetime import datetime
import requests
from typing import Optional
import sqlite3
import os

app = FastAPI(title="Smart Farm Dashboard API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data Models
class FarmInput(BaseModel):
    farmer_id: int
    crop_type: str
    soil_moisture: float
    water_usage: float
    fertilizer_usage: float
    labor_cost: float
    equipment_hours: float
    energy_usage: float
    field_size: float

class PredictionResponse(BaseModel):
    yield_prediction: float
    efficiency_score: float
    energy_status: str
    energy_recommendations: list
    weather_data: dict
    insights: list

# Initialize database
def init_db():
    conn = sqlite3.connect('farm_data.db')
    cursor = conn.cursor()
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS farm_records (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            farmer_id INTEGER,
            crop_type TEXT,
            soil_moisture REAL,
            water_usage REAL,
            fertilizer_usage REAL,
            labor_cost REAL,
            equipment_hours REAL,
            energy_usage REAL,
            field_size REAL,
            yield_prediction REAL,
            efficiency_score REAL,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    conn.commit()
    conn.close()

# Load ML models
def load_models():
    try:
        yield_model = joblib.load('models/yield_model.pkl')
        efficiency_model = joblib.load('models/efficiency_model.pkl')
        crop_encoder = joblib.load('models/crop_encoder.pkl')
        return yield_model, efficiency_model, crop_encoder
    except:
        return None, None, None

yield_model, efficiency_model, crop_encoder = load_models()

# Weather API integration
async def get_weather_data(location: str = "Delhi"):
    try:
        # Replace with actual weather API
        api_key = "your_weather_api_key"
        url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&appid={api_key}&units=metric"
        
        # Fallback to simulated data
        return {
            "temperature": 25 + np.random.uniform(-5, 10),
            "humidity": 60 + np.random.uniform(-20, 20),
            "rainfall": np.random.uniform(0, 15),
            "description": "partly cloudy"
        }
    except:
        return {
            "temperature": 25,
            "humidity": 60,
            "rainfall": 5,
            "description": "clear sky"
        }

# ML Prediction Functions
def predict_yield(farm_data: FarmInput, weather: dict):
    if not yield_model or not crop_encoder:
        return 25.0  # Default yield
    
    try:
        # Encode crop type
        crop_encoded = crop_encoder.transform([farm_data.crop_type])[0]
        
        # Prepare features
        features = np.array([[
            crop_encoded,
            weather["temperature"],
            weather["humidity"],
            weather["rainfall"],
            farm_data.soil_moisture,
            farm_data.water_usage,
            farm_data.fertilizer_usage,
            farm_data.energy_usage
        ]])
        
        prediction = yield_model.predict(features)[0]
        return max(5.0, float(prediction))
    except:
        return 25.0

def predict_efficiency(farm_data: FarmInput):
    if not efficiency_model:
        return 85.0  # Default efficiency
    
    try:
        features = np.array([[
            farm_data.soil_moisture,
            farm_data.water_usage,
            farm_data.fertilizer_usage,
            farm_data.energy_usage,
            farm_data.equipment_hours
        ]])
        
        prediction = efficiency_model.predict(features)[0]
        return max(0.0, min(100.0, float(prediction)))
    except:
        return 85.0

def optimize_energy(energy_usage: float):
    if energy_usage > 200:
        status = "High"
        recommendations = [
            "Switch to solar irrigation during peak hours",
            "Use energy-efficient LED lighting",
            "Optimize equipment scheduling",
            "Install smart sensors to reduce wastage"
        ]
        savings = 25
    elif energy_usage < 100:
        status = "Low"
        recommendations = ["Maintain current energy practices"]
        savings = 0
    else:
        status = "Medium"
        recommendations = [
            "Consider drip irrigation systems",
            "Use timer-based equipment operation"
        ]
        savings = 15
    
    return {
        "status": status,
        "recommendations": recommendations,
        "potential_savings": savings
    }

def generate_insights(farm_data: FarmInput, yield_pred: float, efficiency: float):
    insights = []
    
    if yield_pred > 30:
        insights.append({
            "type": "success",
            "title": "Excellent Yield Prediction",
            "message": f"Your {farm_data.crop_type} is predicted to yield {yield_pred:.1f} quintal/acre - above average!"
        })
    elif yield_pred < 20:
        insights.append({
            "type": "warning",
            "title": "Yield Improvement Needed",
            "message": f"Predicted yield is {yield_pred:.1f} quintal/acre. Consider increasing fertilizer or improving irrigation."
        })
    
    if efficiency > 90:
        insights.append({
            "type": "success",
            "title": "Optimal Farm Efficiency",
            "message": f"Your farm efficiency is {efficiency:.1f}% - excellent resource utilization!"
        })
    elif efficiency < 70:
        insights.append({
            "type": "warning",
            "title": "Efficiency Alert",
            "message": f"Farm efficiency at {efficiency:.1f}%. Optimize water and fertilizer usage."
        })
    
    if farm_data.soil_moisture < 30:
        insights.append({
            "type": "info",
            "title": "Low Soil Moisture",
            "message": f"Soil moisture at {farm_data.soil_moisture}%. Increase irrigation frequency."
        })
    
    return insights

# API Endpoints
@app.on_event("startup")
async def startup_event():
    init_db()

@app.post("/predict", response_model=PredictionResponse)
async def get_predictions(farm_data: FarmInput):
    try:
        # Get weather data
        weather = await get_weather_data()
        
        # Get ML predictions
        yield_pred = predict_yield(farm_data, weather)
        efficiency = predict_efficiency(farm_data)
        energy_opt = optimize_energy(farm_data.energy_usage)
        insights = generate_insights(farm_data, yield_pred, efficiency)
        
        # Store in database
        conn = sqlite3.connect('farm_data.db')
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO farm_records 
            (farmer_id, crop_type, soil_moisture, water_usage, fertilizer_usage, 
             labor_cost, equipment_hours, energy_usage, field_size, yield_prediction, efficiency_score)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', (
            farm_data.farmer_id, farm_data.crop_type, farm_data.soil_moisture,
            farm_data.water_usage, farm_data.fertilizer_usage, farm_data.labor_cost,
            farm_data.equipment_hours, farm_data.energy_usage, farm_data.field_size,
            yield_pred, efficiency
        ))
        conn.commit()
        conn.close()
        
        return PredictionResponse(
            yield_prediction=yield_pred,
            efficiency_score=efficiency,
            energy_status=energy_opt["status"],
            energy_recommendations=energy_opt["recommendations"],
            weather_data=weather,
            insights=insights
        )
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/historical/{farmer_id}")
async def get_historical_data(farmer_id: int):
    try:
        conn = sqlite3.connect('farm_data.db')
        df = pd.read_sql_query(
            "SELECT * FROM farm_records WHERE farmer_id = ? ORDER BY timestamp DESC LIMIT 10",
            conn, params=(farmer_id,)
        )
        conn.close()
        
        return df.to_dict('records')
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/dashboard/{farmer_id}")
async def get_dashboard_data(farmer_id: int):
    try:
        conn = sqlite3.connect('farm_data.db')
        
        # Get latest record
        latest = pd.read_sql_query(
            "SELECT * FROM farm_records WHERE farmer_id = ? ORDER BY timestamp DESC LIMIT 1",
            conn, params=(farmer_id,)
        )
        
        # Get historical trends
        trends = pd.read_sql_query(
            "SELECT efficiency_score, yield_prediction, timestamp FROM farm_records WHERE farmer_id = ? ORDER BY timestamp DESC LIMIT 6",
            conn, params=(farmer_id,)
        )
        
        conn.close()
        
        if latest.empty:
            return {"message": "No data found for farmer"}
        
        latest_record = latest.iloc[0]
        
        return {
            "current_efficiency": float(latest_record['efficiency_score']),
            "current_yield": float(latest_record['yield_prediction']),
            "trends": trends.to_dict('records'),
            "resource_distribution": {
                "water": float(latest_record['water_usage']),
                "fertilizer": float(latest_record['fertilizer_usage']),
                "energy": float(latest_record['energy_usage']),
                "labor": float(latest_record['labor_cost'])
            }
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)