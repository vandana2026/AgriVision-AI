"""
==========================================================
AI Smart Agriculture System
Custom Exceptions
==========================================================
"""


# ==========================================================
# Base Exception
# ==========================================================

class BaseAPIException(Exception):
    """
    Base application exception.
    """
    pass



# ==========================================================
# Authentication Exceptions
# ==========================================================

class AuthenticationException(
    BaseAPIException
):
    """
    Authentication failed.
    """

    def __init__(
        self,
        message="Authentication failed"
    ):
        self.message = message
        super().__init__(message)



class InvalidCredentialsException(
    BaseAPIException
):
    """
    Invalid username/password.
    """

    def __init__(
        self,
        message="Invalid username or password"
    ):
        self.message = message
        super().__init__(message)



class InvalidTokenException(
    BaseAPIException
):
    """
    Invalid JWT token.
    """

    def __init__(
        self,
        message="Invalid token"
    ):
        self.message = message
        super().__init__(message)



class TokenExpiredException(
    BaseAPIException
):
    """
    JWT token expired.
    """

    def __init__(
        self,
        message="Token expired"
    ):
        self.message = message
        super().__init__(message)



# ==========================================================
# User Exceptions
# ==========================================================

class UserAlreadyExistsException(
    BaseAPIException
):
    """
    User already exists.
    """

    def __init__(
        self,
        message="User already exists"
    ):
        self.message = message
        super().__init__(message)



class UserNotFoundException(
    BaseAPIException
):
    """
    User not found.
    """

    def __init__(
        self,
        message="User not found"
    ):
        self.message = message
        super().__init__(message)



# ==========================================================
# Permission Exceptions
# ==========================================================

class PermissionDeniedException(
    BaseAPIException
):
    """
    Permission denied.
    """

    def __init__(
        self,
        message="Permission denied"
    ):
        self.message = message
        super().__init__(message)



class AdminRequiredException(
    BaseAPIException
):
    """
    Admin access required.
    """

    def __init__(
        self,
        message="Admin privileges required"
    ):
        self.message = message
        super().__init__(message)



# ==========================================================
# Resource Exceptions
# ==========================================================

class NotFoundException(
    BaseAPIException
):
    """
    Resource not found.
    """

    def __init__(
        self,
        message="Resource not found"
    ):
        self.message = message
        super().__init__(message)



class AlreadyExistsException(
    BaseAPIException
):
    """
    Generic duplicate resource.
    """

    def __init__(
        self,
        message="Resource already exists"
    ):
        self.message = message
        super().__init__(message)



# ==========================================================
# Validation Exceptions
# ==========================================================

class ValidationException(
    BaseAPIException
):
    """
    Invalid input data.
    """

    def __init__(
        self,
        message="Invalid data"
    ):
        self.message = message
        super().__init__(message)



class FileValidationException(
    BaseAPIException
):
    """
    Invalid uploaded file.
    """

    def __init__(
        self,
        message="Invalid file"
    ):
        self.message = message
        super().__init__(message)



# ==========================================================
# Database Exceptions
# ==========================================================

class DatabaseException(
    BaseAPIException
):
    """
    Database operation failed.
    """

    def __init__(
        self,
        message="Database error"
    ):
        self.message = message
        super().__init__(message)