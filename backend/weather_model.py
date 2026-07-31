"""
==========================================================
AI Smart Agriculture System
Weather Database Model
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





class Weather(Base):

    """
    Stores weather information history.
    """



    __tablename__ = "weather_records"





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
    # Location
    # ======================================================


    city = Column(

        String(100),

        nullable=False

    )





    # ======================================================
    # Weather Parameters
    # ======================================================


    temperature = Column(

        Float,

        nullable=False

    )



    humidity = Column(

        Float,

        nullable=False

    )



    rain_probability = Column(

        Float,

        nullable=False

    )





    condition = Column(

        String(100),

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

            f"<Weather "

            f"id={self.id} "

            f"city={self.city}>"

        )