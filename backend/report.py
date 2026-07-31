"""
==========================================================
AI Smart Agriculture System
Report Generation API
==========================================================
"""


from fastapi import (

    APIRouter,

    Depends,

    Response

)


from sqlalchemy.orm import Session


from database import get_db


from dependencies import get_current_user


from report_service import ReportService


from report_schema import ReportRequest





router = APIRouter(

    prefix="/report",

    tags=["Reports"]

)





# ======================================================
# Generate Report
# ======================================================


@router.post("/generate")

def generate_report(

    request: ReportRequest,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = ReportService(

        db

    )


    result = service.generate(

        user_id=user.id,

        request=request

    )


    return {


        "success": True,


        "message":

        "Report generated successfully",


        "data":

        result


    }





# ======================================================
# Get User Reports
# ======================================================


@router.get("/history")

def report_history(

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = ReportService(

        db

    )


    reports = service.get_reports(

        user.id

    )


    return {


        "success": True,


        "data":

        reports


    }





# ======================================================
# Download Report
# ======================================================


@router.get("/download/{report_id}")

def download_report(

    report_id:int,

    db: Session = Depends(get_db),

    user = Depends(get_current_user)

):


    service = ReportService(

        db

    )


    file_path = service.download(

        report_id

    )


    return Response(

        content=file_path

    )