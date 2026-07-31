"""
==========================================================
AI Smart Agriculture System
PDF Utility Functions
==========================================================
"""

import io
from datetime import datetime
from pathlib import Path
from typing import Any

from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas

from config import settings


# ==========================================================
# Report Folder
# ==========================================================

REPORT_DIR = Path(settings.REPORT_FOLDER)

REPORT_DIR.mkdir(
    parents=True,
    exist_ok=True
)


# ==========================================================
# Generate PDF Bytes
# ==========================================================

def generate_pdf_report(
    title: str,
    content_dict: dict
) -> bytes:
    """
    Generate PDF and return bytes.
    """

    buffer = io.BytesIO()

    pdf = canvas.Canvas(
        buffer,
        pagesize=letter
    )

    width, height = letter

    # ------------------------------------------------------
    # Title
    # ------------------------------------------------------

    pdf.setFont(
        "Helvetica-Bold",
        18
    )

    pdf.drawString(
        50,
        height - 50,
        title
    )

    pdf.line(
        50,
        height - 60,
        width - 50,
        height - 60
    )

    # ------------------------------------------------------
    # Body
    # ------------------------------------------------------

    pdf.setFont(
        "Helvetica",
        12
    )

    y = height - 90

    for key, value in content_dict.items():

        if y < 60:

            pdf.showPage()

            pdf.setFont(
                "Helvetica",
                12
            )

            y = height - 50

        pdf.drawString(
            50,
            y,
            f"{key}: {value}"
        )

        y -= 25

    # ------------------------------------------------------
    # Footer
    # ------------------------------------------------------

    y -= 20

    pdf.setFont(
        "Helvetica-Oblique",
        10
    )

    pdf.drawString(
        50,
        y,
        f"Generated: {datetime.now().strftime('%d-%m-%Y %H:%M:%S')}"
    )

    pdf.save()

    buffer.seek(0)

    return buffer.getvalue()


# ==========================================================
# Save PDF Report
# ==========================================================

def save_pdf_report(
    title: str,
    content_dict: dict,
    filename: str | None = None
) -> str:
    """
    Generate and save PDF report.
    Returns saved file path.
    """

    if filename is None:

        filename = (
            f"{title.lower().replace(' ', '_')}_"
            f"{datetime.now().strftime('%Y%m%d_%H%M%S')}.pdf"
        )

    file_path = REPORT_DIR / filename

    pdf_bytes = generate_pdf_report(
        title,
        content_dict
    )

    with open(
        file_path,
        "wb"
    ) as file:

        file.write(pdf_bytes)

    return str(file_path)


# ==========================================================
# Generic Prediction Report
# ==========================================================

def create_prediction_pdf(
    prediction_type: str,
    result: dict[str, Any]
) -> str:
    """
    Create prediction report.
    """

    title = f"{prediction_type} Report"

    return save_pdf_report(
        title=title,
        content_dict=result
    )