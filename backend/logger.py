"""
==========================================================
AI Smart Agriculture System
Application Logger
==========================================================
"""

import logging
from pathlib import Path

from config import settings


# ==========================================================
# Logger Name
# ==========================================================

LOGGER_NAME = settings.APP_NAME


# ==========================================================
# Log Directory
# ==========================================================

LOG_DIR = Path(settings.LOG_FOLDER)

LOG_DIR.mkdir(
    parents=True,
    exist_ok=True
)


# ==========================================================
# Log File
# ==========================================================

LOG_FILE = LOG_DIR / "application.log"


# ==========================================================
# Formatter
# ==========================================================

FORMATTER = logging.Formatter(
    "%(asctime)s | %(levelname)s | %(name)s | %(filename)s:%(lineno)d | %(message)s",
    "%Y-%m-%d %H:%M:%S"
)


# ==========================================================
# Logger Object
# ==========================================================

logger = logging.getLogger(LOGGER_NAME)

logger.setLevel(
    getattr(
        logging,
        settings.LOG_LEVEL.upper(),
        logging.INFO
    )
)


# ==========================================================
# Prevent Duplicate Handlers
# ==========================================================

if not logger.handlers:

    # Console

    console_handler = logging.StreamHandler()

    console_handler.setFormatter(FORMATTER)

    logger.addHandler(console_handler)

    # File

    file_handler = logging.FileHandler(
        LOG_FILE,
        encoding="utf-8"
    )

    file_handler.setFormatter(FORMATTER)

    logger.addHandler(file_handler)

    logger.propagate = False


# ==========================================================
# Logger Factory
# ==========================================================

def get_logger(name: str = LOGGER_NAME) -> logging.Logger:
    """
    Return logger instance.
    """
    return logging.getLogger(name)


# ==========================================================
# Helper Functions
# ==========================================================

def log_debug(message: str):
    logger.debug(message)


def log_info(message: str):
    logger.info(message)


def log_warning(message: str):
    logger.warning(message)


def log_error(message: str):
    logger.error(message)


def log_exception(message: str):
    logger.exception(message)


def log_critical(message: str):
    logger.critical(message)


# ==========================================================
# Startup Log
# ==========================================================

def startup_log():

    logger.info("=" * 60)
    logger.info(settings.APP_NAME)
    logger.info(f"Version      : {settings.APP_VERSION}")
    logger.info(f"Environment  : {settings.ENVIRONMENT}")
    logger.info(f"Host         : {settings.HOST}")
    logger.info(f"Port         : {settings.PORT}")
    logger.info("=" * 60)


# ==========================================================
# Shutdown Log
# ==========================================================

def shutdown_log():

    logger.info("=" * 60)
    logger.info("Application Shutdown Successfully")
    logger.info("=" * 60)