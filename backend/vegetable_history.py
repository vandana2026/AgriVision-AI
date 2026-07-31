"""
==========================================================
AI Smart Agriculture System
Vegetable Disease History Database Model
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





class VegetableHistory(Base):

    """
    Stores vegetable disease prediction records.
    """



    __tablename__ = "vegetable_history"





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
    # Uploaded Image
    # ======================================================


    image_path = Column(

        String(255),

        nullable=False

    )





    # ======================================================
    # Vegetable Name
    # ======================================================


    vegetable_name = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Disease Name
    # ======================================================


    disease_name = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Confidence Score
    # ======================================================


    confidence = Column(

        Float,

        nullable=False

    )





    # ======================================================
    # Created Timestamp
    # ======================================================


    created_at = Column(

        DateTime,

        default=datetime.utcnow

    )





    def __repr__(self):

        return (

            f"<VegetableHistory "

            f"id={self.id} "

            f"vegetable={self.vegetable_name} "

            f"disease={self.disease_name}>"

        )