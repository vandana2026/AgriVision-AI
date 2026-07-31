"""
==========================================================
AI Smart Agriculture System
Fruit Repository
==========================================================
"""

from typing import List

from sqlalchemy.orm import Session

from fruit_history import FruitHistory



class FruitRepository:
    """
    Database operations for fruit disease history.
    """


    def __init__(
        self,
        db: Session
    ):

        self.db = db



    # ======================================================
    # Create Fruit History
    # ======================================================

    def create_history(
        self,
        history: FruitHistory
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
    # Get User Fruit History
    # ======================================================

    def get_user_history(
        self,
        user_id:int
    ) -> List[FruitHistory]:


        return (

            self.db
            .query(
                FruitHistory
            )

            .filter(
                FruitHistory.user_id == user_id
            )

            .order_by(
                FruitHistory.created_at.desc()
            )

            .all()

        )



    # ======================================================
    # Get Single Prediction
    # ======================================================

    def get_by_id(
        self,
        history_id:int
    ):


        return (

            self.db
            .query(
                FruitHistory
            )

            .filter(
                FruitHistory.id == history_id
            )

            .first()

        )



    # ======================================================
    # Delete Prediction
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