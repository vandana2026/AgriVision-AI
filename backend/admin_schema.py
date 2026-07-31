"""
==========================================================
AI Smart Agriculture System
Admin Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import BaseModel





# ======================================================
# Admin Statistics Response
# ======================================================


class AdminStatsResponse(BaseModel):

    """
    System statistics response.
    """



    total_users: int



    total_predictions: int



    total_reports: int



    system_status: str





    class Config:

        from_attributes = True





# ======================================================
# Admin User Response
# ======================================================


class AdminUserResponse(BaseModel):

    """
    User details for admin panel.
    """



    id: int



    name: str



    email: str



    role: str



    created_at: datetime | None = None





    class Config:

        from_attributes = True