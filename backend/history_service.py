"""
==========================================================
AI Smart Agriculture System
Prediction History Service
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from history_repository import HistoryRepository





class HistoryService:
    """
    Business logic for prediction history.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = HistoryRepository(

            db

        )





    # ======================================================
    # Get All User History
    # ======================================================


    def get_all_history(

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
    # Get History By Type
    # ======================================================


    def get_by_type(

        self,

        user_id:int,

        prediction_type:str

    ) -> List:



        return (

            self.repository

            .get_by_type(

                user_id,

                prediction_type

            )

        )





    # ======================================================
    # Delete History
    # ======================================================


    def delete(

        self,

        history_id:int

    ):



        return (

            self.repository

            .delete(

                history_id

            )

        )