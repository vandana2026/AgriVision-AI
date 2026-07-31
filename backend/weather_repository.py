"""
==========================================================
AI Smart Agriculture System
Weather Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from weather_model import Weather





class WeatherRepository:
    """
    Database operations for weather records.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Weather Record
    # ======================================================


    def create(

        self,

        weather_data:dict

    ):


        weather = Weather(

            **weather_data

        )



        self.db.add(

            weather

        )


        self.db.commit()



        self.db.refresh(

            weather

        )


        return weather





    # ======================================================
    # Get User Weather History
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[Weather]:



        return (


            self.db

            .query(

                Weather

            )


            .filter(

                Weather.user_id == user_id

            )


            .order_by(

                Weather.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Latest Weather
    # ======================================================


    def get_latest(

        self,

        user_id:int

    ):



        return (


            self.db

            .query(

                Weather

            )


            .filter(

                Weather.user_id == user_id

            )


            .order_by(

                Weather.created_at.desc()

            )


            .first()


        )





    # ======================================================
    # Delete Weather Record
    # ======================================================


    def delete(

        self,

        weather_id:int

    ):



        record = (

            self.db

            .query(

                Weather

            )

            .filter(

                Weather.id == weather_id

            )

            .first()

        )



        if record:


            self.db.delete(

                record

            )


            self.db.commit()



        return record