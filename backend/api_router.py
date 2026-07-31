"""
==========================================================
AI Smart Agriculture System
Main API Router
==========================================================
"""

from fastapi import APIRouter


from auth import router as auth_router
from dashboard import router as dashboard_router
from disease import router as disease_router
from weed import router as weed_router
from vegetable import router as vegetable_router
from fruit import router as fruit_router
from crop import router as crop_router
from fertilizer import router as fertilizer_router
from irrigation import router as irrigation_router
from weather import router as weather_router
from market import router as market_router
from history import router as history_router
from report import router as reports_router
from notification import router as notification_router
from admin import router as admin_router



# ==========================================================
# API Router
# ==========================================================

api_router = APIRouter(
    prefix="/api/v1"
)



# ==========================================================
# Authentication
# ==========================================================

# IMPORTANT:
# auth.py already has prefix="/auth"
# so don't add prefix again here

api_router.include_router(
    auth_router,
    tags=["Authentication"]
)



# ==========================================================
# Dashboard
# ==========================================================

api_router.include_router(
    dashboard_router,
    prefix="/dashboard",
    tags=["Dashboard"]
)



# ==========================================================
# Disease
# ==========================================================

api_router.include_router(
    disease_router,
    prefix="/disease",
    tags=["Disease Detection"]
)



# ==========================================================
# Weed
# ==========================================================

api_router.include_router(
    weed_router,
    prefix="/weed",
    tags=["Weed Detection"]
)



# ==========================================================
# Vegetable
# ==========================================================

api_router.include_router(
    vegetable_router,
    prefix="/vegetable",
    tags=["Vegetable Detection"]
)



# ==========================================================
# Fruit
# ==========================================================

api_router.include_router(
    fruit_router,
    prefix="/fruit",
    tags=["Fruit Disease Detection"]
)



# ==========================================================
# Crop
# ==========================================================

api_router.include_router(
    crop_router,
    prefix="/crop",
    tags=["Crop Recommendation"]
)



# ==========================================================
# Fertilizer
# ==========================================================

api_router.include_router(
    fertilizer_router,
    prefix="/fertilizer",
    tags=["Fertilizer Recommendation"]
)



# ==========================================================
# Irrigation
# ==========================================================

api_router.include_router(
    irrigation_router,
    prefix="/irrigation",
    tags=["Irrigation"]
)



# ==========================================================
# Weather
# ==========================================================

api_router.include_router(
    weather_router,
    prefix="/weather",
    tags=["Weather"]
)



# ==========================================================
# Market
# ==========================================================

api_router.include_router(
    market_router,
    prefix="/market",
    tags=["Market Prices"]
)



# ==========================================================
# History
# ==========================================================

api_router.include_router(
    history_router,
    prefix="/history",
    tags=["Prediction History"]
)



# ==========================================================
# Reports
# ==========================================================

api_router.include_router(
    reports_router,
    prefix="/reports",
    tags=["Reports"]
)



# ==========================================================
# Notifications
# ==========================================================

api_router.include_router(
    notification_router,
    prefix="/notifications",
    tags=["Notifications"]
)



# ==========================================================
# Admin
# ==========================================================

api_router.include_router(
    admin_router,
    prefix="/admin",
    tags=["Admin"]
)