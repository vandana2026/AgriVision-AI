"""
==========================================================
AI Smart Agriculture System
Weed Detection History Database Model
==========================================================
"""


from datetime import datetime


from sqlalchemy import (

    Column,

    Integer,

    String,

    Float,

    DateTime,

    ForeignKey,

    Text

)


from database import Base





class WeedHistory(Base):

    """
    Stores weed detection prediction records.
    """



    __tablename__ = "weed_history"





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
    # Weed Name
    # ======================================================


    weed_name = Column(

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
    # Bounding Box Data
    # ======================================================


    bounding_boxes = Column(

        Text,

        nullable=True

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

            f"<WeedHistory "

            f"id={self.id} "

            f"weed={self.weed_name}>"

        )