"""
==========================================================
AI Smart Agriculture System
Disease Repository
==========================================================
"""

from typing import List

from sqlalchemy.orm import Session

from disease_history import DiseaseHistory



class DiseaseRepository:
    """
    Database operations for disease history.
    """


    def __init__(
        self,
        db: Session
    ):

        self.db = db



    # ======================================================
    # Create Disease History
    # ======================================================

    def create_history(
        self,
        history: DiseaseHistory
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
    # Get User Disease History
    # ======================================================

    def get_user_history(
        self,
        user_id:int
    ) -> List[DiseaseHistory]:


        return (

            self.db
            .query(
                DiseaseHistory
            )

            .filter(
                DiseaseHistory.user_id == user_id
            )

            .order_by(
                DiseaseHistory.created_at.desc()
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
                DiseaseHistory
            )

            .filter(
                DiseaseHistory.id == history_id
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