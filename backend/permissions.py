"""
==========================================================
AI Smart Agriculture System
Permission Management
==========================================================
"""

from typing import List

from fastapi import HTTPException, status


# ==========================================================
# Roles
# ==========================================================

ADMIN = "admin"

USER = "user"


# ==========================================================
# Permission Matrix
# ==========================================================

ROLE_PERMISSIONS = {

    ADMIN: [

        "*"

    ],

    USER: [

        "profile",

        "dashboard",

        "prediction",

        "disease",

        "weed",

        "fruit",

        "vegetable",

        "crop",

        "fertilizer",

        "irrigation",

        "weather",

        "market",

        "history",

        "report"

    ]

}


# ==========================================================
# Get Permissions
# ==========================================================

def get_permissions(
    role: str
) -> List[str]:

    return ROLE_PERMISSIONS.get(
        role.lower(),
        []
    )


# ==========================================================
# Has Permission
# ==========================================================

def has_permission(
    role: str,
    permission: str
) -> bool:

    permissions = get_permissions(role)

    if "*" in permissions:
        return True

    return permission.lower() in permissions


# ==========================================================
# Require Permission
# ==========================================================

def require_permission(
    role: str,
    permission: str
):

    if not has_permission(
        role,
        permission
    ):

        raise HTTPException(

            status_code=status.HTTP_403_FORBIDDEN,

            detail="Permission denied."

        )


# ==========================================================
# Require Admin
# ==========================================================

def require_admin(
    role: str
):

    if role.lower() != ADMIN:

        raise HTTPException(

            status_code=status.HTTP_403_FORBIDDEN,

            detail="Admin access required."

        )


# ==========================================================
# Require User
# ==========================================================

def require_user(
    role: str
):

    if role.lower() not in [

        USER,

        ADMIN

    ]:

        raise HTTPException(

            status_code=status.HTTP_403_FORBIDDEN,

            detail="User access required."

        )