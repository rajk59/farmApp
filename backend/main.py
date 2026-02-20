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

# CORS middleware to allow your Next.js frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Data Models ---

class UserLogin(BaseModel):
    email: str
    password: str

class UserRegistration(BaseModel):
    username: str
    password: str
    email: str
    full_name: str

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

# --- Database Initialization ---

def init_db():
    conn = sqlite3.connect('farm_data.db')
    cursor = conn.cursor()
    
    # Create farm_records table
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
    
    # Create users table for registration and login
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE,
            password TEXT,
            email TEXT UNIQUE,
            full_name TEXT
        )
    ''')
    
    conn.commit()
    conn.close()

# --- ML Model Loading ---

def load_models():
    try:
        # Paths must match your project directory structure
        yield_model = joblib.load('models/yield_model.pkl')
        efficiency_model = joblib.load('models/efficiency_model.pkl')
        crop_encoder = joblib.load('models/crop_encoder.pkl')
        return yield_model, efficiency_model, crop_encoder
    except:
        return None, None, None

yield_model, efficiency_model, crop_encoder = load_models()

# --- Weather API integration ---

async def get_weather_data(location: str = "Delhi"):
    try:
        api_key = "your_weather_api_key"
        url = f"http://api.openweathermap.org/data/2.5/weather?q={location}&appid={api_key}&units=metric"
        
        # Simulated fallback data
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

# --- Logic Helper Functions ---

def predict_yield(farm_data: FarmInput, weather: dict):
    if not yield_model or not crop_encoder:
        return 25.0
    try:
        crop_encoded = crop_encoder.transform([farm_data.crop_type])[0]
        features = np.array([[
            crop_encoded, weather["temperature"], weather["humidity"],
            weather["rainfall"], farm_data.soil_moisture, farm_data.water_usage,
            farm_data.fertilizer_usage, farm_data.energy_usage
        ]])
        prediction = yield_model.predict(features)[0]
        return max(5.0, float(prediction))
    except:
        return 25.0

def predict_efficiency(farm_data: FarmInput):
    if not efficiency_model:
        return 85.0
    try:
        features = np.array([[
            farm_data.soil_moisture, farm_data.water_usage, 
            farm_data.fertilizer_usage, farm_data.energy_usage, farm_data.equipment_hours
        ]])
        prediction = efficiency_model.predict(features)[0]
        return max(0.0, min(100.0, float(prediction)))
    except:
        return 85.0

def optimize_energy(energy_usage: float):
    if energy_usage > 200:
        return {
            "status": "High",
            "recommendations": ["Switch to solar irrigation", "Use LED lighting", "Optimize scheduling"],
            "potential_savings": 25
        }
    elif energy_usage < 100:
        return {"status": "Low", "recommendations": ["Maintain practices"], "potential_savings": 0}
    else:
        return {"status": "Medium", "recommendations": ["Drip irrigation", "Timer-based equipment"], "potential_savings": 15}

def generate_insights(farm_data: FarmInput, yield_pred: float, efficiency: float):
    insights = []
    if yield_pred > 30:
        insights.append({"type": "success", "title": "Excellent Yield", "message": "Yield is above average!"})
    elif yield_pred < 20:
        insights.append({"type": "warning", "title": "Low Yield", "message": "Consider more fertilizer."})
    
    if efficiency > 90:
        insights.append({"type": "success", "title": "High Efficiency", "message": "Great resource utilization!"})
    
    if farm_data.soil_moisture < 30:
        insights.append({"type": "info", "title": "Dry Soil", "message": "Increase irrigation frequency."})
    return insights

# --- API Endpoints ---

@app.on_event("startup")
async def startup_event():
    init_db()

@app.post("/register")
async def register_user(user: UserRegistration):
    try:
        conn = sqlite3.connect('farm_data.db')
        cursor = conn.cursor()
        cursor.execute('''
            INSERT INTO users (username, password, email, full_name)
            VALUES (?, ?, ?, ?)
        ''', (user.username, user.password, user.email, user.full_name))
        conn.commit()
        conn.close()
        return {"message": "Registration successful"}
    except sqlite3.IntegrityError:
        raise HTTPException(status_code=400, detail="Username or Email already exists")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/login")
async def login_user(credentials: UserLogin):
    try:
        conn = sqlite3.connect('farm_data.db')
        cursor = conn.cursor()
        # Verify credentials against database
        cursor.execute('''
            SELECT id, full_name, email FROM users 
            WHERE email = ? AND password = ?
        ''', (credentials.email, credentials.password))
        
        user = cursor.fetchone()
        conn.close()

        if user:
            return {
                "success": True,
                "user": {
                    "id": user[0],
                    "name": user[1],
                    "email": user[2]
                }
            }
        else:
            raise HTTPException(status_code=401, detail="Invalid email or password")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict", response_model=PredictionResponse)
async def get_predictions(farm_data: FarmInput):
    try:
        weather = await get_weather_data()
        yield_pred = predict_yield(farm_data, weather)
        efficiency = predict_efficiency(farm_data)
        energy_opt = optimize_energy(farm_data.energy_usage)
        insights = generate_insights(farm_data, yield_pred, efficiency)
        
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
        df = pd.read_sql_query("SELECT * FROM farm_records WHERE farmer_id = ? ORDER BY timestamp DESC LIMIT 10", conn, params=(farmer_id,))
        conn.close()
        return df.to_dict('records')
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/dashboard/{farmer_id}")
async def get_dashboard_data(farmer_id: int):
    try:
        conn = sqlite3.connect('farm_data.db')
        latest = pd.read_sql_query("SELECT * FROM farm_records WHERE farmer_id = ? ORDER BY timestamp DESC LIMIT 1", conn, params=(farmer_id,))
        trends = pd.read_sql_query("SELECT efficiency_score, yield_prediction, timestamp FROM farm_records WHERE farmer_id = ? ORDER BY timestamp DESC LIMIT 6", conn, params=(farmer_id,))
        conn.close()
        
        if latest.empty:
            return {"message": "No data found for farmer"}
        
        lr = latest.iloc[0]
        return {
            "current_efficiency": float(lr['efficiency_score']),
            "current_yield": float(lr['yield_prediction']),
            "trends": trends.to_dict('records'),
            "resource_distribution": {
                "water": float(lr['water_usage']),
                "fertilizer": float(lr['fertilizer_usage']),
                "energy": float(lr['energy_usage']),
                "labor": float(lr['labor_cost'])
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)