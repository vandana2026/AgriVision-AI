"""
==========================================================
AI Smart Agriculture System
Role Based Access Control (RBAC)
==========================================================
"""


from typing import List

from fastapi import Depends

from jwt_auth import get_current_user

from user import User

from exceptions import PermissionDeniedException



# ==========================================================
# Role Checker Class
# ==========================================================

class RoleChecker:
    """
    Role-based authorization dependency.

    Example:
        admin_only = Depends(
            RoleChecker(["admin"])
        )
    """

    def __init__(
        self,
        allowed_roles: List[str]
    ):

        self.allowed_roles = allowed_roles



    def __call__(
        self,
        current_user: User = Depends(get_current_user)
    ) -> User:
        """
        Validate user role.
        """

        if current_user.role not in self.allowed_roles:

            raise PermissionDeniedException(
                "Access denied"
            )


        return current_user



# ==========================================================
# Admin Dependency
# ==========================================================

admin_required = RoleChecker(
    [
        "admin"
    ]
)