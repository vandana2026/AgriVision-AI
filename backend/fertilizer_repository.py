"""
==========================================================
AI Smart Agriculture System
Fertilizer Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from fertilizer_model import Fertilizer





class FertilizerRepository:
    """
    Database operations for fertilizer recommendations.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Recommendation
    # ======================================================


    def create(

        self,

        fertilizer_data:dict

    ):



        fertilizer = Fertilizer(

            **fertilizer_data

        )



        self.db.add(

            fertilizer

        )


        self.db.commit()



        self.db.refresh(

            fertilizer

        )



        return fertilizer





    # ======================================================
    # Get User Recommendations
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[Fertilizer]:



        return (


            self.db

            .query(

                Fertilizer

            )


            .filter(

                Fertilizer.user_id == user_id

            )


            .order_by(

                Fertilizer.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Single Recommendation
    # ======================================================


    def get_by_id(

        self,

        fertilizer_id:int

    ):



        return (


            self.db

            .query(

                Fertilizer

            )


            .filter(

                Fertilizer.id == fertilizer_id

            )


            .first()


        )





    # ======================================================
    # Delete Recommendation
    # ======================================================


    def delete(

        self,

        fertilizer_id:int

    ):



        record = self.get_by_id(

            fertilizer_id

        )



        if record:


            self.db.delete(

                record

            )


            self.db.commit()



        return record