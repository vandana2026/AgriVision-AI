"""
==========================================================
AI Smart Agriculture System
Notification API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from notification_service import NotificationService


from notification_schema import NotificationCreate





router = APIRouter(

    prefix="/notification",

    tags=["Notifications"]

)





# ======================================================
# Get User Notifications
# ======================================================


@router.get("/")

def get_notifications(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = NotificationService(

        db

    )


    notifications = service.get_user_notifications(

        user.id

    )



    return {


        "success": True,


        "data": notifications


    }





# ======================================================
# Create Notification
# ======================================================


@router.post("/create")

def create_notification(

    request: NotificationCreate,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = NotificationService(

        db

    )



    result = service.create(

        user_id=user.id,

        request=request

    )



    return {


        "success": True,


        "message":

        "Notification created successfully",


        "data":

        result


    }





# ======================================================
# Mark Notification Read
# ======================================================


@router.put("/{notification_id}/read")

def mark_as_read(

    notification_id:int,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = NotificationService(

        db

    )



    result = service.mark_read(

        notification_id

    )



    return {


        "success": True,


        "message":

        "Notification marked as read",


        "data":

        result


    }