"""
==========================================================
AI Smart Agriculture System
Vegetable Disease Detection Service
==========================================================
"""


from typing import Dict, Any


from sqlalchemy.orm import Session

from fastapi import UploadFile


from vegetable_repository import VegetableRepository

from vegetable_history import VegetableHistory


from image_utils import (

    save_upload_image,

    validate_image

)


from config import settings





class VegetableService:
    """
    Service layer for vegetable disease detection.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = VegetableRepository(

            db

        )


        self.model_path = (

            settings.VEGETABLE_MODEL_PATH

        )





    # ======================================================
    # Predict Vegetable Disease
    # ======================================================


    async def predict(

        self,

        user_id: int,

        image: UploadFile

    ) -> Dict[str, Any]:



        # -----------------------------
        # Validate Image
        # -----------------------------

        validate_image(

            image

        )



        # -----------------------------
        # Save Image
        # -----------------------------


        image_path = await save_upload_image(

            image=image,

            folder="uploads/vegetable"

        )



        # -----------------------------
        # Run AI Model
        # -----------------------------


        prediction = self.run_model(

            image_path

        )



        vegetable_name = prediction["vegetable"]


        disease_name = prediction["disease"]


        confidence = prediction["confidence"]





        # -----------------------------
        # Save History
        # -----------------------------


        history = VegetableHistory(


            user_id=user_id,


            image_path=image_path,


            vegetable_name=vegetable_name,


            disease_name=disease_name,


            confidence=confidence


        )



        self.repository.create_history(

            history

        )



        return {


            "vegetable":

            vegetable_name,


            "disease":

            disease_name,


            "confidence":

            confidence,


            "image":

            image_path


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
        Placeholder for trained vegetable disease model.

        Later connect:
        - CNN Model
        - MobileNetV2
        - ResNet
        - EfficientNet
        """


        return {


            "vegetable":

            "Tomato",


            "disease":

            "Healthy",


            "confidence":

            0.94


        }