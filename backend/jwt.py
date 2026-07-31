"""
==========================================================
AI Smart Agriculture System
JWT Authentication
==========================================================
"""

from datetime import datetime, timedelta, timezone
from typing import Any, Dict

from jose import JWTError, jwt

from config import settings
from exceptions import (
    InvalidTokenException,
    TokenExpiredException
)


# ==========================================================
# JWT Configuration
# ==========================================================

SECRET_KEY = settings.SECRET_KEY

ALGORITHM = settings.ALGORITHM

ACCESS_TOKEN_EXPIRE_MINUTES = (
    settings.ACCESS_TOKEN_EXPIRE_MINUTES
)


# ==========================================================
# Create Access Token
# ==========================================================

def create_access_token(
    data: Dict[str, Any]
) -> str:
    """
    Create JWT access token.
    """

    payload = data.copy()

    expire = (
        datetime.now(timezone.utc)
        + timedelta(
            minutes=ACCESS_TOKEN_EXPIRE_MINUTES
        )
    )

    payload.update(
        {
            "exp": expire,
            "iat": datetime.now(timezone.utc)
        }
    )

    encoded_jwt = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return encoded_jwt


# ==========================================================
# Create Refresh Token
# ==========================================================

def create_refresh_token(
    data: Dict[str, Any]
) -> str:
    """
    Create refresh token.
    """

    payload = data.copy()

    expire = (
        datetime.now(timezone.utc)
        + timedelta(
            days=settings.REFRESH_TOKEN_EXPIRE_DAYS
        )
    )

    payload.update(
        {
            "exp": expire,
            "iat": datetime.now(timezone.utc)
        }
    )

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )


# ==========================================================
# Decode Token
# ==========================================================

def decode_token(
    token: str
) -> Dict[str, Any]:
    """
    Decode and verify JWT token.
    """

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError as exc:

        message = str(exc).lower()

        if "expired" in message:
            raise TokenExpiredException()

        raise InvalidTokenException()


# ==========================================================
# Get Current User ID
# ==========================================================

def get_user_id(
    token: str
) -> int:
    """
    Extract user ID from JWT.
    """

    payload = decode_token(token)

    user_id = payload.get("user_id")

    if user_id is None:
        raise InvalidTokenException()

    return int(user_id)


# ==========================================================
# Get User Role
# ==========================================================

def get_user_role(
    token: str
) -> str:
    """
    Extract user role from JWT.
    """

    payload = decode_token(token)

    role = payload.get("role")

    if role is None:
        raise InvalidTokenException()

    return role