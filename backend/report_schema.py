"""
==========================================================
AI Smart Agriculture System
Report Pydantic Schemas
==========================================================
"""


from datetime import datetime


from pydantic import (

    BaseModel,

    Field

)





# ======================================================
# Report Generation Request
# ======================================================


class ReportRequest(BaseModel):

    """
    Input schema for report generation.
    """



    report_type: str = Field(

        ...,

        min_length=2,

        max_length=100

    )





    class Config:

        from_attributes = True





# ======================================================
# Report Response
# ======================================================


class ReportResponse(BaseModel):

    """
    Generated report response.
    """



    id: int | None = None



    user_id: int | None = None



    report_type: str



    file_path: str



    created_at: datetime | None = None





    class Config:

        from_attributes = True