"""
==========================================================
AI Smart Agriculture System
Irrigation Management API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from irrigation_service import IrrigationService


from irrigation_schema import (

    IrrigationRequest,

    IrrigationResponse

)





router = APIRouter(

    prefix="/irrigation",

    tags=["Irrigation Management"]

)





# ======================================================
# Irrigation Recommendation
# ======================================================


@router.post(

    "/recommend",

    response_model=IrrigationResponse

)

def recommend_irrigation(

    request: IrrigationRequest,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = IrrigationService(

        db

    )


    result = service.recommend(

        user_id=user.id,

        request=request

    )


    return result





# ======================================================
# Irrigation History
# ======================================================


@router.get(

    "/history"

)

def irrigation_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = IrrigationService(

        db

    )


    history = service.get_history(

        user.id

    )


    return {


        "success": True,


        "data": history


    }