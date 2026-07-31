"""
==========================================================
AI Smart Agriculture System
Reports Utility
==========================================================
"""

from datetime import datetime
from pathlib import Path
from typing import Any, Dict, List
import re


from config import settings

from csv_utils import (
    export_to_csv,
    save_csv
)

from pdf_utils import (
    generate_pdf_report
)



# ==========================================================
# Reports Directory
# ==========================================================

REPORT_DIR = Path(
    settings.REPORT_FOLDER
)


REPORT_DIR.mkdir(
    parents=True,
    exist_ok=True
)



# ==========================================================
# Filename Cleaner
# ==========================================================

def sanitize_filename(
    name: str
) -> str:
    """
    Convert string into safe filename.
    """

    name = name.lower()

    name = name.replace(
        " ",
        "_"
    )

    name = re.sub(
        r"[^a-z0-9_]",
        "",
        name
    )

    return name



# ==========================================================
# Generate PDF
# ==========================================================

def create_pdf_report(
    title: str,
    content: Dict[str, Any]
) -> bytes:
    """
    Generate PDF bytes.
    """

    return generate_pdf_report(
        title=title,
        content_dict=content
    )



# ==========================================================
# Generate CSV
# ==========================================================

def create_csv_report(
    data: List[Dict[str, Any]]
) -> bytes:
    """
    Generate CSV bytes.
    """

    return export_to_csv(
        data
    )



# ==========================================================
# Save PDF
# ==========================================================

def save_pdf_report(
    title: str,
    content: Dict[str, Any]
) -> str:
    """
    Save PDF report.
    """

    timestamp = datetime.now().strftime(
        "%Y%m%d_%H%M%S"
    )


    filename = (
        f"{sanitize_filename(title)}_{timestamp}.pdf"
    )


    path = REPORT_DIR / filename


    pdf_bytes = create_pdf_report(
        title,
        content
    )


    with open(
        path,
        "wb"
    ) as file:

        file.write(
            pdf_bytes
        )


    return str(path)



# ==========================================================
# Save CSV
# ==========================================================

def save_csv_report(
    name: str,
    data: List[Dict[str, Any]]
) -> str:
    """
    Save CSV report.
    """

    timestamp = datetime.now().strftime(
        "%Y%m%d_%H%M%S"
    )


    filename = (
        f"{sanitize_filename(name)}_{timestamp}.csv"
    )


    path = REPORT_DIR / filename


    save_csv(
        str(path),
        data
    )


    return str(path)



# ==========================================================
# Prediction Report
# ==========================================================

def generate_prediction_report(
    prediction: Dict[str, Any]
) -> Dict[str, str]:
    """
    Generate prediction PDF and CSV report.
    """


    pdf_path = save_pdf_report(
        "Prediction Report",
        prediction
    )


    csv_path = save_csv_report(
        "Prediction Report",
        [
            prediction
        ]
    )


    return {

        "pdf": pdf_path,

        "csv": csv_path

    }



# ==========================================================
# History Report
# ==========================================================

def generate_history_report(
    history: List[Dict[str, Any]]
) -> Dict[str, str]:
    """
    Generate prediction history report.
    """


    csv_path = save_csv_report(
        "Prediction History",
        history
    )


    summary = {

        "Total Predictions":
            len(history),

        "Generated At":
            datetime.now().isoformat()

    }


    pdf_path = save_pdf_report(
        "Prediction History",
        summary
    )


    return {

        "pdf": pdf_path,

        "csv": csv_path

    }



# ==========================================================
# Delete Report
# ==========================================================

def delete_report(
    file_path: str
) -> bool:
    """
    Delete report file.
    """

    path = Path(
        file_path
    )


    if path.exists():

        path.unlink()

        return True


    return False



# ==========================================================
# List Reports
# ==========================================================

def list_reports() -> List[str]:
    """
    Return available reports.
    """

    return sorted(

        [
            str(file)

            for file in REPORT_DIR.iterdir()

            if file.is_file()

        ]

    )