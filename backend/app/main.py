from fastapi import FastAPI
from app.api.health import router as health_router
from app.config import settings
from app.core.logger import app_logger

app=FastAPI(title=settings.app_name,version=settings.app_version)

@app.on_event("startup")
async def startup():
    app_logger.info("Application started")

@app.on_event("shutdown")
async def shutdown():
    app_logger.info("Application stopped")

app.include_router(health_router)
