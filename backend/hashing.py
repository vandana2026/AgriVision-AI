"""
==========================================================
AI Smart Agriculture System
Password Hashing
==========================================================
"""

from passlib.context import CryptContext


# ==========================================================
# Password Context
# ==========================================================

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# ==========================================================
# Password Hashing
# ==========================================================

def hash_password(password: str) -> str:
    """
    Hash a plain text password.
    """

    return pwd_context.hash(password)


# ==========================================================
# Password Verification
# ==========================================================

def verify_password(
    plain_password: str,
    hashed_password: str
) -> bool:
    """
    Verify a plain password against its hashed value.
    """

    return pwd_context.verify(
        plain_password,
        hashed_password
    )


# ==========================================================
# Hashing Utility
# ==========================================================

class PasswordHasher:
    """
    Password hashing utility class.
    """

    @staticmethod
    def hash(password: str) -> str:
        return hash_password(password)

    @staticmethod
    def verify(
        plain_password: str,
        hashed_password: str
    ) -> bool:
        return verify_password(
            plain_password,
            hashed_password
        )