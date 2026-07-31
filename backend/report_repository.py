"""
==========================================================
AI Smart Agriculture System
Report Repository
==========================================================
"""


from typing import List


from sqlalchemy.orm import Session


from report_model import Report





class ReportRepository:
    """
    Database operations for generated reports.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db





    # ======================================================
    # Create Report Record
    # ======================================================


    def create(

        self,

        report_data:dict

    ):



        report = Report(

            **report_data

        )



        self.db.add(

            report

        )


        self.db.commit()



        self.db.refresh(

            report

        )


        return report





    # ======================================================
    # Get User Reports
    # ======================================================


    def get_by_user(

        self,

        user_id:int

    ) -> List[Report]:



        return (


            self.db

            .query(

                Report

            )


            .filter(

                Report.user_id == user_id

            )


            .order_by(

                Report.created_at.desc()

            )


            .all()


        )





    # ======================================================
    # Get Report By ID
    # ======================================================


    def get_by_id(

        self,

        report_id:int

    ):



        return (


            self.db

            .query(

                Report

            )


            .filter(

                Report.id == report_id

            )


            .first()


        )





    # ======================================================
    # Delete Report
    # ======================================================


    def delete(

        self,

        report_id:int

    ):



        report = self.get_by_id(

            report_id

        )



        if report:


            self.db.delete(

                report

            )


            self.db.commit()



        return report