"""
==========================================================
AI Smart Agriculture System
Logging Configuration
==========================================================
"""

import logging
import logging.handlers
from pathlib import Path

from config import settings


# ==========================================================
# Create Logs Directory
# ==========================================================

LOG_DIR = Path(settings.LOG_FOLDER)
LOG_DIR.mkdir(
    parents=True,
    exist_ok=True
)

LOG_FILE = LOG_DIR / "app.log"


# ==========================================================
# Logging Format
# ==========================================================

LOG_FORMAT = (
    "%(asctime)s | "
    "%(levelname)s | "
    "%(name)s | "
    "%(filename)s:%(lineno)d | "
    "%(message)s"
)


# ==========================================================
# Basic Logging Configuration
# ==========================================================

logging.basicConfig(
    level=getattr(
        logging,
        settings.LOG_LEVEL.upper(),
        logging.INFO
    ),
    format=LOG_FORMAT,
    handlers=[
        logging.StreamHandler(),
        logging.handlers.RotatingFileHandler(
            filename=LOG_FILE,
            maxBytes=5 * 1024 * 1024,
            backupCount=5,
            encoding="utf-8"
        )
    ]
)


# ==========================================================
# Logger Factory
# ==========================================================

def get_logger(name: str) -> logging.Logger:
    """
    Return a configured logger instance.
    """
    return logging.getLogger(name)