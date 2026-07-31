"""
==========================================================
AI Smart Agriculture System
Irrigation Management Service
==========================================================
"""


from typing import Dict, Any


from sqlalchemy.orm import Session


from irrigation_repository import IrrigationRepository


from irrigation_schema import IrrigationRequest





class IrrigationService:
    """
    Business logic for irrigation recommendation.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = IrrigationRepository(

            db

        )





    # ======================================================
    # Irrigation Recommendation
    # ======================================================


    def recommend(

        self,

        user_id:int,

        request:IrrigationRequest

    ) -> Dict[str, Any]:



        result = self.calculate_irrigation(

            request

        )



        data = {


            "user_id":

            user_id,


            "crop_name":

            request.crop_name,


            "soil_type":

            request.soil_type,


            "temperature":

            request.temperature,


            "humidity":

            request.humidity,


            "soil_moisture":

            request.soil_moisture,


            "water_required":

            result["water_required"],


            "irrigation_time":

            result["irrigation_time"],


            "reason":

            result["reason"]


        }



        saved = self.repository.create(

            data

        )



        return {


            "crop_name":

            saved.crop_name,


            "water_required":

            saved.water_required,


            "irrigation_time":

            saved.irrigation_time,


            "reason":

            saved.reason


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

            .get_by_user(

                user_id

            )

        )





    # ======================================================
    # Irrigation Logic
    # ======================================================


    def calculate_irrigation(

        self,

        request:IrrigationRequest

    ):



        """
        Rule based irrigation engine.

        Future:

        - Weather API integration
        - Soil sensor data
        - ML prediction model
        """



        if request.soil_moisture < 30:


            return {


                "water_required":

                "High",


                "irrigation_time":

                "Early Morning",


                "reason":

                "Low soil moisture detected"


            }



        elif request.soil_moisture < 60:


            return {


                "water_required":

                "Medium",


                "irrigation_time":

                "Morning",


                "reason":

                "Moderate soil moisture level"


            }



        else:


            return {


                "water_required":

                "Low",


                "irrigation_time":

                "No immediate irrigation",


                "reason":

                "Sufficient soil moisture"


            }