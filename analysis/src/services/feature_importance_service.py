import os
import joblib
import pandas as pd
import shap
import plotly.express as px
import plotly.graph_objects as go
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import MinMaxScaler
from .data_loader import get_df
from ..utils.chart_utils import fig_to_json

MODELS_DIR = "models"
os.makedirs(MODELS_DIR, exist_ok=True)

def get_feature_importance():
    df = get_df().dropna()
    
    features = ['humidity', 'precip_mm', 'wind_kph', 'pressure_mb', 'visibility_km', 'uv_index', 'month', 'day_of_week']
    X = df[features]
    y = df['temperature_celsius']
    
    if len(X) > 10000:
        # Sample to speed up if too large
        sample_idx = X.sample(10000, random_state=42).index
        X = X.loc[sample_idx]
        y = y.loc[sample_idx]
        
    model_path = os.path.join(MODELS_DIR, "random_forest_model.pkl")
    scaler_path = os.path.join(MODELS_DIR, "scaler.pkl")
    
    if os.path.exists(model_path) and os.path.exists(scaler_path):
        print("Loaded existing model from disk")
        model = joblib.load(model_path)
        scaler = joblib.load(scaler_path)
        X_scaled = scaler.transform(X)
    else:
        print("Training new model")
        scaler = MinMaxScaler()
        X_scaled = scaler.fit_transform(X)
        model = RandomForestRegressor(n_estimators=100, random_state=42, n_jobs=-1)
        model.fit(X_scaled, y)
        joblib.dump(scaler, scaler_path)
        joblib.dump(model, model_path)
        
    importances = model.feature_importances_
    imp_df = pd.DataFrame({'feature': features, 'importance': importances}).sort_values('importance', ascending=False)
    
    fig = px.bar(imp_df, x='importance', y='feature', orientation='h', title='Feature Importance (Random Forest)')
    fig.update_layout(yaxis={'categoryorder':'total ascending'})
    
    # SHAP Explainability
    # Use TreeExplainer for Random Forest
    explainer = shap.TreeExplainer(model)
    # Take a smaller sample for SHAP to avoid long computation times
    X_sample = pd.DataFrame(X_scaled[:500], columns=features)
    shap_values = explainer.shap_values(X_sample)
    
    # Create a SHAP summary plot as a Plotly chart
    # We'll calculate mean absolute SHAP values for global feature importance
    mean_shap = np.abs(shap_values).mean(axis=0)
    shap_df = pd.DataFrame({'feature': features, 'mean_shap': mean_shap}).sort_values('mean_shap', ascending=False)
    
    fig_shap = px.bar(shap_df, x='mean_shap', y='feature', orientation='h', title='SHAP Summary Plot (Mean |SHAP| value)')
    fig_shap.update_layout(yaxis={'categoryorder':'total ascending'})
    
    return {
        "chart": fig_to_json(fig),
        "shap_chart": fig_to_json(fig_shap),
        "importances": [{"feature": r['feature'], "importance": r['importance']} for _, r in imp_df.iterrows()]
    }

import numpy as np # Added for SHAP calculation
