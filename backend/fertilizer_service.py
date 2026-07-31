"""
==========================================================
AI Smart Agriculture System
Fertilizer Recommendation Service
==========================================================
"""


from typing import Dict, Any


from sqlalchemy.orm import Session


from fertilizer_repository import FertilizerRepository


from fertilizer_schema import FertilizerRequest





class FertilizerService:
    """
    Business logic for fertilizer recommendation.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = FertilizerRepository(

            db

        )





    # ======================================================
    # Fertilizer Recommendation
    # ======================================================


    def recommend(

        self,

        user_id:int,

        request:FertilizerRequest

    ) -> Dict[str, Any]:



        recommendation = self.analyze_soil(

            request

        )



        data = {


            "user_id":

            user_id,


            "crop_name":

            request.crop_name,


            "soil_type":

            request.soil_type,


            "nitrogen":

            request.nitrogen,


            "phosphorus":

            request.phosphorus,


            "potassium":

            request.potassium,


            "fertilizer":

            recommendation["fertilizer"],


            "reason":

            recommendation["reason"]


        }



        saved = self.repository.create(

            data

        )



        return {


            "fertilizer":

            saved.fertilizer,


            "reason":

            saved.reason,


            "crop_name":

            saved.crop_name


        }





    # ======================================================
    # Fertilizer Recommendation Logic
    # ======================================================


    def analyze_soil(

        self,

        request:FertilizerRequest

    ):



        """
        Rule based engine.

        Future:
        Replace with ML model:
        - Random Forest
        - XGBoost
        - Neural Network

        """



        if request.nitrogen < 40:


            return {


                "fertilizer":

                "Urea",


                "reason":

                "Nitrogen level is low"


            }



        elif request.phosphorus < 30:


            return {


                "fertilizer":

                "DAP",


                "reason":

                "Phosphorus level is low"


            }



        elif request.potassium < 30:


            return {


                "fertilizer":

                "MOP",


                "reason":

                "Potassium level is low"


            }



        else:


            return {


                "fertilizer":

                "NPK 10:10:10",


                "reason":

                "Balanced soil nutrients"


            }