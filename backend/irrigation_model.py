"""
==========================================================
AI Smart Agriculture System
Irrigation Database Model
==========================================================
"""


from datetime import datetime


from sqlalchemy import (

    Column,
    Integer,
    String,
    Float,
    DateTime,
    ForeignKey

)


from database import Base





class Irrigation(Base):

    """
    Stores irrigation recommendation records.
    """



    __tablename__ = "irrigation_records"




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
    # Crop Details
    # ======================================================


    crop_name = Column(

        String(100),

        nullable=False

    )



    soil_type = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Weather / Soil Data
    # ======================================================


    temperature = Column(

        Float,

        nullable=False

    )



    humidity = Column(

        Float,

        nullable=False

    )



    soil_moisture = Column(

        Float,

        nullable=False

    )





    # ======================================================
    # Recommendation
    # ======================================================


    water_required = Column(

        String(50),

        nullable=False

    )



    irrigation_time = Column(

        String(100),

        nullable=False

    )



    reason = Column(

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

            f"<Irrigation "

            f"id={self.id} "

            f"crop={self.crop_name}>"

        )