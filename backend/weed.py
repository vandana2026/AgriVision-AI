"""
==========================================================
AI Smart Agriculture System
Weed Detection API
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


from weed_service import WeedService





router = APIRouter(

    prefix="/weed",

    tags=["Weed Detection"]

)





# ======================================================
# Weed Detection Prediction
# ======================================================


@router.post("/predict")
async def predict_weed(

    image: UploadFile = File(...),

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = WeedService(

        db

    )



    result = await service.predict(

        user_id=user.id,

        image=image

    )



    return {


        "success": True,


        "message":

        "Weed detection completed",


        "data": result


    }






# ======================================================
# Weed Detection History
# ======================================================


@router.get("/history")
def weed_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = WeedService(

        db

    )



    history = service.get_history(

        user_id=user.id

    )



    return {


        "success": True,


        "data": history


    }