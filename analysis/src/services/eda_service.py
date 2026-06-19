import plotly.express as px
from .data_loader import get_df
from ..utils.chart_utils import fig_to_json

def get_temperature_eda():
    df = get_df()
    
    # Global average temperature trend
    daily_avg = df.groupby(df['last_updated'].dt.date)['temperature_celsius'].mean().reset_index()
    fig_trend = px.line(daily_avg, x='last_updated', y='temperature_celsius', title='Global Average Temperature Trend')
    
    # Temperature distribution
    fig_dist = px.histogram(df, x='temperature_celsius', title='Temperature Distribution')
    
    # Temperature by season
    fig_season = px.box(df, x='season', y='temperature_celsius', title='Temperature by Season')
    
    # Top hottest and coldest countries
    country_avg = df.groupby('country')['temperature_celsius'].mean().reset_index()
    hottest = country_avg.nlargest(10, 'temperature_celsius')
    coldest = country_avg.nsmallest(10, 'temperature_celsius')
    
    fig_hottest = px.bar(hottest, x='country', y='temperature_celsius', title='Top 10 Hottest Countries')
    fig_coldest = px.bar(coldest, x='country', y='temperature_celsius', title='Top 10 Coldest Countries')
    
    return {
        "trend": fig_to_json(fig_trend),
        "distribution": fig_to_json(fig_dist),
        "season": fig_to_json(fig_season),
        "hottest": fig_to_json(fig_hottest),
        "coldest": fig_to_json(fig_coldest)
    }

def get_precipitation_eda():
    df = get_df()
    
    daily_precip = df.groupby(df['last_updated'].dt.date)['precip_mm'].mean().reset_index()
    fig_trend = px.line(daily_precip, x='last_updated', y='precip_mm', title='Precipitation Trend')
    
    monthly_precip = df.groupby('month')['precip_mm'].mean().reset_index()
    fig_monthly = px.bar(monthly_precip, x='month', y='precip_mm', title='Monthly Average Precipitation')
    
    fig_scatter = px.scatter(df.sample(min(1000, len(df))), x='humidity', y='precip_mm', title='Precipitation vs Humidity')
    
    country_precip = df.groupby('country')['precip_mm'].mean().reset_index().nlargest(10, 'precip_mm')
    fig_countries = px.bar(country_precip, x='country', y='precip_mm', title='Highest Precipitation Countries')
    
    return {
        "trend": fig_to_json(fig_trend),
        "monthly": fig_to_json(fig_monthly),
        "scatter": fig_to_json(fig_scatter),
        "countries": fig_to_json(fig_countries)
    }

def get_correlations_eda():
    df = get_df()
    cols = ['temperature_celsius', 'humidity', 'precip_mm', 'wind_kph', 'pressure_mb', 'uv_index', 'visibility_km']
    corr_matrix = df[cols].corr()
    
    fig_corr = px.imshow(corr_matrix, text_auto=True, title='Correlation Matrix Heatmap')
    
    # Get top correlations
    corr_unstacked = corr_matrix.unstack()
    corr_unstacked = corr_unstacked[corr_unstacked < 1.0] # Remove self correlation
    
    top_pos = corr_unstacked.nlargest(5).reset_index()
    top_neg = corr_unstacked.nsmallest(5).reset_index()
    
    return {
        "heatmap": fig_to_json(fig_corr),
        "top_positive": [{"var1": r['level_0'], "var2": r['level_1'], "val": r[0]} for _, r in top_pos.iterrows()],
        "top_negative": [{"var1": r['level_0'], "var2": r['level_1'], "val": r[0]} for _, r in top_neg.iterrows()]
    }
