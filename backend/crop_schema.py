"""
==========================================================
AI Smart Agriculture System
Crop Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Create Crop Request
# ======================================================


class CropCreate(BaseModel):

    """
    Schema for creating crop information.
    """



    crop_name: str = Field(

        ...,

        min_length=2,

        max_length=100

    )



    area: float = Field(

        ...,

        gt=0

    )



    soil_type: str = Field(

        ...,

        min_length=2,

        max_length=100

    )



    season: str = Field(

        ...,

        min_length=2,

        max_length=50

    )





    class Config:

        from_attributes = True





# ======================================================
# Update Crop Request
# ======================================================


class CropUpdate(BaseModel):

    """
    Schema for updating crop details.
    """



    crop_name: str | None = None


    area: float | None = None


    soil_type: str | None = None


    season: str | None = None





    class Config:

        from_attributes = True





# ======================================================
# Crop Response
# ======================================================


class CropResponse(BaseModel):

    """
    Response schema.
    """



    id: int


    user_id: int


    crop_name: str


    area: float


    soil_type: str


    season: str


    created_at: datetime





    class Config:

        from_attributes = True