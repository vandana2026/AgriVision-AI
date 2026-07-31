"""
==========================================================
AI Smart Agriculture System
Fruit Disease Detection API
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

from fruit_service import FruitService



router = APIRouter(

    prefix="/fruit",

    tags=["Fruit Disease Detection"]

)



# ======================================================
# Fruit Disease Prediction
# ======================================================


@router.post("/predict")
async def predict_fruit_disease(

    image: UploadFile = File(...),

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = FruitService(
        db
    )


    result = await service.predict(

        user_id=user.id,

        image=image

    )


    return {

        "success": True,

        "message":
        "Fruit disease prediction completed",

        "data": result

    }





# ======================================================
# Fruit Prediction History
# ======================================================


@router.get("/history")
def fruit_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = FruitService(
        db
    )


    history = service.get_history(

        user_id=user.id

    )


    return {

        "success": True,

        "data": history

    }