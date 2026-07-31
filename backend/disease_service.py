"""
==========================================================
AI Smart Agriculture System
Disease Detection Service
==========================================================
"""

import os
from typing import Dict, Any

from sqlalchemy.orm import Session

from fastapi import UploadFile, HTTPException

from disease_repository import DiseaseRepository
from disease_history import DiseaseHistory

from image_utils import (
    save_upload_image,
    validate_image
)

from config import settings



class DiseaseService:
    """
    Service layer for disease detection.
    """


    def __init__(
        self,
        db: Session
    ):

        self.db = db

        self.repository = DiseaseRepository(
            db
        )

        self.model_path = (
            settings.DISEASE_MODEL_PATH
        )


    async def predict(
        self,
        user_id: int,
        image: UploadFile
    ) -> Dict[str, Any]:
        """
        Disease prediction pipeline.
        """


        # -----------------------------
        # Validate Image
        # -----------------------------

        validate_image(
            image
        )


        # -----------------------------
        # Save Uploaded Image
        # -----------------------------

        image_path = await save_upload_image(
            image=image,
            folder="uploads/disease"
        )


        # -----------------------------
        # AI Model Prediction
        # -----------------------------

        prediction = (
            self.run_model(
                image_path
            )
        )


        disease_name = (
            prediction["disease"]
        )

        confidence = (
            prediction["confidence"]
        )


        # -----------------------------
        # Save History
        # -----------------------------

        history = DiseaseHistory(

            user_id=user_id,

            image_path=image_path,

            disease_name=disease_name,

            confidence=confidence

        )


        self.repository.create_history(
            history
        )


        return {

            "disease": disease_name,

            "confidence": confidence,

            "image": image_path

        }



    def get_history(
        self,
        user_id:int
    ):

        return (
            self.repository
            .get_user_history(
                user_id
            )
        )



    def run_model(
        self,
        image_path:str
    ):

        """
        Placeholder for CNN/YOLO/Keras model.
        Later connect trained disease model.
        """


        # TODO:
        # Load TensorFlow/Keras model
        # Preprocess image
        # Predict class


        return {

            "disease":
            "Healthy",

            "confidence":
            0.95

        }