from fastapi import APIRouter, Query
from ..services.forecast_service import get_arima_forecast, get_prophet_forecast, get_xgboost_forecast, get_ensemble_forecast

router = APIRouter()

@router.get("/arima")
def forecast_arima(country: str = "", days: int = Query(30, ge=1, le=365)):
    return get_arima_forecast(country, days)

@router.get("/prophet")
def forecast_prophet(country: str = "", days: int = Query(30, ge=1, le=365)):
    return get_prophet_forecast(country, days)

@router.get("/xgboost")
def forecast_xgboost(country: str = "", days: int = Query(30, ge=1, le=365)):
    return get_xgboost_forecast(country, days)

@router.get("/ensemble")
def forecast_ensemble(country: str = "", days: int = Query(30, ge=1, le=365)):
    return get_ensemble_forecast(country, days)
