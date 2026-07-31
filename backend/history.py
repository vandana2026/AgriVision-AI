"""
==========================================================
AI Smart Agriculture System
Prediction History API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from history_service import HistoryService





router = APIRouter(

    prefix="/history",

    tags=["Prediction History"]

)





# ======================================================
# Get All Prediction History
# ======================================================


@router.get("/")

def get_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = HistoryService(

        db

    )



    history = service.get_all_history(

        user.id

    )



    return {


        "success": True,


        "message":

        "Prediction history fetched successfully",


        "data":

        history


    }





# ======================================================
# Get History By Prediction Type
# ======================================================


@router.get("/{prediction_type}")

def get_history_by_type(

    prediction_type:str,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = HistoryService(

        db

    )



    history = service.get_by_type(

        user.id,

        prediction_type

    )



    return {


        "success": True,


        "data":

        history


    }





# ======================================================
# Delete History Record
# ======================================================


@router.delete("/{history_id}")

def delete_history(

    history_id:int,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = HistoryService(

        db

    )



    result = service.delete(

        history_id

    )



    return {


        "success": True,


        "message":

        "History deleted successfully",


        "data":

        result


    }