"""
==========================================================
AI Smart Agriculture System
Weed Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from weed_history import WeedHistory





class WeedRepository:
    """
    Database operations for weed detection history.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Weed History
    # ======================================================


    def create_history(

        self,

        history: WeedHistory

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
    # Get User Weed History
    # ======================================================


    def get_user_history(

        self,

        user_id:int

    ) -> List[WeedHistory]:



        return (


            self.db

            .query(

                WeedHistory

            )


            .filter(

                WeedHistory.user_id == user_id

            )


            .order_by(

                WeedHistory.created_at.desc()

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

                WeedHistory

            )


            .filter(

                WeedHistory.id == history_id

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