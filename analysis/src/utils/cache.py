import pandas as pd

_cached_df = None

def get_df() -> pd.DataFrame:
    global _cached_df
    if _cached_df is None:
        raise ValueError("DataFrame not loaded. Call load_data() first.")
    return _cached_df

def set_df(df: pd.DataFrame):
    global _cached_df
    _cached_df = df
