"""
==========================================================
AI Smart Agriculture System
JWT Authentication Middleware
==========================================================
"""

from fastapi import Depends
from sqlalchemy.orm import Session

from database import get_db
from user import User
from user_repository import UserRepository

from jwt import decode_token
from security import oauth2_scheme

from exceptions import (
    InvalidTokenException,
    UserNotFoundException
)


# ==========================================================
# Current User
# ==========================================================

def get_current_user(
    token: str = Depends(oauth2_scheme),
    db: Session = Depends(get_db)
) -> User:
    """
    Returns the currently authenticated user.
    """

    payload = decode_token(token)

    user_id = payload.get("user_id")

    if user_id is None:
        raise InvalidTokenException()

    repository = UserRepository(db)

    user = repository.get_by_id(user_id)

    if user is None:
        raise UserNotFoundException()

    if not user.is_active:
        raise InvalidTokenException()

    return user


# ==========================================================
# Active User
# ==========================================================

def get_current_active_user(
    current_user: User = Depends(get_current_user)
) -> User:
    """
    Returns an active authenticated user.
    """

    return current_user