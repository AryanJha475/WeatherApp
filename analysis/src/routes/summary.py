from fastapi import APIRouter
from ..services.data_loader import get_df

router = APIRouter()

@router.get("/")
def get_summary():
    df = get_df()
    return {
        "total_rows": len(df),
        "total_columns": len(df.columns),
        "countries": df['country'].nunique(),
        "cities": df['location_name'].nunique(),
        "date_range": {
            "start": df['last_updated'].min().strftime('%Y-%m-%d'),
            "end": df['last_updated'].max().strftime('%Y-%m-%d')
        },
        "avg_temperature": float(df['temperature_celsius'].mean()),
        "avg_humidity": float(df['humidity'].mean()),
        "top_countries": df['country'].value_counts().head(10).index.tolist(),
        "missing_values_handled": True
    }
