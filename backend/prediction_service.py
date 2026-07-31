"""
==========================================================
AI Smart Agriculture System
Prediction Service
==========================================================
"""

from typing import List, Optional

from sqlalchemy.orm import Session

from prediction import Prediction
from prediction_repository import PredictionRepository


class PredictionService:
    """
    Business logic for prediction operations.
    """

    def __init__(
        self,
        db: Session
    ):
        self.repository = PredictionRepository(db)

    # ======================================================
    # Create Prediction
    # ======================================================

    def create_prediction(
        self,
        prediction: Prediction
    ) -> Prediction:

        return self.repository.create(
            prediction
        )

    # ======================================================
    # Save Prediction
    # ======================================================

    def save_prediction(
        self,
        prediction: Prediction
    ) -> Prediction:

        return self.repository.save(
            prediction
        )

    # ======================================================
    # Get Prediction
    # ======================================================

    def get_prediction(
        self,
        prediction_id: int
    ) -> Optional[Prediction]:

        return self.repository.get_by_id(
            prediction_id
        )

    # ======================================================
    # Get All Predictions
    # ======================================================

    def get_all_predictions(
        self
    ) -> List[Prediction]:

        return self.repository.get_all()

    # ======================================================
    # Get User Predictions
    # ======================================================

    def get_user_predictions(
        self,
        user_id: int
    ) -> List[Prediction]:

        return self.repository.get_by_user(
            user_id
        )

    # ======================================================
    # Get Prediction Type
    # ======================================================

    def get_predictions_by_type(
        self,
        prediction_type: str
    ) -> List[Prediction]:

        return self.repository.get_by_type(
            prediction_type
        )

    # ======================================================
    # Update Prediction
    # ======================================================

    def update_prediction(
        self,
        prediction: Prediction
    ) -> Prediction:

        return self.repository.update(
            prediction
        )

    # ======================================================
    # Delete Prediction
    # ======================================================

    def delete_prediction(
        self,
        prediction_id: int
    ) -> bool:

        return self.repository.delete_by_id(
            prediction_id
        )

    # ======================================================
    # Count Predictions
    # ======================================================

    def count_predictions(
        self
    ) -> int:

        return self.repository.count()

    # ======================================================
    # Count User Predictions
    # ======================================================

    def count_user_predictions(
        self,
        user_id: int
    ) -> int:

        return self.repository.count_user_predictions(
            user_id
        )

    # ======================================================
    # Prediction Exists
    # ======================================================

    def prediction_exists(
        self,
        prediction_id: int
    ) -> bool:

        return self.repository.exists(
            prediction_id
        )