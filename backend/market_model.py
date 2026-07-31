"""
==========================================================
AI Smart Agriculture System
Market Price Database Model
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





class Market(Base):

    """
    Stores crop market price records.
    """



    __tablename__ = "market_prices"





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





    location = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Market Information
    # ======================================================


    market_name = Column(

        String(150),

        nullable=False

    )





    price = Column(

        Float,

        nullable=False

    )





    unit = Column(

        String(50),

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

            f"<Market "

            f"id={self.id} "

            f"crop={self.crop_name} "

            f"price={self.price}>"

        )