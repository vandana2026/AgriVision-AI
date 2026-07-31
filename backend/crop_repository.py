"""
==========================================================
AI Smart Agriculture System
Crop Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from crop_model import Crop





class CropRepository:
    """
    Database operations for crop management.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Crop
    # ======================================================


    def create(

        self,

        crop_data:dict

    ):


        crop = Crop(

            **crop_data

        )


        self.db.add(

            crop

        )


        self.db.commit()


        self.db.refresh(

            crop

        )


        return crop





    # ======================================================
    # Get User Crops
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[Crop]:



        return (


            self.db

            .query(

                Crop

            )


            .filter(

                Crop.user_id == user_id

            )


            .order_by(

                Crop.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Crop By ID
    # ======================================================


    def get_by_id(

        self,

        crop_id:int

    ):



        return (


            self.db

            .query(

                Crop

            )


            .filter(

                Crop.id == crop_id

            )


            .first()


        )





    # ======================================================
    # Delete Crop
    # ======================================================


    def delete(

        self,

        crop_id:int

    ):



        crop = self.get_by_id(

            crop_id

        )



        if crop:


            self.db.delete(

                crop

            )


            self.db.commit()



        return crop