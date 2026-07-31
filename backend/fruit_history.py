"""
==========================================================
AI Smart Agriculture System
Fruit Disease History Database Model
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




class FruitHistory(Base):

    """
    Stores fruit disease prediction records.
    """


    __tablename__ = "fruit_history"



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
    # Fruit Name
    # ======================================================

    fruit_name = Column(

        String(100),

        nullable=False

    )



    # ======================================================
    # Disease Prediction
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

            f"<FruitHistory "

            f"id={self.id} "

            f"fruit={self.fruit_name} "

            f"disease={self.disease_name}>"

        )