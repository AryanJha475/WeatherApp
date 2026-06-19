import plotly.express as px
from .data_loader import get_df
from ..utils.chart_utils import fig_to_json

def get_airquality():
    df = get_df()
    
    # Scatter plots
    sample = df.dropna(subset=['air_quality_PM2.5', 'air_quality_Carbon_Monoxide']).sample(min(1000, len(df)))
    fig_pm25_temp = px.scatter(sample, x='temperature_celsius', y='air_quality_PM2.5', title='PM2.5 vs Temperature')
    fig_pm25_hum = px.scatter(sample, x='humidity', y='air_quality_PM2.5', title='PM2.5 vs Humidity')
    fig_co_wind = px.scatter(sample, x='wind_kph', y='air_quality_Carbon_Monoxide', title='CO vs Wind Speed')
    
    # Top polluted
    country_pm25 = df.groupby('country')['air_quality_PM2.5'].mean().reset_index().nlargest(10, 'air_quality_PM2.5')
    
    # AQI dist
    if 'air_quality_PM2.5' in df.columns:
        fig_aqi_dist = px.histogram(df, x='air_quality_PM2.5', title='PM2.5 Distribution')
    else:
        fig_aqi_dist = None
        
    return {
        "pm25_temp_chart": fig_to_json(fig_pm25_temp),
        "pm25_hum_chart": fig_to_json(fig_pm25_hum),
        "co_wind_chart": fig_to_json(fig_co_wind),
        "top_polluted": [{"country": r['country'], "pm25": r['air_quality_PM2.5']} for _, r in country_pm25.iterrows()],
        "aqi_dist_chart": fig_to_json(fig_aqi_dist) if fig_aqi_dist else None
    }
