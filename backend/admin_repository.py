"""
==========================================================
AI Smart Agriculture System
Admin Repository
==========================================================
"""


from sqlalchemy.orm import Session


from user import User


from prediction import Prediction


from report_model import Report





class AdminRepository:
    """
    Database operations for admin panel.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Count Total Users
    # ======================================================


    def count_users(

        self

    ):



        return (

            self.db

            .query(

                User

            )

            .count()

        )





    # ======================================================
    # Count Total Predictions
    # ======================================================


    def count_predictions(

        self

    ):



        return (

            self.db

            .query(

                Prediction

            )

            .count()

        )





    # ======================================================
    # Count Total Reports
    # ======================================================


    def count_reports(

        self

    ):



        return (

            self.db

            .query(

                Report

            )

            .count()

        )





    # ======================================================
    # Get All Users
    # ======================================================


    def get_all_users(

        self

    ):



        return (

            self.db

            .query(

                User

            )

            .all()

        )





    # ======================================================
    # Delete User
    # ======================================================


    def delete_user(

        self,

        user_id:int

    ):



        user = (

            self.db

            .query(

                User

            )

            .filter(

                User.id == user_id

            )

            .first()

        )



        if user:


            self.db.delete(

                user

            )


            self.db.commit()



        return user