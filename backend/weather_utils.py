"""
==========================================================
AI Smart Agriculture System
Weather Utility Client
==========================================================
"""


import requests


from config import settings





class WeatherClient:
    """
    External weather API client.
    """



    def __init__(self):


        self.api_key = (

            settings.WEATHER_API_KEY

        )


        self.base_url = (

            settings.WEATHER_API_URL

        )





    # ======================================================
    # Fetch Weather Data
    # ======================================================


    def fetch_weather(

        self,

        city:str

    ):



        """
        Fetch current weather.

        Currently returns demo response.
        Replace with real API call:

        OpenWeatherMap
        WeatherAPI
        Tomorrow.io

        """



        try:


            # Future API integration

            # response = requests.get(
            #
            #     self.base_url,
            #
            #     params={
            #
            #       "q":city,
            #
            #       "appid":self.api_key
            #
            #     }
            #
            # )



            # Demo data


            return {


                "temperature":

                32.5,


                "humidity":

                60,


                "rain_probability":

                20,


                "condition":

                "Sunny"


            }



        except Exception as e:


            return {


                "temperature":

                0,


                "humidity":

                0,


                "rain_probability":

                0,


                "condition":

                "Unknown"


            }