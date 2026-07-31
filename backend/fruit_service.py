"""
==========================================================
AI Smart Agriculture System
Fruit Disease Detection Service
==========================================================
"""

from typing import Dict, Any

from sqlalchemy.orm import Session

from fastapi import UploadFile

from fruit_repository import FruitRepository
from fruit_history import FruitHistory

from image_utils import (
    save_upload_image,
    validate_image
)

from config import settings



class FruitService:
    """
    Service layer for fruit disease detection.
    """


    def __init__(
        self,
        db: Session
    ):

        self.db = db

        self.repository = FruitRepository(
            db
        )


        self.model_path = (
            settings.FRUIT_MODEL_PATH
        )



    # ======================================================
    # Predict Fruit Disease
    # ======================================================

    async def predict(
        self,
        user_id: int,
        image: UploadFile
    ) -> Dict[str, Any]:


        # -----------------------------
        # Image Validation
        # -----------------------------

        validate_image(
            image
        )



        # -----------------------------
        # Save Image
        # -----------------------------

        image_path = await save_upload_image(

            image=image,

            folder="uploads/fruit"

        )



        # -----------------------------
        # Run AI Model
        # -----------------------------

        prediction = self.run_model(

            image_path

        )



        fruit_name = prediction["fruit"]

        disease_name = prediction["disease"]

        confidence = prediction["confidence"]



        # -----------------------------
        # Save History
        # -----------------------------

        history = FruitHistory(

            user_id=user_id,

            image_path=image_path,

            fruit_name=fruit_name,

            disease_name=disease_name,

            confidence=confidence

        )


        self.repository.create_history(

            history

        )



        return {

            "fruit": fruit_name,

            "disease": disease_name,

            "confidence": confidence,

            "image": image_path

        }



    # ======================================================
    # Get History
    # ======================================================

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



    # ======================================================
    # AI Model Prediction
    # ======================================================

    def run_model(
        self,
        image_path:str
    ):


        """
        Placeholder.

        Later connect:
        - MobileNetV2 Fruit Disease Model
        - ResNet Online Model
        - CNN Models
        """


        return {

            "fruit":
            "Apple",


            "disease":
            "Healthy",


            "confidence":
            0.96

        }