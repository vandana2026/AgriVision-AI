"""
==========================================================
AI Smart Agriculture System
Vegetable Disease Detection API
==========================================================
"""


from fastapi import (

    APIRouter,
    UploadFile,
    File,
    Depends

)

from sqlalchemy.orm import Session


from database import get_db

from dependencies import get_current_user

from vegetable_service import VegetableService




router = APIRouter(

    prefix="/vegetable",

    tags=["Vegetable Disease Detection"]

)




# ======================================================
# Vegetable Disease Prediction
# ======================================================


@router.post("/predict")
async def predict_vegetable_disease(

    image: UploadFile = File(...),

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = VegetableService(

        db

    )



    result = await service.predict(

        user_id=user.id,

        image=image

    )



    return {


        "success": True,


        "message":

        "Vegetable disease prediction completed",


        "data": result


    }





# ======================================================
# Vegetable Prediction History
# ======================================================


@router.get("/history")
def vegetable_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = VegetableService(

        db

    )



    history = service.get_history(

        user_id=user.id

    )



    return {


        "success": True,


        "data": history


    }