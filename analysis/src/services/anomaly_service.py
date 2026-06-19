import plotly.express as px
from sklearn.ensemble import IsolationForest
from .data_loader import get_df
from ..utils.chart_utils import fig_to_json

def get_anomalies(country: str):
    df = get_df()
    if country:
        df = df[df['country'].str.lower() == country.lower()]
    
    ts = df.groupby(df['last_updated'].dt.date)['temperature_celsius'].mean().reset_index()
    ts.columns = ['date', 'temperature']
    
    if len(ts) < 10:
        return {"error": "Not enough data"}
        
    model = IsolationForest(contamination=0.05, random_state=42)
    ts['anomaly'] = model.fit_predict(ts[['temperature']])
    ts['is_anomaly'] = ts['anomaly'] == -1
    
    fig = px.scatter(ts, x='date', y='temperature', color='is_anomaly', 
                     color_discrete_map={False: 'blue', True: 'red'},
                     title='Temperature Anomalies')
    fig.update_traces(mode='lines+markers')
                     
    anomaly_dates = ts[ts['is_anomaly']]['date'].astype(str).tolist()
    
    return {
        "chart": fig_to_json(fig),
        "anomaly_count": len(anomaly_dates),
        "anomaly_dates": anomaly_dates
    }
