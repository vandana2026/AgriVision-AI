"""
==========================================================
AI Smart Agriculture System
Fertilizer Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Fertilizer Recommendation Request
# ======================================================


class FertilizerRequest(BaseModel):

    """
    Input data for fertilizer recommendation.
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



    nitrogen: float = Field(

        ...,

        ge=0

    )



    phosphorus: float = Field(

        ...,

        ge=0

    )



    potassium: float = Field(

        ...,

        ge=0

    )





    class Config:

        from_attributes = True





# ======================================================
# Fertilizer Response
# ======================================================


class FertilizerResponse(BaseModel):

    """
    Response after recommendation.
    """



    id: int | None = None


    user_id: int | None = None


    crop_name: str


    fertilizer: str


    reason: str


    created_at: datetime | None = None





    class Config:

        from_attributes = True