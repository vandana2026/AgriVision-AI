"""
==========================================================
AI Smart Agriculture System
Prediction Model
==========================================================
"""

from datetime import datetime

from sqlalchemy import (
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text
)

from sqlalchemy.orm import (
    Mapped,
    mapped_column,
    relationship
)

from database import Base


class Prediction(Base):
    """
    Master Prediction Table
    """

    __tablename__ = "predictions"

    # ======================================================
    # Primary Key
    # ======================================================

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    # ======================================================
    # User
    # ======================================================

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    # ======================================================
    # Prediction Details
    # ======================================================

    prediction_type: Mapped[str] = mapped_column(
        String(50),
        nullable=False
    )

    predicted_label: Mapped[str] = mapped_column(
        String(255),
        nullable=False
    )

    confidence: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    image_path: Mapped[str | None] = mapped_column(
        String(500),
        nullable=True
    )

    description: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    recommendation: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    # ======================================================
    # Timestamp
    # ======================================================

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
        nullable=False
    )

    # ======================================================
    # Relationship
    # ======================================================

    user = relationship(
        "User",
        backref="predictions"
    )

    # ======================================================
    # Representation
    # ======================================================

    def __repr__(self) -> str:
        return (
            f"<Prediction("
            f"id={self.id}, "
            f"type='{self.prediction_type}', "
            f"label='{self.predicted_label}')>"
        )