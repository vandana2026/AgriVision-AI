"""
==========================================================
AI Smart Agriculture System
Market Price Service
==========================================================
"""


from typing import Dict, Any


from sqlalchemy.orm import Session


from market_repository import MarketRepository


from market_schema import MarketRequest


from market_utils import MarketClient





class MarketService:
    """
    Business logic for market price management.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = MarketRepository(

            db

        )


        self.market_client = MarketClient()





    # ======================================================
    # Get Crop Market Price
    # ======================================================


    def get_price(

        self,

        user_id:int,

        request:MarketRequest

    ) -> Dict[str, Any]:



        market_data = self.market_client.fetch_price(

            crop_name=request.crop_name,

            location=request.location

        )



        data = {


            "user_id":

            user_id,


            "crop_name":

            request.crop_name,


            "location":

            request.location,


            "market_name":

            market_data["market_name"],


            "price":

            market_data["price"],


            "unit":

            market_data["unit"]


        }



        saved = self.repository.create(

            data

        )



        return {


            "crop_name":

            saved.crop_name,


            "market_name":

            saved.market_name,


            "price":

            saved.price,


            "unit":

            saved.unit


        }





    # ======================================================
    # Market History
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