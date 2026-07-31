"""
==========================================================
AI Smart Agriculture System
Global Constants
==========================================================
"""

# ==========================================================
# USER ROLES
# ==========================================================

ROLE_ADMIN = "admin"
ROLE_USER = "user"

USER_ROLES = [
    ROLE_ADMIN,
    ROLE_USER,
]


# ==========================================================
# PREDICTION TYPES
# ==========================================================

DISEASE = "disease"
WEED = "weed"
VEGETABLE = "vegetable"
FRUIT = "fruit"
CROP = "crop"
FERTILIZER = "fertilizer"
IRRIGATION = "irrigation"

PREDICTION_TYPES = [
    DISEASE,
    WEED,
    VEGETABLE,
    FRUIT,
    CROP,
    FERTILIZER,
    IRRIGATION,
]


# ==========================================================
# AI MODEL TYPES
# ==========================================================

MODEL_DISEASE = "Disease Detection"

MODEL_WEED = "Weed Detection"

MODEL_VEGETABLE = "Vegetable Detection"

MODEL_FRUIT = "Fruit Disease Detection"

MODEL_CROP = "Crop Recommendation"


# ==========================================================
# IMAGE SETTINGS
# ==========================================================

ALLOWED_IMAGE_EXTENSIONS = {
    ".jpg",
    ".jpeg",
    ".png",
}

IMAGE_CONTENT_TYPES = [
    "image/jpeg",
    "image/jpg",
    "image/png",
]

MAX_IMAGE_SIZE = 10 * 1024 * 1024      # 10 MB


# ==========================================================
# FILE TYPES
# ==========================================================

PDF_EXTENSION = ".pdf"

CSV_EXTENSION = ".csv"

JSON_EXTENSION = ".json"


# ==========================================================
# HISTORY TYPES
# ==========================================================

DISEASE_HISTORY = "disease_history"

WEED_HISTORY = "weed_history"

VEGETABLE_HISTORY = "vegetable_history"

FRUIT_HISTORY = "fruit_history"


# ==========================================================
# STATUS
# ==========================================================

STATUS_SUCCESS = "success"

STATUS_FAILED = "failed"

STATUS_PENDING = "pending"

STATUS_COMPLETED = "completed"


# ==========================================================
# DEFAULT PAGINATION
# ==========================================================

DEFAULT_PAGE = 1

DEFAULT_PAGE_SIZE = 10

MAX_PAGE_SIZE = 100


# ==========================================================
# JWT
# ==========================================================

TOKEN_TYPE = "Bearer"


# ==========================================================
# DATE FORMAT
# ==========================================================

DATE_FORMAT = "%Y-%m-%d"

DATETIME_FORMAT = "%Y-%m-%d %H:%M:%S"


# ==========================================================
# WEATHER
# ==========================================================

DEFAULT_CITY = "Delhi"

DEFAULT_COUNTRY = "IN"

TEMPERATURE_UNIT = "Celsius"


# ==========================================================
# REPORT TYPES
# ==========================================================

MONTHLY_REPORT = "monthly"

CUSTOM_REPORT = "custom"

YEARLY_REPORT = "yearly"


# ==========================================================
# API VERSION
# ==========================================================

API_PREFIX = "/api"

API_VERSION = "/v1"

API_BASE = f"{API_PREFIX}{API_VERSION}"


# ==========================================================
# NOTIFICATION TYPES
# ==========================================================

NOTIFICATION_INFO = "info"

NOTIFICATION_WARNING = "warning"

NOTIFICATION_SUCCESS = "success"

NOTIFICATION_ERROR = "error"


# ==========================================================
# MARKET
# ==========================================================

DEFAULT_MARKET = "India"

PRICE_UNIT = "₹/Quintal"


# ==========================================================
# REPORT FILE NAMES
# ==========================================================

PDF_REPORT_NAME = "report.pdf"

CSV_REPORT_NAME = "report.csv"


# ==========================================================
# FOLDERS
# ==========================================================

UPLOAD_FOLDER = "uploads"

REPORT_FOLDER = "reports"

LOG_FOLDER = "logs"

STATIC_FOLDER = "static"


# ==========================================================
# LOGGING
# ==========================================================

DEFAULT_LOG_LEVEL = "INFO"