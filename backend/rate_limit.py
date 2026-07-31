"""
==========================================================
AI Smart Agriculture System
Rate Limiting Utility
==========================================================
"""

import time
from collections import defaultdict
from typing import Dict, List

from fastapi import HTTPException, Request, status


# ==========================================================
# Storage
# ==========================================================

REQUEST_HISTORY: Dict[str, List[float]] = defaultdict(list)


# ==========================================================
# Default Limits
# ==========================================================

MAX_REQUESTS = 100

WINDOW_SECONDS = 60


# ==========================================================
# Client Identifier
# ==========================================================

def get_client_ip(
    request: Request
) -> str:
    """
    Returns client IP address.
    """

    forwarded = request.headers.get(
        "X-Forwarded-For"
    )

    if forwarded:
        return forwarded.split(",")[0].strip()

    if request.client:
        return request.client.host

    return "unknown"


# ==========================================================
# Cleanup Old Requests
# ==========================================================

def cleanup_old_requests(
    client_ip: str,
    window: int
) -> None:
    """
    Remove expired request timestamps.
    """

    now = time.time()

    REQUEST_HISTORY[client_ip] = [

        timestamp

        for timestamp in REQUEST_HISTORY[client_ip]

        if now - timestamp <= window

    ]


# ==========================================================
# Rate Limiter
# ==========================================================

def rate_limit(
    request: Request,
    max_requests: int = MAX_REQUESTS,
    window: int = WINDOW_SECONDS
):
    """
    FastAPI dependency for rate limiting.
    """

    client_ip = get_client_ip(request)

    cleanup_old_requests(
        client_ip,
        window
    )

    if len(
        REQUEST_HISTORY[client_ip]
    ) >= max_requests:

        raise HTTPException(

            status_code=status.HTTP_429_TOO_MANY_REQUESTS,

            detail=(
                f"Rate limit exceeded. "
                f"Maximum {max_requests} requests "
                f"per {window} seconds."
            )

        )

    REQUEST_HISTORY[client_ip].append(
        time.time()
    )


# ==========================================================
# Reset Client
# ==========================================================

def reset_client(
    client_ip: str
) -> None:
    """
    Clear request history for one client.
    """

    REQUEST_HISTORY.pop(
        client_ip,
        None
    )


# ==========================================================
# Reset All
# ==========================================================

def reset_all() -> None:
    """
    Clear all request history.
    """

    REQUEST_HISTORY.clear()


# ==========================================================
# Remaining Requests
# ==========================================================

def remaining_requests(
    request: Request,
    max_requests: int = MAX_REQUESTS,
    window: int = WINDOW_SECONDS
) -> int:
    """
    Returns remaining requests for current window.
    """

    client_ip = get_client_ip(request)

    cleanup_old_requests(
        client_ip,
        window
    )

    remaining = max_requests - len(
        REQUEST_HISTORY[client_ip]
    )

    return max(
        remaining,
        0
    )