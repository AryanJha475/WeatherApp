import pandas as pd
import numpy as np

def get_season(month: int) -> str:
    if month in [3, 4, 5]:
        return "Spring"
    elif month in [6, 7, 8]:
        return "Summer"
    elif month in [9, 10, 11]:
        return "Autumn"
    else:
        return "Winter"

def get_temp_category(temp: float) -> str:
    if temp < 10:
        return "Cold"
    elif temp <= 20:
        return "Mild"
    elif temp <= 30:
        return "Warm"
    else:
        return "Hot"

def clean_data(df: pd.DataFrame) -> tuple[pd.DataFrame, pd.DataFrame]:
    # Keep original
    original_df = df.copy()

    # 1. Parse last_updated
    df['last_updated'] = pd.to_datetime(df['last_updated'], errors='coerce')
    
    # 2. Drop duplicates
    df = df.drop_duplicates()
    
    # 3. Drop rows where temperature_celsius is null
    df = df.dropna(subset=['temperature_celsius'])
    
    # 4. Fill numeric nulls with column median
    numeric_cols = df.select_dtypes(include=[np.number]).columns
    df[numeric_cols] = df[numeric_cols].fillna(df[numeric_cols].median())
    
    # 5. Remove temperature outliers beyond 3 SD
    temp_mean = df['temperature_celsius'].mean()
    temp_std = df['temperature_celsius'].std()
    df = df[np.abs(df['temperature_celsius'] - temp_mean) <= (3 * temp_std)]
    
    # 6. Add derived columns
    df['month'] = df['last_updated'].dt.month
    df['day_of_week'] = df['last_updated'].dt.dayofweek
    df['season'] = df['month'].apply(get_season)
    df['temp_category'] = df['temperature_celsius'].apply(get_temp_category)
    
    # NOTE: Normalization is intentionally excluded here to preserve original Celsius values.
    # Scaler logic is handled strictly inside specific ML models (XGBoost, Random Forest).
    
    return df, original_df
