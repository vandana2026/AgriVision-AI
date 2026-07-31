"""
==========================================================
AI Smart Agriculture System
Validation Utilities
==========================================================
"""

import re
from pathlib import Path

from fastapi import UploadFile

from config import settings


# ==========================================================
# Email Validation
# ==========================================================

EMAIL_REGEX = re.compile(
    r"^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$"
)


def validate_email(email: str) -> bool:
    """
    Validate email address.
    """
    if not email:
        return False

    return bool(
        EMAIL_REGEX.match(email)
    )


# ==========================================================
# Password Validation
# ==========================================================

PASSWORD_REGEX = re.compile(
    r"^(?=.*[a-z])"
    r"(?=.*[A-Z])"
    r"(?=.*\d)"
    r"(?=.*[@$!%*?&])"
    r"[A-Za-z\d@$!%*?&]{8,}$"
)


def validate_password(password: str) -> bool:
    """
    Password must contain:
    - 8+ characters
    - Uppercase
    - Lowercase
    - Number
    - Special Character
    """
    if not password:
        return False

    return bool(
        PASSWORD_REGEX.match(password)
    )


# ==========================================================
# Phone Validation
# ==========================================================

PHONE_REGEX = re.compile(
    r"^[6-9]\d{9}$"
)


def validate_phone(phone: str) -> bool:
    """
    Validate Indian mobile number.
    """
    if not phone:
        return False

    return bool(
        PHONE_REGEX.match(phone)
    )


# ==========================================================
# Image Extension Validation
# ==========================================================

def validate_image_extension(
    filename: str
) -> bool:
    if not filename:
        return False

    extension = (
        Path(filename)
        .suffix
        .replace(".", "")
        .lower()
    )

    allowed = {
        ext.strip().lower()
        for ext in settings.ALLOWED_IMAGE_EXTENSIONS.split(",")
    }

    return extension in allowed


# ==========================================================
# File Size Validation
# ==========================================================

def validate_file_size(
    size: int
) -> bool:
    """
    Validate file size against maximum upload size.
    """
    if size is None:
        return False

    return (
        size <= settings.MAX_UPLOAD_SIZE
    )


# ==========================================================
# Upload Validation
# ==========================================================

def validate_upload(
    file: UploadFile
) -> bool:
    """
    Validate upload file by extension and basic presence.
    """
    if not file or not file.filename:
        return False

    return validate_image_extension(
        file.filename
    )


# ==========================================================
# Pagination Validation
# ==========================================================

def validate_pagination(
    page: int,
    page_size: int
) -> bool:
    """
    Validate pagination values.
    """
    if page < 1:
        return False

    if page_size < 1:
        return False

    if page_size > 100:
        return False

    return True


# ==========================================================
# Confidence Score
# ==========================================================

def validate_confidence(
    confidence: float
) -> bool:
    """
    Validate confidence score between 0 and 1.
    """
    if confidence is None:
        return False

    return 0.0 <= confidence <= 1.0


# ==========================================================
# NPK Validation
# ==========================================================

def validate_npk(
    nitrogen: float,
    phosphorus: float,
    potassium: float
) -> bool:
    """
    Validate NPK values.
    """
    return (
        nitrogen >= 0 and
        phosphorus >= 0 and
        potassium >= 0
    )


# ==========================================================
# Soil pH Validation
# ==========================================================

def validate_ph(
    ph: float
) -> bool:
    """
    Validate soil pH.
    """
    return 0 <= ph <= 14


# ==========================================================
# Temperature Validation
# ==========================================================

def validate_temperature(
    temperature: float
) -> bool:
    """
    Validate temperature range.
    """
    return -20 <= temperature <= 70


# ==========================================================
# Humidity Validation
# ==========================================================

def validate_humidity(
    humidity: float
) -> bool:
    """
    Validate humidity range.
    """
    return 0 <= humidity <= 100


# ==========================================================
# Rainfall Validation
# ==========================================================

def validate_rainfall(
    rainfall: float
) -> bool:
    """
    Validate rainfall value.
    """
    return rainfall >= 0