"""
==========================================================
AI Smart Agriculture System
Disease Pydantic Schemas
==========================================================
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


# ==========================================================
# Disease Prediction Request
# ==========================================================

class DiseasePredictionRequest(BaseModel):
    """
    Request schema for disease prediction.
    """

    crop_name: Optional[str] = Field(
        default=None,
        max_length=100
    )


# ==========================================================
# Disease Prediction Response
# ==========================================================

class DiseasePredictionResponse(BaseModel):
    """
    Prediction response.
    """

    success: bool = True

    disease_name: str

    confidence: float

    remedy: Optional[str] = None

    recommendation: Optional[str] = None

    image_path: Optional[str] = None


# ==========================================================
# Disease History Response
# ==========================================================

class DiseaseHistoryResponse(BaseModel):
    """
    History schema.
    """

    id: int

    user_id: int

    disease_name: str

    confidence: float

    image_path: str

    predicted_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


# ==========================================================
# Disease Details
# ==========================================================

class DiseaseDetails(BaseModel):
    """
    Complete disease information.
    """

    disease_name: str

    crop_name: Optional[str] = None

    confidence: float

    symptoms: Optional[str] = None

    cause: Optional[str] = None

    remedy: Optional[str] = None

    prevention: Optional[str] = None

    recommendation: Optional[str] = None


# ==========================================================
# Disease Delete Response
# ==========================================================

class DiseaseDeleteResponse(BaseModel):

    success: bool

    message: str


# ==========================================================
# Disease Statistics
# ==========================================================

class DiseaseStatistics(BaseModel):

    total_predictions: int

    healthy_count: int

    disease_count: int


# ==========================================================
# Disease Update Request
# ==========================================================

class DiseaseUpdateRequest(BaseModel):

    remedy: Optional[str] = None

    recommendation: Optional[str] = None


# ==========================================================
# Generic API Response
# ==========================================================

class DiseaseAPIResponse(BaseModel):

    success: bool

    message: str

    data: Optional[dict] = None