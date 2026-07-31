"""
==========================================================
AI Smart Agriculture System
Fertilizer Recommendation Database Model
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





class Fertilizer(Base):

    """
    Stores fertilizer recommendations.
    """



    __tablename__ = "fertilizer_recommendations"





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
    # Crop Information
    # ======================================================


    crop_name = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Soil Type
    # ======================================================


    soil_type = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Soil Nutrients
    # ======================================================


    nitrogen = Column(

        Float,

        nullable=False

    )



    phosphorus = Column(

        Float,

        nullable=False

    )



    potassium = Column(

        Float,

        nullable=False

    )





    # ======================================================
    # Recommendation Result
    # ======================================================


    fertilizer = Column(

        String(150),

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

            f"<Fertilizer "

            f"id={self.id} "

            f"crop={self.crop_name} "

            f"fertilizer={self.fertilizer}>"

        )