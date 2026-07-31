"""
==========================================================
AI Smart Agriculture System
Dashboard Service
==========================================================
"""


from typing import Dict, Any


from sqlalchemy.orm import Session


from prediction import Prediction


from history_model import PredictionHistory


from weather_model import Weather


from market_model import Market





class DashboardService:
    """
    Business logic for dashboard analytics.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Complete Dashboard
    # ======================================================


    def get_dashboard(

        self,

        user_id:int

    ) -> Dict[str, Any]:



        return {


            "total_predictions":

            self.get_prediction_count(

                user_id

            ),


            "recent_predictions":

            self.get_recent_predictions(

                user_id

            ),


            "weather":

            self.get_latest_weather(

                user_id

            ),


            "market":

            self.get_latest_market(

                user_id

            )

        }





    # ======================================================
    # Analytics
    # ======================================================


    def get_analytics(

        self,

        user_id:int

    ):



        disease_count = (

            self.db

            .query(

                PredictionHistory

            )

            .filter(

                PredictionHistory.user_id == user_id

            )

            .filter(

                PredictionHistory.prediction_type == "disease"

            )

            .count()

        )



        weed_count = (

            self.db

            .query(

                PredictionHistory

            )

            .filter(

                PredictionHistory.user_id == user_id

            )

            .filter(

                PredictionHistory.prediction_type == "weed"

            )

            .count()

        )



        return {


            "disease_predictions":

            disease_count,


            "weed_predictions":

            weed_count


        }





    # ======================================================
    # Prediction Count
    # ======================================================


    def get_prediction_count(

        self,

        user_id:int

    ):



        return (

            self.db

            .query(

                PredictionHistory

            )

            .filter(

                PredictionHistory.user_id == user_id

            )

            .count()

        )





    # ======================================================
    # Recent Predictions
    # ======================================================


    def get_recent_predictions(

        self,

        user_id:int

    ):



        return (

            self.db

            .query(

                PredictionHistory

            )

            .filter(

                PredictionHistory.user_id == user_id

            )

            .order_by(

                PredictionHistory.created_at.desc()

            )

            .limit(5)

            .all()

        )





    # ======================================================
    # Latest Weather
    # ======================================================


    def get_latest_weather(

        self,

        user_id:int

    ):



        return (

            self.db

            .query(

                Weather

            )

            .filter(

                Weather.user_id == user_id

            )

            .order_by(

                Weather.created_at.desc()

            )

            .first()

        )





    # ======================================================
    # Latest Market
    # ======================================================


    def get_latest_market(

        self,

        user_id:int

    ):



        return (

            self.db

            .query(

                Market

            )

            .filter(

                Market.user_id == user_id

            )

            .order_by(

                Market.created_at.desc()

            )

            .first()

        )