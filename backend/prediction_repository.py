"""
==========================================================
AI Smart Agriculture System
Prediction Repository
==========================================================
"""

from typing import List, Optional

from sqlalchemy.orm import Session

from prediction import Prediction


class PredictionRepository:
    """
    Repository for Prediction database operations.
    """

    def __init__(self, db: Session):
        self.db = db

    # ======================================================
    # Create Prediction
    # ======================================================

    def create(
        self,
        prediction: Prediction
    ) -> Prediction:

        self.db.add(prediction)
        self.db.commit()
        self.db.refresh(prediction)

        return prediction

    # ======================================================
    # Save Prediction
    # ======================================================

    def save(
        self,
        prediction: Prediction
    ) -> Prediction:

        return self.create(prediction)

    # ======================================================
    # Get By ID
    # ======================================================

    def get_by_id(
        self,
        prediction_id: int
    ) -> Optional[Prediction]:

        return (
            self.db.query(Prediction)
            .filter(
                Prediction.id == prediction_id
            )
            .first()
        )

    # ======================================================
    # Get All
    # ======================================================

    def get_all(self) -> List[Prediction]:

        return (
            self.db.query(Prediction)
            .order_by(
                Prediction.id.desc()
            )
            .all()
        )

    # ======================================================
    # Get User Predictions
    # ======================================================

    def get_by_user(
        self,
        user_id: int
    ) -> List[Prediction]:

        return (
            self.db.query(Prediction)
            .filter(
                Prediction.user_id == user_id
            )
            .order_by(
                Prediction.id.desc()
            )
            .all()
        )

    # ======================================================
    # Get By Prediction Type
    # ======================================================

    def get_by_type(
        self,
        prediction_type: str
    ) -> List[Prediction]:

        return (
            self.db.query(Prediction)
            .filter(
                Prediction.prediction_type == prediction_type
            )
            .order_by(
                Prediction.id.desc()
            )
            .all()
        )

   # ======================================================
# Update
# ======================================================

def update(
    self,
    prediction: Prediction
) -> Prediction:
    """
    Update prediction.

    Supports both attached and detached
    SQLAlchemy objects using merge().
    """

    prediction = self.db.merge(
        prediction
    )

    self.db.commit()

    self.db.refresh(
        prediction
    )

    return prediction
    # ======================================================
    # Delete
    # ======================================================

    def delete(
        self,
        prediction: Prediction
    ) -> None:

        self.db.delete(prediction)
        self.db.commit()

    # ======================================================
    # Delete By ID
    # ======================================================

    def delete_by_id(
        self,
        prediction_id: int
    ) -> bool:

        prediction = self.get_by_id(
            prediction_id
        )

        if prediction is None:
            return False

        self.delete(prediction)

        return True

    # ======================================================
    # Count All
    # ======================================================

    def count(self) -> int:

        return (
            self.db.query(Prediction)
            .count()
        )

    # ======================================================
    # Count User Predictions
    # ======================================================

    def count_user_predictions(
        self,
        user_id: int
    ) -> int:

        return (
            self.db.query(Prediction)
            .filter(
                Prediction.user_id == user_id
            )
            .count()
        )

    # ======================================================
    # Exists
    # ======================================================

    def exists(
        self,
        prediction_id: int
    ) -> bool:

        return (
            self.get_by_id(prediction_id)
            is not None
        )