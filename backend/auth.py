"""
==========================================================
AI Smart Agriculture System
Authentication APIs
==========================================================
"""


from fastapi import (
    APIRouter,
    Depends,
    status
)

from fastapi.security import OAuth2PasswordRequestForm

from sqlalchemy.orm import Session


from database import get_db

from user import User


from auth_schema import (
    RegisterRequest,
    LoginRequest,
    UpdateProfileRequest,
    ChangePasswordRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest
)


from auth_service import AuthService

from dependencies import get_current_user

from responses import success_response



# ==========================================================
# Router
# ==========================================================


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)



# ==========================================================
# Register
# ==========================================================


@router.post(
    "/register",
    status_code=status.HTTP_201_CREATED
)
def register(
    request: RegisterRequest,
    db: Session = Depends(get_db)
):

    service = AuthService(db)

    user = service.register(request)


    return success_response(

        message="User registered successfully.",

        data={

            "id": user.id,

            "email": user.email

        },

        status_code=status.HTTP_201_CREATED
    )



# ==========================================================
# Login (Swagger OAuth2 Compatible)
# ==========================================================


@router.post(
    "/login"
)
def login(

    form_data: OAuth2PasswordRequestForm = Depends(),

    db: Session = Depends(get_db)

):


    request = LoginRequest(

        email=form_data.username,

        password=form_data.password

    )


    service = AuthService(db)


    token = service.login(

        request

    )


    return token



# ==========================================================
# Profile
# ==========================================================


@router.get(
    "/profile"
)
def profile(

    current_user: User = Depends(get_current_user)

):

    return success_response(

        message="Profile fetched successfully.",

        data={

            "id": current_user.id,

            "full_name": current_user.full_name,

            "email": current_user.email,

            "phone": current_user.phone,

            "role": current_user.role,

            "is_active": current_user.is_active,

            "is_verified": current_user.is_verified,

            "profile_image": current_user.profile_image

        }

    )



# ==========================================================
# Update Profile
# ==========================================================


@router.put(
    "/profile"
)
def update_profile(

    request: UpdateProfileRequest,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):


    service = AuthService(db)


    user = service.update_profile(

        current_user.id,

        request

    )


    return success_response(

        message="Profile updated successfully.",

        data={

            "id": user.id,

            "full_name": user.full_name,

            "email": user.email,

            "phone": user.phone,

            "profile_image": user.profile_image

        }

    )



# ==========================================================
# Change Password
# ==========================================================


@router.post(
    "/change-password"
)
def change_password(

    request: ChangePasswordRequest,

    current_user: User = Depends(get_current_user),

    db: Session = Depends(get_db)

):


    service = AuthService(db)


    service.change_password(

        current_user.id,

        request

    )


    return success_response(

        message="Password changed successfully."

    )



# ==========================================================
# Forgot Password
# ==========================================================


@router.post(
    "/forgot-password"
)
def forgot_password(

    request: ForgotPasswordRequest,

    db: Session = Depends(get_db)

):


    service = AuthService(db)


    service.forgot_password(

        request.email

    )


    return success_response(

        message="Password reset instructions generated successfully."

    )



# ==========================================================
# Reset Password
# ==========================================================


@router.post(
    "/reset-password"
)
def reset_password(

    request: ResetPasswordRequest,

    db: Session = Depends(get_db)

):


    service = AuthService(db)


    service.reset_password(

        request.email,

        request.new_password

    )


    return success_response(

        message="Password reset successfully."

    )



# ==========================================================
# Logout
# ==========================================================


@router.post(
    "/logout"
)
def logout(

    db: Session = Depends(get_db)

):


    service = AuthService(db)


    service.logout()


    return success_response(

        message="Logout successful."

    )