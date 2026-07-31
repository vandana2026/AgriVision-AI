"""
==========================================================
AI Smart Agriculture System
Disease History Model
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


class DiseaseHistory(Base):
    """
    Disease Prediction History
    """

    __tablename__ = "disease_history"

    # ======================================================
    # Primary Key
    # ======================================================

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True
    )

    # ======================================================
    # Foreign Keys
    # ======================================================

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id"),
        nullable=False
    )

    prediction_id: Mapped[int] = mapped_column(
        ForeignKey("predictions.id"),
        nullable=False,
        unique=True
    )

    # ======================================================
    # Disease Information
    # ======================================================

    crop_name: Mapped[str] = mapped_column(
        String(100),
        nullable=False
    )

    disease_name: Mapped[str] = mapped_column(
        String(150),
        nullable=False
    )

    confidence: Mapped[float] = mapped_column(
        Float,
        nullable=False
    )

    severity: Mapped[str | None] = mapped_column(
        String(50),
        nullable=True
    )

    symptoms: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    causes: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    treatment: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    prevention: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    medicine: Mapped[str | None] = mapped_column(
        Text,
        nullable=True
    )

    image_path: Mapped[str | None] = mapped_column(
        String(500),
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
    # Relationships
    # ======================================================

    user = relationship(
        "User",
        backref="disease_history"
    )

    prediction = relationship(
        "Prediction",
        backref="disease_details"
    )

    # ======================================================
    # String Representation
    # ======================================================

    def __repr__(self) -> str:
        return (
            f"<DiseaseHistory("
            f"id={self.id}, "
            f"crop='{self.crop_name}', "
            f"disease='{self.disease_name}')>"
        )