import plotly.express as px
from .data_loader import get_df
from ..utils.chart_utils import fig_to_json

def get_climate():
    df = get_df()
    
    # Variance
    country_var = df.groupby('country')['temperature_celsius'].var().reset_index()
    top_var = country_var.nlargest(5, 'temperature_celsius')['country'].tolist()
    
    # Seasonal
    season_avg = df.groupby('season')['temperature_celsius'].mean().reset_index()
    fig_season = px.line(season_avg, x='season', y='temperature_celsius', title='Seasonal Temperature Pattern')
    
    # Climate zones (scatter)
    country_profile = df.groupby('country')[['temperature_celsius', 'precip_mm']].mean().reset_index()
    fig_zones = px.scatter(country_profile, x='temperature_celsius', y='precip_mm', hover_name='country', title='Climate Zones')
    
    return {
        "top_variance_countries": top_var,
        "seasonal_chart": fig_to_json(fig_season),
        "zones_chart": fig_to_json(fig_zones)
    }
