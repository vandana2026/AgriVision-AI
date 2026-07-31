"""
==========================================================
AI Smart Agriculture System
Vegetable Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from vegetable_history import VegetableHistory





class VegetableRepository:
    """
    Database operations for vegetable disease history.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Vegetable History
    # ======================================================


    def create_history(

        self,

        history: VegetableHistory

    ):


        self.db.add(

            history

        )


        self.db.commit()


        self.db.refresh(

            history

        )


        return history





    # ======================================================
    # Get User History
    # ======================================================


    def get_user_history(

        self,

        user_id:int

    ) -> List[VegetableHistory]:



        return (


            self.db

            .query(

                VegetableHistory

            )


            .filter(

                VegetableHistory.user_id == user_id

            )


            .order_by(

                VegetableHistory.created_at.desc()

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

                VegetableHistory

            )


            .filter(

                VegetableHistory.id == history_id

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