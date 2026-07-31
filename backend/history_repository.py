"""
==========================================================
AI Smart Agriculture System
Prediction History Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from history_model import PredictionHistory





class HistoryRepository:
    """
    Database operations for prediction history.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create History Record
    # ======================================================


    def create(

        self,

        history_data:dict

    ):



        history = PredictionHistory(

            **history_data

        )



        self.db.add(

            history

        )


        self.db.commit()



        self.db.refresh(

            history

        )



        return history





    # ======================================================
    # Get User All History
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[PredictionHistory]:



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


            .all()


        )





    # ======================================================
    # Filter History By Type
    # ======================================================


    def get_by_type(

        self,

        user_id:int,

        prediction_type:str

    ) -> List[PredictionHistory]:



        return (


            self.db

            .query(

                PredictionHistory

            )


            .filter(

                PredictionHistory.user_id == user_id

            )


            .filter(

                PredictionHistory.prediction_type == prediction_type

            )


            .order_by(

                PredictionHistory.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Single Record
    # ======================================================


    def get_by_id(

        self,

        history_id:int

    ):



        return (


            self.db

            .query(

                PredictionHistory

            )


            .filter(

                PredictionHistory.id == history_id

            )


            .first()


        )





    # ======================================================
    # Delete History
    # ======================================================


    def delete(

        self,

        history_id:int

    ):



        record = self.get_by_id(

            history_id

        )



        if record:


            self.db.delete(

                record

            )


            self.db.commit()



        return record