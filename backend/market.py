"""
==========================================================
AI Smart Agriculture System
Market Price API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from market_service import MarketService


from market_schema import MarketRequest





router = APIRouter(

    prefix="/market",

    tags=["Market Price"]

)





# ======================================================
# Get Market Price
# ======================================================


@router.post("/price")
def get_market_price(

    request: MarketRequest,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = MarketService(

        db

    )


    result = service.get_price(

        user_id=user.id,

        request=request

    )


    return {


        "success": True,


        "message":

        "Market price fetched successfully",


        "data": result


    }





# ======================================================
# Market Price History
# ======================================================


@router.get("/history")
def market_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = MarketService(

        db

    )


    history = service.get_history(

        user.id

    )


    return {


        "success": True,


        "data": history


    }