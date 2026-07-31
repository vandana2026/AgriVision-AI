"""
==========================================================
AI Smart Agriculture System
Irrigation Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from irrigation_model import Irrigation





class IrrigationRepository:
    """
    Database operations for irrigation records.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Irrigation Record
    # ======================================================


    def create(

        self,

        irrigation_data:dict

    ):


        irrigation = Irrigation(

            **irrigation_data

        )


        self.db.add(

            irrigation

        )


        self.db.commit()


        self.db.refresh(

            irrigation

        )


        return irrigation





    # ======================================================
    # Get User Irrigation History
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[Irrigation]:



        return (


            self.db

            .query(

                Irrigation

            )


            .filter(

                Irrigation.user_id == user_id

            )


            .order_by(

                Irrigation.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Single Record
    # ======================================================


    def get_by_id(

        self,

        irrigation_id:int

    ):



        return (


            self.db

            .query(

                Irrigation

            )


            .filter(

                Irrigation.id == irrigation_id

            )


            .first()


        )





    # ======================================================
    # Delete Record
    # ======================================================


    def delete(

        self,

        irrigation_id:int

    ):



        record = self.get_by_id(

            irrigation_id

        )



        if record:


            self.db.delete(

                record

            )


            self.db.commit()



        return record