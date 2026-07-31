"""
==========================================================
AI Smart Agriculture System
Fertilizer Recommendation API
==========================================================
"""


from fastapi import (

    APIRouter,
    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from fertilizer_service import FertilizerService


from fertilizer_schema import (

    FertilizerRequest,

    FertilizerResponse

)





router = APIRouter(

    prefix="/fertilizer",

    tags=["Fertilizer Recommendation"]

)





# ======================================================
# Fertilizer Recommendation
# ======================================================


@router.post(

    "/recommend",

    response_model=FertilizerResponse

)

def recommend_fertilizer(

    request: FertilizerRequest,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = FertilizerService(

        db

    )


    result = service.recommend(

        user_id=user.id,

        request=request

    )


    return result