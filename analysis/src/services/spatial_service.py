import plotly.express as px
from .data_loader import get_df
from ..utils.chart_utils import fig_to_json

def get_spatial():
    df = get_df()
    
    agg = df.groupby('country')[['temperature_celsius', 'precip_mm', 'humidity']].mean().reset_index()
    
    fig_temp = px.choropleth(agg, locations="country", locationmode="country names", color="temperature_celsius", title="Global Temperature Distribution")
    fig_precip = px.choropleth(agg, locations="country", locationmode="country names", color="precip_mm", title="Global Precipitation Distribution")
    
    geojson_data = {
        "countries": [{"country": r['country'], "avg_temp": r['temperature_celsius'], "avg_precip": r['precip_mm'], "avg_humidity": r['humidity']} for _, r in agg.iterrows()]
    }
    
    return {
        "geojson": geojson_data,
        "temp_map": fig_to_json(fig_temp),
        "precip_map": fig_to_json(fig_precip)
    }
