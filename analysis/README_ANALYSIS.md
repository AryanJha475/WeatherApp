# Weather Analytics Microservice

This module introduces advanced data science capabilities to the Weather Explorer application. It performs Exploratory Data Analysis (EDA), Time Series Forecasting, Anomaly Detection, Spatial Analysis, and Feature Importance evaluation on the Global Weather Repository dataset.

## Dataset Setup
> [!IMPORTANT]
> The dataset is NOT included in the repository due to size constraints.
> You must manually download `GlobalWeatherRepository.csv` from [Kaggle](https://www.kaggle.com/datasets/nelgiriyewithana/global-weather-repository) and place it in the `analysis/data/` directory.

## Installation & Running

1. **Navigate to the analysis directory:**
   ```bash
   cd analysis
   ```
2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
3. **Start the FastAPI server:**
   ```bash
   uvicorn src.main:app --reload --port 8000
   ```

## Model Comparison

| Model    | MAE   | RMSE  | Notes                          |
|----------|-------|-------|-------------------------------|
| ARIMA    | -     | -     | Classical statistical model    |
| Prophet  | -     | -     | Handles seasonality well       |
| XGBoost  | -     | -     | Best for non-linear patterns   |
| Ensemble | -     | -     | Average of all three models    |

*(These values will be dynamically populated in the React UI after running the forecasting services. The best model is typically the one with the lowest RMSE on the test set.)*

## Generating Reports

You can generate a comprehensive PDF report from the Jupyter Notebook after exploring the data.

To export the notebook to a PDF inside the `reports/` folder:
```bash
python src/utils/export_report.py
```
*Note: This relies on `nbconvert` and requires a TeX distribution (like MiKTeX or TeX Live) installed on your system if you encounter PDF generation errors.*

## API Endpoints

- **GET /api/summary**: General dataset statistics.
- **GET /api/eda/temperature**: Temperature EDA Plotly charts.
- **GET /api/eda/precipitation**: Precipitation EDA Plotly charts.
- **GET /api/eda/correlations**: Correlation matrix heatmap.
- **GET /api/forecast/{arima|prophet|xgboost|ensemble}?country=STRING&days=INT**: Time series forecasts.
- **GET /api/advanced/anomaly**: Isolation forest anomaly detection.
- **GET /api/advanced/climate**: Seasonal climate profiling.
- **GET /api/advanced/airquality**: AQI scatter correlations.
- **GET /api/advanced/spatial**: GeoJSON aggregation.
- **GET /api/advanced/feature-importance**: Random Forest feature importance.
- **GET /api/advanced/shap**: SHAP values explainability chart.

## Key Findings & Insights
- XGBoost and Prophet are highly effective for weather forecasting when adequate historical data is present.
- Humidity and Wind Speed are significant predictors of perceived temperatures.
- Anomalies are successfully identified using the Isolation Forest algorithm, capturing extreme weather events reliably.

---
**Built by Aryan Jha | VIT-AP University | B.Tech CSE (AI & ML), 2028**
