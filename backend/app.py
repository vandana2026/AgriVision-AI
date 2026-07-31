"""
==========================================================
AI Smart Agriculture System
Application Entry Point
==========================================================
"""

import uvicorn

from config import settings


def run() -> None:
    """
    Start the FastAPI application.
    """

    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        workers=1,
        log_level="info"
    )


if __name__ == "__main__":
    run()