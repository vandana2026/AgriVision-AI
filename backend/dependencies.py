"""
==========================================================
AI Smart Agriculture System
Common Dependencies
==========================================================
"""


from typing import Generator

from fastapi import Depends, HTTPException, status
from sqlalchemy.orm import Session

from database import get_db

from security import oauth2_scheme

from jwt import decode_token

from user_repository import UserRepository



# ======================================================
# Database Dependency
# ======================================================

def get_database() -> Generator[Session, None, None]:

    db = next(get_db())

    try:
        yield db

    finally:
        db.close()



# ======================================================
# Current User
# ======================================================

def get_current_user(

    token: str = Depends(oauth2_scheme),

    db: Session = Depends(get_db)

):

    try:

        payload = decode_token(token)


        user_id = payload.get(
            "user_id"
        )


        if user_id is None:

            raise HTTPException(

                status_code=401,

                detail="Invalid token"

            )


        repo = UserRepository(db)


        user = repo.get_by_id(

            int(user_id)

        )


        if user is None:

            raise HTTPException(

                status_code=401,

                detail="User not found"

            )


        return user



    except Exception as e:
        print("JWT ERROR:", e)

        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(e)
        )


DBDependency = Depends(get_database)