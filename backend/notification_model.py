"""
==========================================================
AI Smart Agriculture System
Notification Database Model
==========================================================
"""


from datetime import datetime


from sqlalchemy import (

    Column,

    Integer,

    String,

    Boolean,

    DateTime,

    ForeignKey

)


from database import Base





class Notification(Base):

    """
    Stores user notifications and alerts.
    """



    __tablename__ = "notifications"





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
    # Notification Data
    # ======================================================


    title = Column(

        String(150),

        nullable=False

    )





    message = Column(

        String(500),

        nullable=False

    )





    notification_type = Column(

        String(50),

        nullable=False

    )





    # ======================================================
    # Status
    # ======================================================


    is_read = Column(

        Boolean,

        default=False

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

            f"<Notification "

            f"id={self.id} "

            f"type={self.notification_type}>"

        )