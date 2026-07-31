"""
==========================================================
AI Smart Agriculture System
Dashboard Pydantic Schemas
==========================================================
"""


from datetime import datetime


from typing import Any, List


from pydantic import BaseModel





# ======================================================
# Prediction Summary
# ======================================================


class PredictionSummary(BaseModel):

    """
    Recent prediction information.
    """



    id: int



    prediction_type: str



    prediction_result: str



    confidence: float | None = None



    created_at: datetime





    class Config:

        from_attributes = True





# ======================================================
# Weather Summary
# ======================================================


class WeatherSummary(BaseModel):

    """
    Latest weather information.
    """



    temperature: float



    humidity: float



    rain_probability: float



    condition: str





    class Config:

        from_attributes = True





# ======================================================
# Market Summary
# ======================================================


class MarketSummary(BaseModel):

    """
    Latest market price information.
    """



    crop_name: str



    market_name: str



    price: float



    unit: str





    class Config:

        from_attributes = True





# ======================================================
# Dashboard Response
# ======================================================


class DashboardResponse(BaseModel):

    """
    Complete dashboard response.
    """



    total_predictions: int



    recent_predictions: List[Any]



    weather: Any | None = None



    market: Any | None = None





    class Config:

        from_attributes = True





# ======================================================
# Analytics Response
# ======================================================


class AnalyticsResponse(BaseModel):

    """
    AI analytics response.
    """



    disease_predictions: int



    weed_predictions: int