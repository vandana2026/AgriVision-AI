"""
==========================================================
AI Smart Agriculture System
Market Price Utility Client
==========================================================
"""


import requests


from config import settings





class MarketClient:
    """
    External market price API client.

    Future integration:
    - Agmarknet API
    - Government Mandi API
    - Custom ML price prediction model
    """



    def __init__(self):


        self.api_key = (

            settings.MARKET_API_KEY

        )


        self.base_url = (

            settings.MARKET_API_URL

        )





    # ======================================================
    # Fetch Crop Price
    # ======================================================


    def fetch_price(

        self,

        crop_name:str,

        location:str

    ):



        """
        Currently demo response.

        Replace later with real mandi API.
        """



        try:


            # Future API call:

            # response = requests.get(
            #
            #     self.base_url,
            #
            #     params={
            #
            #        "crop":crop_name,
            #        "location":location
            #
            #     }
            #
            # )



            return {


                "market_name":

                f"{location} Mandi",


                "price":

                2500,


                "unit":

                "quintal"


            }



        except Exception:



            return {


                "market_name":

                "Unknown",


                "price":

                0,


                "unit":

                "quintal"


            }