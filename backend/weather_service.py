"""
==========================================================
AI Smart Agriculture System
Weather Service
==========================================================
"""


from typing import Dict, Any


from sqlalchemy.orm import Session


from weather_repository import WeatherRepository


from weather_schema import WeatherRequest


from weather_utils import WeatherClient





class WeatherService:
    """
    Business logic for weather data.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = WeatherRepository(

            db

        )


        self.weather_client = WeatherClient()





    # ======================================================
    # Get Weather Data
    # ======================================================


    def get_weather(

        self,

        user_id:int,

        request:WeatherRequest

    ) -> Dict[str, Any]:



        weather_data = self.weather_client.fetch_weather(

            request.city

        )



        data = {


            "user_id":

            user_id,


            "city":

            request.city,


            "temperature":

            weather_data["temperature"],


            "humidity":

            weather_data["humidity"],


            "rain_probability":

            weather_data["rain_probability"],


            "condition":

            weather_data["condition"]


        }



        saved = self.repository.create(

            data

        )



        return {


            "city":

            saved.city,


            "temperature":

            saved.temperature,


            "humidity":

            saved.humidity,


            "rain_probability":

            saved.rain_probability,


            "condition":

            saved.condition


        }





    # ======================================================
    # Weather History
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