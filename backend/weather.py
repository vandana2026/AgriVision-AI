"""
==========================================================
AI Smart Agriculture System
Weather Information API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from weather_service import WeatherService


from weather_schema import WeatherRequest





router = APIRouter(

    prefix="/weather",

    tags=["Weather Information"]

)





# ======================================================
# Get Current Weather
# ======================================================


@router.post("/current")
def get_current_weather(

    request: WeatherRequest,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = WeatherService(

        db

    )



    result = service.get_weather(

        user_id=user.id,

        request=request

    )



    return {


        "success": True,


        "message":

        "Weather data fetched successfully",


        "data": result


    }





# ======================================================
# Weather History
# ======================================================


@router.get("/history")
def weather_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = WeatherService(

        db

    )



    history = service.get_history(

        user.id

    )


    return {


        "success": True,


        "data": history


    }