"""
==========================================================
AI Smart Agriculture System
Notification Service
==========================================================
"""


from typing import List, Dict, Any


from sqlalchemy.orm import Session


from notification_repository import NotificationRepository


from notification_schema import NotificationCreate





class NotificationService:
    """
    Business logic for notifications.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = NotificationRepository(

            db

        )





    # ======================================================
    # Create Notification
    # ======================================================


    def create(

        self,

        user_id:int,

        request:NotificationCreate

    ) -> Dict[str, Any]:



        data = {


            "user_id":

            user_id,


            "title":

            request.title,


            "message":

            request.message,


            "notification_type":

            request.notification_type,


            "is_read":

            False


        }



        notification = self.repository.create(

            data

        )



        return notification





    # ======================================================
    # Get User Notifications
    # ======================================================


    def get_user_notifications(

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
    # Mark Notification Read
    # ======================================================


    def mark_read(

        self,

        notification_id:int

    ):



        return (

            self.repository

            .mark_as_read(

                notification_id

            )

        )