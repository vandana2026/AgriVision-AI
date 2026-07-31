"""
==========================================================
AI Smart Agriculture System
Crop Management Service
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from crop_repository import CropRepository


from crop_schema import CropCreate





class CropService:
    """
    Business logic for crop management.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = CropRepository(

            db

        )





    # ======================================================
    # Create Crop
    # ======================================================


    def create_crop(

        self,

        user_id:int,

        crop:CropCreate

    ):



        crop_data = {


            "user_id":

            user_id,


            "crop_name":

            crop.crop_name,


            "area":

            crop.area,


            "soil_type":

            crop.soil_type,


            "season":

            crop.season


        }



        return self.repository.create(

            crop_data

        )





    # ======================================================
    # Get User Crops
    # ======================================================


    def get_user_crops(

        self,

        user_id:int

    ) -> List:



        return (

            self.repository

            .get_by_user(

                user_id

            )

        )





    # ======================================================
    # Delete Crop
    # ======================================================


    def delete_crop(

        self,

        crop_id:int

    ):



        return (

            self.repository

            .delete(

                crop_id

            )

        )