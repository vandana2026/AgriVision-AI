"""
==========================================================
AI Smart Agriculture System
Weed Detection Service
==========================================================
"""


from typing import Dict, Any, List


from sqlalchemy.orm import Session


from fastapi import UploadFile


from weed_repository import WeedRepository

from weed_history import WeedHistory


from image_utils import (

    save_upload_image,

    validate_image

)


from config import settings





class WeedService:
    """
    Service layer for weed detection.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = WeedRepository(

            db

        )


        self.model_path = (

            settings.WEED_MODEL_PATH

        )





    # ======================================================
    # Weed Detection
    # ======================================================


    async def predict(

        self,

        user_id:int,

        image:UploadFile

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

            folder="uploads/weed"

        )





        # -----------------------------
        # YOLO Prediction
        # -----------------------------


        prediction = self.run_model(

            image_path

        )



        weed_name = prediction["weed"]


        confidence = prediction["confidence"]


        boxes = prediction["boxes"]





        # -----------------------------
        # Save History
        # -----------------------------


        history = WeedHistory(


            user_id=user_id,


            image_path=image_path,


            weed_name=weed_name,


            confidence=confidence,


            bounding_boxes=str(boxes)


        )



        self.repository.create_history(

            history

        )





        return {


            "weed":

            weed_name,


            "confidence":

            confidence,


            "bounding_boxes":

            boxes,


            "image":

            image_path


        }





    # ======================================================
    # History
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
    # YOLO Model Prediction
    # ======================================================


    def run_model(

        self,

        image_path:str

    ):



        """
        Placeholder for YOLOv8 model.

        Later connect:

        - Ultralytics YOLOv8
        - Object Detection
        - Bounding Box Extraction

        """


        return {


            "weed":

            "Parthenium",


            "confidence":

            0.91,


            "boxes":

            [

                {

                    "x1":120,

                    "y1":80,

                    "x2":260,

                    "y2":240

                }

            ]

        }