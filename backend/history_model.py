"""
==========================================================
AI Smart Agriculture System
Prediction History Database Model
==========================================================
"""


from datetime import datetime


from sqlalchemy import (

    Column,

    Integer,

    String,

    Float,

    Text,

    DateTime,

    ForeignKey

)


from database import Base





class PredictionHistory(Base):

    """
    Central table for all AI prediction records.

    Stores:
    - Disease predictions
    - Fruit disease predictions
    - Vegetable disease predictions
    - Weed detection
    - Future AI models
    """



    __tablename__ = "prediction_history"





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
    # Prediction Type
    # ======================================================


    prediction_type = Column(

        String(50),

        nullable=False

    )



    # Example:
    # disease
    # fruit
    # vegetable
    # weed





    # ======================================================
    # AI Model Name
    # ======================================================


    model_name = Column(

        String(100),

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
    # Prediction Result
    # ======================================================


    prediction_result = Column(

        Text,

        nullable=False

    )





    # ======================================================
    # Confidence Score
    # ======================================================


    confidence = Column(

        Float,

        nullable=True

    )





    # ======================================================
    # Created Time
    # ======================================================


    created_at = Column(

        DateTime,

        default=datetime.utcnow

    )





    def __repr__(self):

        return (

            f"<PredictionHistory "

            f"id={self.id} "

            f"type={self.prediction_type}>"

        )