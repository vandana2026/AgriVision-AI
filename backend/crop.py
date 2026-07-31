"""
==========================================================
AI Smart Agriculture System
Crop Management API
==========================================================
"""


from fastapi import (

    APIRouter,
    Depends

)


from sqlalchemy.orm import Session


from database import get_db

from dependencies import get_current_user


from crop_service import CropService


from crop_schema import (

    CropCreate,

    CropResponse

)





router = APIRouter(

    prefix="/crop",

    tags=["Crop Management"]

)





# ======================================================
# Add Crop Information
# ======================================================


@router.post(
    "/create",
    response_model=CropResponse
)
def create_crop(

    crop: CropCreate,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = CropService(

        db

    )


    result = service.create_crop(

        user_id=user.id,

        crop=crop

    )


    return result





# ======================================================
# Get User Crops
# ======================================================


@router.get(
    "/my-crops"
)
def get_my_crops(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = CropService(

        db

    )


    crops = service.get_user_crops(

        user.id

    )


    return {


        "success": True,

        "data": crops


    }





# ======================================================
# Delete Crop
# ======================================================


@router.delete(
    "/{crop_id}"
)
def delete_crop(

    crop_id:int,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = CropService(

        db

    )


    result = service.delete_crop(

        crop_id

    )


    return {


        "success": True,

        "message":

        "Crop deleted successfully",


        "data": result


    }