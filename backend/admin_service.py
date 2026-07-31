"""
==========================================================
AI Smart Agriculture System
Admin Service
==========================================================
"""


from typing import Dict, Any, List


from sqlalchemy.orm import Session


from admin_repository import AdminRepository





class AdminService:
    """
    Business logic for admin panel.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = AdminRepository(

            db

        )





    # ======================================================
    # Get System Statistics
    # ======================================================


    def get_statistics(

        self

    ) -> Dict[str, Any]:



        return {


            "total_users":

            self.repository.count_users(),


            "total_predictions":

            self.repository.count_predictions(),


            "total_reports":

            self.repository.count_reports(),


            "system_status":

            "Running"


        }





    # ======================================================
    # Get All Users
    # ======================================================


    def get_users(

        self

    ) -> List:



        return (

            self.repository

            .get_all_users()

        )





    # ======================================================
    # Delete User
    # ======================================================


    def delete_user(

        self,

        user_id:int

    ):



        return (

            self.repository

            .delete_user(

                user_id

            )

        )