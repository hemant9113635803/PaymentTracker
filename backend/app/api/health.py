from fastapi import APIRouter
from app.config import settings
router=APIRouter(tags=["Health"])

@router.get("/health")
async def health():
    return {
        "status":"UP",
        "application":settings.app_name,
        "version":settings.app_version
    }
