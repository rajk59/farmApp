# Python ML Training Script (Example)
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_squared_error, r2_score
import joblib

# Step 1: Generate Training Data
def generate_farm_data(n_samples=5000):
    np.random.seed(42)
    
    crops = ['wheat', 'rice', 'cotton', 'sugarcane']
    data = []
    
    for i in range(n_samples):
        crop = np.random.choice(crops)
        temp = np.random.uniform(15, 35)
        humidity = np.random.uniform(30, 80)
        rainfall = np.random.uniform(0, 30)
        soil_moisture = np.random.uniform(20, 80)
        water_usage = np.random.uniform(50, 250)
        fertilizer_usage = np.random.uniform(20, 100)
        energy_usage = np.random.uniform(100, 300)
        
        # Calculate realistic yield based on conditions
        base_yield = {'wheat': 25, 'rice': 30, 'cotton': 15, 'sugarcane': 40}[crop]
        
        # Environmental factors
        temp_factor = 1 - abs(temp - 25) * 0.02
        humidity_factor = 1 - abs(humidity - 60) * 0.005
        rainfall_factor = min(1, rainfall / 15)
        
        # Resource factors
        soil_factor = soil_moisture / 100
        water_factor = min(1, water_usage / 150)
        fertilizer_factor = min(1, fertilizer_usage / 60)
        
        # Calculate final yield
        yield_multiplier = (temp_factor * humidity_factor * rainfall_factor * 
                          soil_factor * water_factor * fertilizer_factor)
        actual_yield = base_yield * yield_multiplier * np.random.uniform(0.8, 1.2)
        
        data.append({
            'crop_type': crop,
            'temperature': temp,
            'humidity': humidity,
            'rainfall': rainfall,
            'soil_moisture': soil_moisture,
            'water_usage': water_usage,
            'fertilizer_usage': fertilizer_usage,
            'energy_usage': energy_usage,
            'actual_yield': max(5, actual_yield)
        })
    
    return pd.DataFrame(data)

# Step 2: Train Yield Prediction Model
def train_yield_model():
    # Generate data
    df = generate_farm_data()
    
    # Encode categorical variables
    le = LabelEncoder()
    df['crop_encoded'] = le.fit_transform(df['crop_type'])
    
    # Features and target
    features = ['crop_encoded', 'temperature', 'humidity', 'rainfall', 
               'soil_moisture', 'water_usage', 'fertilizer_usage', 'energy_usage']
    X = df[features]
    y = df['actual_yield']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    # Train model
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"Yield Model Performance:")
    print(f"MSE: {mse:.2f}")
    print(f"R2 Score: {r2:.2f}")
    
    # Save model
    joblib.dump(model, 'yield_model.pkl')
    joblib.dump(le, 'crop_encoder.pkl')
    
    return model, le

# Step 3: Train Efficiency Model
def train_efficiency_model():
    df = generate_farm_data()
    
    # Calculate efficiency (yield per unit resource)
    df['efficiency'] = (df['actual_yield'] / 
                       (df['water_usage'] + df['fertilizer_usage'] + df['energy_usage'])) * 1000
    df['efficiency'] = np.clip(df['efficiency'], 0, 100)
    
    features = ['soil_moisture', 'water_usage', 'fertilizer_usage', 'energy_usage']
    X = df[features]
    y = df['efficiency']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"Efficiency Model Performance:")
    print(f"MSE: {mse:.2f}")
    print(f"R2 Score: {r2:.2f}")
    
    joblib.dump(model, 'efficiency_model.pkl')
    return model

# Step 4: Example Prediction Function
def predict_yield(crop, temp, humidity, rainfall, soil_moisture, water, fertilizer, energy):
    # Load models
    model = joblib.load('yield_model.pkl')
    le = joblib.load('crop_encoder.pkl')
    
    # Encode crop
    crop_encoded = le.transform([crop])[0]
    
    # Make prediction
    features = np.array([[crop_encoded, temp, humidity, rainfall, 
                         soil_moisture, water, fertilizer, energy]])
    prediction = model.predict(features)[0]
    
    return max(5, prediction)

if __name__ == "__main__":
    print("Training ML Models for Smart Farm Dashboard...")
    
    # Train models
    yield_model, crop_encoder = train_yield_model()
    efficiency_model = train_efficiency_model()
    
    # Example prediction
    predicted_yield = predict_yield('wheat', 25, 60, 15, 50, 120, 60, 150)
    print(f"\\nExample Prediction:")
    print(f"Wheat yield prediction: {predicted_yield:.1f} quintal/acre")
    
    print("\\nModels saved successfully!")
    print("- yield_model.pkl")
    print("- efficiency_model.pkl") 
    print("- crop_encoder.pkl")