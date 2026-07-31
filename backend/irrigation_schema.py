"""
==========================================================
AI Smart Agriculture System
Irrigation Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Irrigation Recommendation Request
# ======================================================


class IrrigationRequest(BaseModel):

    """
    Input data for irrigation prediction.
    """



    crop_name: str = Field(

        ...,

        min_length=2,

        max_length=100

    )



    soil_type: str = Field(

        ...,

        min_length=2,

        max_length=100

    )



    temperature: float = Field(

        ...,

        ge=0

    )



    humidity: float = Field(

        ...,

        ge=0,

        le=100

    )



    soil_moisture: float = Field(

        ...,

        ge=0,

        le=100

    )





    class Config:

        from_attributes = True





# ======================================================
# Irrigation Response
# ======================================================


class IrrigationResponse(BaseModel):

    """
    Response schema for irrigation recommendation.
    """



    id: int | None = None



    user_id: int | None = None



    crop_name: str



    water_required: str



    irrigation_time: str



    reason: str



    created_at: datetime | None = None





    class Config:

        from_attributes = True