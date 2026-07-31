"""
==========================================================
AI Smart Agriculture System
Request Logger
==========================================================
"""

import time

from fastapi import Request
from starlette.middleware.base import BaseHTTPMiddleware

from logger import get_logger


logger = get_logger("RequestLogger")


class RequestLoggerMiddleware(
    BaseHTTPMiddleware
):
    """
    Logs every incoming request and outgoing response.
    """

    async def dispatch(
        self,
        request: Request,
        call_next
    ):

        start_time = time.time()

        logger.info(
            f"Incoming Request | "
            f"{request.method} "
            f"{request.url.path}"
        )

        try:

            response = await call_next(
                request
            )

        except Exception as exc:

            logger.exception(
                f"Unhandled Exception: {exc}"
            )

            raise

        process_time = (
            time.time() - start_time
        )

        logger.info(
            f"Completed | "
            f"{request.method} "
            f"{request.url.path} | "
            f"Status={response.status_code} | "
            f"{process_time:.4f} sec"
        )

        response.headers[
            "X-Process-Time"
        ] = str(
            round(process_time, 4)
        )

        return response


# ==========================================================
# Helper Function
# ==========================================================

def log_request(
    method: str,
    path: str
):

    logger.info(
        f"REQUEST | {method} | {path}"
    )


def log_response(
    status_code: int,
    path: str
):

    logger.info(
        f"RESPONSE | {status_code} | {path}"
    )


def log_error(
    error: Exception
):

    logger.exception(
        str(error)
    )