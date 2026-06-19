import json
import plotly.graph_objects as go

def fig_to_json(fig: go.Figure) -> dict:
    return json.loads(fig.to_json())
