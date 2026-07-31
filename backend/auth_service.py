"""
==========================================================
AI Smart Agriculture System
Authentication Service
==========================================================
"""

from sqlalchemy.orm import Session

from user import User

from auth_schema import (
    RegisterRequest,
    LoginRequest,
    UpdateProfileRequest,
    ChangePasswordRequest,
)

from user_repository import UserRepository

from hashing import (
    hash_password,
    verify_password,
)

from jwt import create_access_token

from exceptions import (
    UserAlreadyExistsException,
    UserNotFoundException,
    InvalidCredentialsException,
)


class AuthService:
    """
    Handles all authentication business logic.
    """

    def __init__(self, db: Session):

        self.db = db
        self.user_repo = UserRepository(db)

    # ======================================================
    # Register
    # ======================================================

    def register(
        self,
        request: RegisterRequest
    ) -> User:

        if self.user_repo.email_exists(request.email):
            raise UserAlreadyExistsException()

        user = User(
            full_name=request.full_name,
            email=request.email,
            phone=request.phone,
            password=hash_password(request.password)
        )

        return self.user_repo.create(user)

    # ======================================================
    # Login
    # ======================================================

    def login(
        self,
        request: LoginRequest
    ) -> dict:

        user = self.user_repo.get_by_email(
            request.email
        )

        if user is None:
            raise InvalidCredentialsException()

        if not user.is_active:
            raise InvalidCredentialsException()

        if not verify_password(
            request.password,
            user.password
        ):
            raise InvalidCredentialsException()

        access_token = create_access_token(
            {
                "user_id": user.id,
                "email": user.email,
                "role": user.role
            }
        )

        return {
            "access_token": access_token,
            "token_type": "bearer"
        }

    # ======================================================
    # Get Profile
    # ======================================================

    def get_profile(
        self,
        user_id: int
    ) -> User:

        user = self.user_repo.get_by_id(user_id)

        if user is None:
            raise UserNotFoundException()

        return user

    # ======================================================
    # Update Profile
    # ======================================================

    def update_profile(
        self,
        user_id: int,
        request: UpdateProfileRequest
    ) -> User:

        user = self.get_profile(user_id)

        if request.full_name is not None:
            user.full_name = request.full_name

        if request.phone is not None:
            user.phone = request.phone

        if request.profile_image is not None:
            user.profile_image = request.profile_image

        return self.user_repo.update(user)

    # ======================================================
    # Change Password
    # ======================================================

    def change_password(
        self,
        user_id: int,
        request: ChangePasswordRequest
    ) -> bool:

        user = self.get_profile(user_id)

        if not verify_password(
            request.old_password,
            user.password
        ):
            raise InvalidCredentialsException()

        user.password = hash_password(
            request.new_password
        )

        self.user_repo.update(user)

        return True

    # ======================================================
    # Forgot Password
    # ======================================================

    def forgot_password(
        self,
        email: str
    ) -> bool:

        user = self.user_repo.get_by_email(email)

        if user is None:
            raise UserNotFoundException()

        # Future implementation:
        # Send OTP / Email Reset Link

        return True

    # ======================================================
    # Reset Password
    # ======================================================

    def reset_password(
        self,
        email: str,
        new_password: str
    ) -> bool:

        user = self.user_repo.get_by_email(email)

        if user is None:
            raise UserNotFoundException()

        user.password = hash_password(
            new_password
        )

        self.user_repo.update(user)

        return True

    # ======================================================
    # Logout
    # ======================================================

    def logout(self) -> bool:

        # Stateless JWT logout.
        # JWT blacklist can be implemented later.

        return True