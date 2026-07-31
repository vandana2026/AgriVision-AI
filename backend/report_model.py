"""
==========================================================
AI Smart Agriculture System
Report Database Model
==========================================================
"""


from datetime import datetime


from sqlalchemy import (

    Column,

    Integer,

    String,

    DateTime,

    ForeignKey

)


from database import Base





class Report(Base):

    """
    Stores generated AI agriculture reports.
    """



    __tablename__ = "reports"





    # ======================================================
    # Primary Key
    # ======================================================


    id = Column(

        Integer,

        primary_key=True,

        index=True

    )





    # ======================================================
    # User Reference
    # ======================================================


    user_id = Column(

        Integer,

        ForeignKey(

            "users.id",

            ondelete="CASCADE"

        ),

        nullable=False

    )





    # ======================================================
    # Report Information
    # ======================================================


    report_type = Column(

        String(100),

        nullable=False

    )



    # Example:
    # Disease Report
    # Farm Report
    # Crop Health Report





    file_path = Column(

        String(255),

        nullable=False

    )





    # ======================================================
    # Timestamp
    # ======================================================


    created_at = Column(

        DateTime,

        default=datetime.utcnow

    )





    def __repr__(self):

        return (

            f"<Report "

            f"id={self.id} "

            f"type={self.report_type}>"

        )