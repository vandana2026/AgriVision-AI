"""
==========================================================
AI Smart Agriculture System
Crop Database Model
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


class Crop(Base):
    """
    Crop Database Model
    """

    __tablename__ = "crops"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False,
        index=True
    )

    crop_name = Column(
        String(100),
        nullable=False
    )

    area = Column(
        Float,
        nullable=False
    )

    soil_type = Column(
        String(100),
        nullable=False
    )

    season = Column(
        String(100),
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow
    )