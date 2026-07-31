"""
==========================================================
AI Smart Agriculture System
API Response Handler
==========================================================
"""

from datetime import datetime, timezone
from typing import Any, Optional

from fastapi.responses import JSONResponse


# ==========================================================
# Timestamp
# ==========================================================

def current_timestamp() -> str:
    """
    Return current UTC timestamp.
    """

    return datetime.now(
        timezone.utc
    ).isoformat()


# ==========================================================
# Success Response
# ==========================================================

def success_response(
    message: str = "Success",
    data: Any = None,
    status_code: int = 200
) -> JSONResponse:
    """
    Standard success response.
    """

    return JSONResponse(
        status_code=status_code,
        content={
            "success": True,
            "status_code": status_code,
            "message": message,
            "data": data,
            "timestamp": current_timestamp(),
            "errors": None
        }
    )


# ==========================================================
# Error Response
# ==========================================================

def error_response(
    message: str = "Error",
    errors: Optional[Any] = None,
    status_code: int = 400
) -> JSONResponse:
    """
    Standard error response.
    """

    return JSONResponse(
        status_code=status_code,
        content={
            "success": False,
            "status_code": status_code,
            "message": message,
            "data": None,
            "timestamp": current_timestamp(),
            "errors": errors
        }
    )


# ==========================================================
# Pagination Response
# ==========================================================

def paginated_response(
    items: list,
    total: int,
    page: int,
    page_size: int,
    message: str = "Success"
) -> JSONResponse:
    """
    Standard paginated response.
    """

    total_pages = (
        total + page_size - 1
    ) // page_size

    return JSONResponse(
        status_code=200,
        content={
            "success": True,
            "status_code": 200,
            "message": message,
            "data": {
                "items": items,
                "pagination": {
                    "page": page,
                    "page_size": page_size,
                    "total_items": total,
                    "total_pages": total_pages
                }
            },
            "timestamp": current_timestamp(),
            "errors": None
        }
    )