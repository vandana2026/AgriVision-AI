"""
==========================================================
AI Smart Agriculture System
Dashboard API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from dashboard_service import DashboardService





router = APIRouter(

    prefix="/dashboard",

    tags=["Dashboard"]

)





# ======================================================
# User Dashboard Overview
# ======================================================


@router.get("/")

def dashboard_overview(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = DashboardService(

        db

    )


    data = service.get_dashboard(

        user.id

    )



    return {


        "success": True,


        "message":

        "Dashboard data fetched successfully",


        "data":

        data


    }





# ======================================================
# Prediction Statistics
# ======================================================


@router.get("/analytics")

def dashboard_analytics(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = DashboardService(

        db

    )


    data = service.get_analytics(

        user.id

    )



    return {


        "success": True,


        "data":

        data


    }