from fastapi import APIRouter
from ..services.anomaly_service import get_anomalies
from ..services.climate_service import get_climate
from ..services.airquality_service import get_airquality
from ..services.spatial_service import get_spatial
from ..services.feature_importance_service import get_feature_importance

router = APIRouter()

@router.get("/anomaly")
def advanced_anomaly(country: str = ""):
    return get_anomalies(country)

@router.get("/climate")
def advanced_climate():
    return get_climate()

@router.get("/airquality")
def advanced_airquality():
    return get_airquality()

@router.get("/spatial")
def advanced_spatial():
    return get_spatial()

@router.get("/feature-importance")
def advanced_feature_importance():
    return get_feature_importance()
    
@router.get("/shap")
def advanced_shap():
    # We included shap directly inside feature_importance to avoid computing twice.
    # We can just return the SHAP chart directly from that response.
    res = get_feature_importance()
    return {"chart": res["shap_chart"]}
