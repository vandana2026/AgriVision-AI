"""
==========================================================
AI Smart Agriculture System
Notification Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Create Notification Request
# ======================================================


class NotificationCreate(BaseModel):

    """
    Input schema for creating notification.
    """



    title: str = Field(

        ...,

        min_length=2,

        max_length=150

    )



    message: str = Field(

        ...,

        min_length=2,

        max_length=500

    )



    notification_type: str = Field(

        ...,

        min_length=2,

        max_length=50

    )





    class Config:

        from_attributes = True





# ======================================================
# Notification Response
# ======================================================


class NotificationResponse(BaseModel):

    """
    Notification response schema.
    """



    id: int | None = None



    user_id: int | None = None



    title: str



    message: str



    notification_type: str



    is_read: bool



    created_at: datetime | None = None





    class Config:

        from_attributes = True