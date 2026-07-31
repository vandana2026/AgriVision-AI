"""
==========================================================
AI Smart Agriculture System
Disease Detection API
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

from disease_service import DiseaseService


router = APIRouter(
    prefix="/disease",
    tags=["Disease Detection"]
)


@router.post("/predict")
async def predict_disease(
    image: UploadFile = File(...),
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):

    service = DiseaseService(db)

    result = await service.predict(
        user_id=user.id,
        image=image
    )

    return {
        "success": True,
        "message": "Disease prediction completed",
        "data": result
    }


@router.get("/history")
def disease_history(
    db: Session = Depends(get_db),
    user = Depends(get_current_user)
):

    service = DiseaseService(db)

    history = service.get_history(
        user_id=user.id
    )

    return {
        "success": True,
        "data": history
    }