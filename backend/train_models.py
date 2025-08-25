import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_squared_error, r2_score
import joblib
import os

# Create models directory
os.makedirs('models', exist_ok=True)

def generate_training_data(n_samples=5000):
    """Generate realistic farm training data"""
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
        equipment_hours = np.random.uniform(5, 40)
        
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
        
        # Calculate efficiency
        efficiency = (actual_yield / (water_usage + fertilizer_usage + energy_usage)) * 1000
        efficiency = np.clip(efficiency, 0, 100)
        
        data.append({
            'crop_type': crop,
            'temperature': temp,
            'humidity': humidity,
            'rainfall': rainfall,
            'soil_moisture': soil_moisture,
            'water_usage': water_usage,
            'fertilizer_usage': fertilizer_usage,
            'energy_usage': energy_usage,
            'equipment_hours': equipment_hours,
            'actual_yield': max(5, actual_yield),
            'efficiency': efficiency
        })
    
    return pd.DataFrame(data)

def train_yield_model(df):
    """Train yield prediction model"""
    print("Training Yield Prediction Model...")
    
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
    model = RandomForestRegressor(n_estimators=100, random_state=42, max_depth=10)
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"Yield Model Performance:")
    print(f"MSE: {mse:.2f}")
    print(f"R2 Score: {r2:.3f}")
    
    # Save model
    joblib.dump(model, 'models/yield_model.pkl')
    joblib.dump(le, 'models/crop_encoder.pkl')
    
    return model, le

def train_efficiency_model(df):
    """Train farm efficiency model"""
    print("Training Farm Efficiency Model...")
    
    features = ['soil_moisture', 'water_usage', 'fertilizer_usage', 'energy_usage', 'equipment_hours']
    X = df[features]
    y = df['efficiency']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42, max_depth=8)
    model.fit(X_train, y_train)
    
    y_pred = model.predict(X_test)
    mse = mean_squared_error(y_test, y_pred)
    r2 = r2_score(y_test, y_pred)
    
    print(f"Efficiency Model Performance:")
    print(f"MSE: {mse:.2f}")
    print(f"R2 Score: {r2:.3f}")
    
    joblib.dump(model, 'models/efficiency_model.pkl')
    return model

def test_models():
    """Test trained models with sample data"""
    print("\nTesting Models...")
    
    # Load models
    yield_model = joblib.load('models/yield_model.pkl')
    efficiency_model = joblib.load('models/efficiency_model.pkl')
    crop_encoder = joblib.load('models/crop_encoder.pkl')
    
    # Test data
    test_crop = 'wheat'
    test_features_yield = np.array([[
        crop_encoder.transform([test_crop])[0],  # wheat
        25,    # temperature
        60,    # humidity
        15,    # rainfall
        50,    # soil_moisture
        120,   # water_usage
        60,    # fertilizer_usage
        150    # energy_usage
    ]])
    
    test_features_efficiency = np.array([[
        50,    # soil_moisture
        120,   # water_usage
        60,    # fertilizer_usage
        150,   # energy_usage
        8      # equipment_hours
    ]])
    
    yield_pred = yield_model.predict(test_features_yield)[0]
    efficiency_pred = efficiency_model.predict(test_features_efficiency)[0]
    
    print(f"Sample Predictions:")
    print(f"Crop: {test_crop}")
    print(f"Predicted Yield: {yield_pred:.1f} quintal/acre")
    print(f"Predicted Efficiency: {efficiency_pred:.1f}%")

if __name__ == "__main__":
    print("🚜 Training Smart Farm ML Models...")
    
    # Generate training data
    print("Generating training data...")
    df = generate_training_data(5000)
    print(f"Generated {len(df)} training samples")
    
    # Train models
    yield_model, crop_encoder = train_yield_model(df)
    efficiency_model = train_efficiency_model(df)
    
    # Test models
    test_models()
    
    print("\n✅ Models trained and saved successfully!")
    print("📁 Saved files:")
    print("- models/yield_model.pkl")
    print("- models/efficiency_model.pkl")
    print("- models/crop_encoder.pkl")
    
    print("\n🚀 Ready to run FastAPI server: python main.py")