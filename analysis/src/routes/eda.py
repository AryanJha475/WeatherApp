from fastapi import APIRouter
from ..services.eda_service import get_temperature_eda, get_precipitation_eda, get_correlations_eda

router = APIRouter()

@router.get("/temperature")
def eda_temperature():
    return get_temperature_eda()

@router.get("/precipitation")
def eda_precipitation():
    return get_precipitation_eda()

@router.get("/correlations")
def eda_correlations():
    return get_correlations_eda()
