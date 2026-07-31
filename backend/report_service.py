"""
==========================================================
AI Smart Agriculture System
Report Service
==========================================================
"""


from typing import Dict, Any, List


from sqlalchemy.orm import Session


from report_repository import ReportRepository


from report_schema import ReportRequest


from pdf_utils import generate_pdf_report


from chart_utils import generate_chart





class ReportService:
    """
    Business logic for report generation.
    """



    def __init__(

        self,

        db: Session

    ):


        self.db = db


        self.repository = ReportRepository(

            db

        )





    # ======================================================
    # Generate Report
    # ======================================================


    def generate(

        self,

        user_id:int,

        request:ReportRequest

    ) -> Dict[str, Any]:



        report_data = self.prepare_report_data(

            user_id,

            request

        )



        chart_path = generate_chart(

            report_data

        )



        pdf_path = generate_pdf_report(

            report_data,

            chart_path

        )



        data = {


            "user_id":

            user_id,


            "report_type":

            request.report_type,


            "file_path":

            pdf_path


        }



        saved = self.repository.create(

            data

        )



        return {


            "report_id":

            saved.id,


            "report_type":

            saved.report_type,


            "file_path":

            saved.file_path


        }





    # ======================================================
    # Prepare Report Data
    # ======================================================


    def prepare_report_data(

        self,

        user_id:int,

        request:ReportRequest

    ):



        """
        Collect data from:

        - Prediction History
        - Crop Data
        - Weather
        - Market
        - Fertilizer
        - Irrigation

        Future:
        AI generated farm summary
        """



        return {


            "user_id":

            user_id,


            "report_type":

            request.report_type,


            "summary":

            "AI Agriculture Report Generated",


            "data":

            [

                {

                    "parameter":

                    "Crop Health",

                    "value":

                    "Good"

                },

                {

                    "parameter":

                    "Risk",

                    "value":

                    "Low"

                }

            ]

        }





    # ======================================================
    # Get Reports
    # ======================================================


    def get_reports(

        self,

        user_id:int

    ) -> List:



        return (

            self.repository

            .get_by_user(

                user_id

            )

        )





    # ======================================================
    # Download Report
    # ======================================================


    def download(

        self,

        report_id:int

    ):



        report = self.repository.get_by_id(

            report_id

        )



        if report:


            return report.file_path



        return None