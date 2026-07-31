"""
==========================================================
AI Smart Agriculture System
Prediction History Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import BaseModel





# ======================================================
# History Response
# ======================================================


class HistoryResponse(BaseModel):

    """
    Prediction history response schema.
    """



    id: int



    user_id: int



    prediction_type: str



    model_name: str



    image_path: str



    prediction_result: str



    confidence: float | None = None



    created_at: datetime





    class Config:

        from_attributes = True