"""
==========================================================
AI Smart Agriculture System
Authentication Schemas
==========================================================
"""

from datetime import datetime
from typing import Optional

from pydantic import (
    BaseModel,
    ConfigDict,
    EmailStr,
    Field
)


# ==========================================================
# Register
# ==========================================================

class RegisterRequest(BaseModel):

    full_name: str = Field(
        ...,
        min_length=3,
        max_length=100
    )

    email: EmailStr

    phone: Optional[str] = Field(
        default=None,
        max_length=20
    )

    password: str = Field(
        ...,
        min_length=8,
        max_length=100
    )


# ==========================================================
# Login
# ==========================================================

class LoginRequest(BaseModel):

    email: EmailStr

    password: str


# ==========================================================
# JWT Token Response
# ==========================================================

class TokenResponse(BaseModel):

    success: bool = True

    access_token: str

    token_type: str = "Bearer"

    message: str = "Login successful"

# ==========================================================
# User Profile
# ==========================================================

class UserProfileResponse(BaseModel):

    model_config = ConfigDict(
        from_attributes=True
    )

    id: int

    full_name: str

    email: EmailStr

    phone: Optional[str]

    role: str

    is_active: bool

    is_verified: bool

    profile_image: Optional[str]

    created_at: datetime

    updated_at: datetime


# ==========================================================
# Update Profile
# ==========================================================

class UpdateProfileRequest(BaseModel):

    full_name: Optional[str] = Field(
        default=None,
        min_length=3,
        max_length=100
    )

    phone: Optional[str] = Field(
        default=None,
        max_length=20
    )

    profile_image: Optional[str] = None


# ==========================================================
# Change Password
# ==========================================================

class ChangePasswordRequest(BaseModel):

    old_password: str

    new_password: str = Field(
        ...,
        min_length=8,
        max_length=100
    )


# ==========================================================
# Forgot Password
# ==========================================================

class ForgotPasswordRequest(BaseModel):

    email: EmailStr


# ==========================================================
# Reset Password
# ==========================================================

class ResetPasswordRequest(BaseModel):

    email: EmailStr

    new_password: str = Field(
        ...,
        min_length=8,
        max_length=100
    )


# ==========================================================
# Generic Message Response
# ==========================================================

class MessageResponse(BaseModel):

    success: bool

    message: str