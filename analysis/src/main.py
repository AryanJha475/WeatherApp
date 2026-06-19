import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from .services.data_loader import load_and_prepare_data
from .routes import summary, eda, forecast, advanced
from .services.data_loader import get_df

load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    load_and_prepare_data()
    yield
    # Shutdown
    pass

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[os.getenv("CLIENT_URL", "http://localhost:5173")],
    allow_methods=["GET"],
    allow_headers=["*"],
)

app.include_router(summary.router, prefix="/api/summary", tags=["Summary"])
app.include_router(eda.router, prefix="/api/eda", tags=["EDA"])
app.include_router(forecast.router, prefix="/api/forecast", tags=["Forecast"])
app.include_router(advanced.router, prefix="/api/advanced", tags=["Advanced"])

@app.get("/api/health")
def health_check():
    df = get_df()
    return {
        "status": "ok",
        "rows": len(df),
        "columns": len(df.columns)
    }

if __name__ == "__main__":
    import uvicorn
    port = int(os.getenv("PORT", 8000))
    uvicorn.run("src.main:app", host="0.0.0.0", port=port, reload=True)
