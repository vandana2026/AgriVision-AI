"""
==========================================================
AI Smart Agriculture System
User Repository
==========================================================
"""

from typing import List, Optional

from sqlalchemy.orm import Session

from user import User


class UserRepository:
    """
    Repository for all User database operations.
    """

    def __init__(self, db: Session):
        self.db = db

    # ======================================================
    # Create User
    # ======================================================

    def create(
        self,
        user: User
    ) -> User:

        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)

        return user

    # ======================================================
    # Get User by ID
    # ======================================================

    def get_by_id(
        self,
        user_id: int
    ) -> Optional[User]:

        return (
            self.db.query(User)
            .filter(User.id == user_id)
            .first()
        )

    # ======================================================
    # Get User by Email
    # ======================================================

    def get_by_email(
        self,
        email: str
    ) -> Optional[User]:

        return (
            self.db.query(User)
            .filter(User.email == email)
            .first()
        )

    # ======================================================
    # Get User by Phone
    # ======================================================

    def get_by_phone(
        self,
        phone: str
    ) -> Optional[User]:

        return (
            self.db.query(User)
            .filter(User.phone == phone)
            .first()
        )

    # ======================================================
    # Check Email Exists
    # ======================================================

    def email_exists(
        self,
        email: str
    ) -> bool:

        return self.get_by_email(email) is not None

    # ======================================================
    # Check Phone Exists
    # ======================================================

    def phone_exists(
        self,
        phone: str
    ) -> bool:

        return self.get_by_phone(phone) is not None

    # ======================================================
    # Update User
    # ======================================================

    def update(
        self,
        user: User
    ) -> User:

        self.db.commit()
        self.db.refresh(user)

        return user

    # ======================================================
    # Delete User
    # ======================================================

    def delete(
        self,
        user: User
    ) -> None:

        self.db.delete(user)
        self.db.commit()

    # ======================================================
    # Get All Users
    # ======================================================

    def get_all(
        self,
        skip: int = 0,
        limit: int = 100
    ) -> List[User]:

        return (
            self.db.query(User)
            .offset(skip)
            .limit(limit)
            .all()
        )

    # ======================================================
    # Count Users
    # ======================================================

    def count(self) -> int:

        return (
            self.db.query(User)
            .count()
        )

    # ======================================================
    # Activate User
    # ======================================================

    def activate(
        self,
        user: User
    ) -> User:

        user.is_active = True

        return self.update(user)

    # ======================================================
    # Deactivate User
    # ======================================================

    def deactivate(
        self,
        user: User
    ) -> User:

        user.is_active = False

        return self.update(user)