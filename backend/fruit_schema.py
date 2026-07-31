"""
==========================================================
AI Smart Agriculture System
Fruit Disease Pydantic Schemas
==========================================================
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


# ==========================================================
# Fruit Prediction Request
# ==========================================================

class FruitPredictionRequest(BaseModel):
    """
    Fruit disease prediction request.
    """

    fruit_name: Optional[str] = Field(
        default=None,
        max_length=100
    )


# ==========================================================
# Fruit Prediction Response
# ==========================================================

class FruitPredictionResponse(BaseModel):
    """
    Prediction response.
    """

    success: bool = True

    fruit_name: str

    disease_name: str

    confidence: float

    remedy: Optional[str] = None

    recommendation: Optional[str] = None

    image_path: Optional[str] = None


# ==========================================================
# Fruit History
# ==========================================================

class FruitHistoryResponse(BaseModel):
    """
    Prediction history.
    """

    id: int

    user_id: int

    fruit_name: str

    disease_name: str

    confidence: float

    image_path: str

    predicted_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# ==========================================================
# Fruit Details
# ==========================================================

class FruitDetails(BaseModel):
    """
    Complete disease information.
    """

    fruit_name: str

    disease_name: str

    confidence: float

    symptoms: Optional[str] = None

    cause: Optional[str] = None

    remedy: Optional[str] = None

    prevention: Optional[str] = None

    recommendation: Optional[str] = None


# ==========================================================
# Fruit Statistics
# ==========================================================

class FruitStatistics(BaseModel):

    total_predictions: int

    healthy_count: int

    disease_count: int


# ==========================================================
# Fruit Update
# ==========================================================

class FruitUpdateRequest(BaseModel):

    remedy: Optional[str] = None

    recommendation: Optional[str] = None


# ==========================================================
# Delete Response
# ==========================================================

class FruitDeleteResponse(BaseModel):

    success: bool

    message: str


# ==========================================================
# Generic API Response
# ==========================================================

class FruitAPIResponse(BaseModel):

    success: bool

    message: str

    data: Optional[dict] = None