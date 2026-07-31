"""
==========================================================
AI Smart Agriculture System
Admin Panel API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from role_checker import admin_required


from admin_service import AdminService





router = APIRouter(

    prefix="/admin",

    tags=["Admin Panel"]

)





# ======================================================
# Dashboard Statistics
# ======================================================


@router.get("/stats")

def get_admin_stats(

    db: Session = Depends(get_db),

    user = Depends(admin_required)

):


    service = AdminService(

        db

    )


    stats = service.get_statistics()



    return {


        "success": True,


        "message":

        "Admin statistics fetched successfully",


        "data":

        stats


    }





# ======================================================
# Get All Users
# ======================================================


@router.get("/users")

def get_all_users(

    db: Session = Depends(get_db),

    user = Depends(admin_required)

):


    service = AdminService(

        db

    )


    users = service.get_users()



    return {


        "success": True,


        "data":

        users


    }





# ======================================================
# Delete User
# ======================================================


@router.delete("/users/{user_id}")

def delete_user(

    user_id:int,

    db: Session = Depends(get_db),

    user = Depends(admin_required)

):


    service = AdminService(

        db

    )


    result = service.delete_user(

        user_id

    )



    return {


        "success": True,


        "message":

        "User deleted successfully",


        "data":

        result


    }