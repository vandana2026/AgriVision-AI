"""
==========================================================
AI Smart Agriculture System
Weed Detection Pydantic Schemas
==========================================================
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


# ==========================================================
# Weed Prediction Request
# ==========================================================

class WeedPredictionRequest(BaseModel):
    """
    Weed prediction request.
    """

    field_name: Optional[str] = Field(
        default=None,
        max_length=100
    )


# ==========================================================
# Weed Prediction Response
# ==========================================================

class WeedPredictionResponse(BaseModel):
    """
    Prediction response.
    """

    success: bool = True

    weed_name: str

    confidence: float

    scientific_name: Optional[str] = None

    recommendation: Optional[str] = None

    herbicide: Optional[str] = None

    image_path: Optional[str] = None


# ==========================================================
# Weed History
# ==========================================================

class WeedHistoryResponse(BaseModel):
    """
    Weed prediction history.
    """

    id: int

    user_id: int

    weed_name: str

    confidence: float

    image_path: str

    predicted_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# ==========================================================
# Weed Details
# ==========================================================

class WeedDetails(BaseModel):
    """
    Weed details.
    """

    weed_name: str

    scientific_name: Optional[str] = None

    confidence: float

    description: Optional[str] = None

    recommendation: Optional[str] = None

    herbicide: Optional[str] = None

    prevention: Optional[str] = None


# ==========================================================
# Weed Statistics
# ==========================================================

class WeedStatistics(BaseModel):

    total_predictions: int

    detected_weeds: int

    average_confidence: float


# ==========================================================
# Weed Update Request
# ==========================================================

class WeedUpdateRequest(BaseModel):

    recommendation: Optional[str] = None

    herbicide: Optional[str] = None


# ==========================================================
# Weed Delete Response
# ==========================================================

class WeedDeleteResponse(BaseModel):

    success: bool

    message: str


# ==========================================================
# Generic API Response
# ==========================================================

class WeedAPIResponse(BaseModel):

    success: bool

    message: str

    data: Optional[dict] = None