"""
==========================================================
AI Smart Agriculture System
Vegetable Detection Pydantic Schemas
==========================================================
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


# ==========================================================
# Vegetable Prediction Request
# ==========================================================

class VegetablePredictionRequest(BaseModel):
    """
    Vegetable prediction request.
    """

    vegetable_name: Optional[str] = Field(
        default=None,
        max_length=100
    )


# ==========================================================
# Vegetable Prediction Response
# ==========================================================

class VegetablePredictionResponse(BaseModel):
    """
    Prediction response.
    """

    success: bool = True

    vegetable_name: str

    confidence: float

    disease_name: Optional[str] = None

    recommendation: Optional[str] = None

    image_path: Optional[str] = None


# ==========================================================
# Vegetable History
# ==========================================================

class VegetableHistoryResponse(BaseModel):
    """
    Prediction history.
    """

    id: int

    user_id: int

    vegetable_name: str

    confidence: float

    disease_name: Optional[str]

    image_path: str

    predicted_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# ==========================================================
# Vegetable Details
# ==========================================================

class VegetableDetails(BaseModel):
    """
    Vegetable details.
    """

    vegetable_name: str

    confidence: float

    disease_name: Optional[str] = None

    symptoms: Optional[str] = None

    cause: Optional[str] = None

    remedy: Optional[str] = None

    prevention: Optional[str] = None

    recommendation: Optional[str] = None


# ==========================================================
# Vegetable Statistics
# ==========================================================

class VegetableStatistics(BaseModel):

    total_predictions: int

    healthy_count: int

    disease_count: int


# ==========================================================
# Vegetable Update Request
# ==========================================================

class VegetableUpdateRequest(BaseModel):

    recommendation: Optional[str] = None

    remedy: Optional[str] = None


# ==========================================================
# Vegetable Delete Response
# ==========================================================

class VegetableDeleteResponse(BaseModel):

    success: bool

    message: str


# ==========================================================
# Generic API Response
# ==========================================================

class VegetableAPIResponse(BaseModel):

    success: bool

    message: str

    data: Optional[dict] = None