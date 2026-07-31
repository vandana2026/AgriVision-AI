"""
==========================================================
AI Smart Agriculture System
Notification Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from notification_model import Notification





class NotificationRepository:
    """
    Database operations for notifications.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Notification
    # ======================================================


    def create(

        self,

        notification_data:dict

    ):



        notification = Notification(

            **notification_data

        )



        self.db.add(

            notification

        )


        self.db.commit()



        self.db.refresh(

            notification

        )


        return notification





    # ======================================================
    # Get User Notifications
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[Notification]:



        return (


            self.db

            .query(

                Notification

            )


            .filter(

                Notification.user_id == user_id

            )


            .order_by(

                Notification.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Notification By ID
    # ======================================================


    def get_by_id(

        self,

        notification_id:int

    ):



        return (


            self.db

            .query(

                Notification

            )


            .filter(

                Notification.id == notification_id

            )


            .first()


        )





    # ======================================================
    # Mark As Read
    # ======================================================


    def mark_as_read(

        self,

        notification_id:int

    ):



        notification = self.get_by_id(

            notification_id

        )



        if notification:


            notification.is_read = True


            self.db.commit()


            self.db.refresh(

                notification

            )



        return notification





    # ======================================================
    # Delete Notification
    # ======================================================


    def delete(

        self,

        notification_id:int

    ):



        notification = self.get_by_id(

            notification_id

        )



        if notification:


            self.db.delete(

                notification

            )


            self.db.commit()



        return notification