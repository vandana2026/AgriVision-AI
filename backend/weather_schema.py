"""
==========================================================
AI Smart Agriculture System
Weather Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Weather Request
# ======================================================


class WeatherRequest(BaseModel):

    """
    Input for weather search.
    """



    city: str = Field(

        ...,

        min_length=2,

        max_length=100

    )





    class Config:

        from_attributes = True





# ======================================================
# Weather Response
# ======================================================


class WeatherResponse(BaseModel):

    """
    Weather API response schema.
    """



    id: int | None = None



    user_id: int | None = None



    city: str



    temperature: float



    humidity: float



    rain_probability: float



    condition: str



    created_at: datetime | None = None





    class Config:

        from_attributes = True