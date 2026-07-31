"""
==========================================================
AI Smart Agriculture System
Market Price Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Market Price Request
# ======================================================


class MarketRequest(BaseModel):

    """
    Input for crop market price search.
    """



    crop_name: str = Field(

        ...,

        min_length=2,

        max_length=100

    )



    location: str = Field(

        ...,

        min_length=2,

        max_length=100

    )





    class Config:

        from_attributes = True





# ======================================================
# Market Price Response
# ======================================================


class MarketResponse(BaseModel):

    """
    Market price response.
    """



    id: int | None = None



    user_id: int | None = None



    crop_name: str



    location: str



    market_name: str



    price: float



    unit: str



    created_at: datetime | None = None





    class Config:

        from_attributes = True
