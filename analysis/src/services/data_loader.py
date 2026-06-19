import os
import pandas as pd
from dotenv import load_dotenv
from .cleaner import clean_data
from ..utils.cache import set_df, get_df

load_dotenv()

def load_and_prepare_data():
    dataset_path = os.getenv("DATASET_PATH", "./data/GlobalWeatherRepository.csv")
    
    if not os.path.exists(dataset_path):
        raise FileNotFoundError("Dataset not found. Please download GlobalWeatherRepository.csv from Kaggle and place it in analysis/data/")
        
    print(f"Loading dataset from {dataset_path}...")
    df = pd.read_csv(dataset_path)
    
    print(f"Initial shape: {df.shape}")
    
    cleaned_df, _ = clean_data(df)
    
    print(f"Cleaned shape: {cleaned_df.shape}")
    print(f"Columns: {cleaned_df.shape[1]}")
    
    if not cleaned_df.empty:
        start_date = cleaned_df['last_updated'].min().strftime('%Y-%m-%d')
        end_date = cleaned_df['last_updated'].max().strftime('%Y-%m-%d')
        print(f"Date range: {start_date} to {end_date}")
    
    set_df(cleaned_df)
    print("Data successfully loaded and cached.")
    return cleaned_df
