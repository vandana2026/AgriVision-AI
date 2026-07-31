from functools import lru_cache

from pydantic import Field
from pydantic_settings import (
    BaseSettings,
    SettingsConfigDict
)


class Settings(BaseSettings):

    """
    AI Smart Agriculture System
    Global Application Settings
    """


    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )


    # =====================================================
    # APPLICATION
    # =====================================================

    APP_NAME: str = Field(
        default="AI Smart Agriculture System"
    )

    APP_VERSION: str = Field(
        default="1.0.0"
    )

    ENVIRONMENT: str = Field(
        default="development"
    )

    DEBUG: bool = True


    HOST: str = "127.0.0.1"

    PORT: int = 8000



    # =====================================================
    # DATABASE
    # =====================================================


    DB_HOST: str

    DB_PORT: int

    DB_USER: str

    DB_PASSWORD: str

    DB_NAME: str

    DATABASE_URL: str



    # =====================================================
    # JWT
    # =====================================================


    SECRET_KEY: str


    ALGORITHM: str = "HS256"


    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60


    REFRESH_TOKEN_EXPIRE_DAYS: int = 7



    # =====================================================
    # UPLOAD SETTINGS
    # =====================================================


    UPLOAD_FOLDER: str = "uploads"


    DISEASE_UPLOAD_FOLDER: str = "uploads/disease"

    FRUIT_UPLOAD_FOLDER: str = "uploads/fruit"

    VEGETABLE_UPLOAD_FOLDER: str = "uploads/vegetable"

    WEED_UPLOAD_FOLDER: str = "uploads/weed"

    CROP_UPLOAD_FOLDER: str = "uploads/crop"



    MAX_UPLOAD_SIZE: int = 10485760


    ALLOWED_IMAGE_EXTENSIONS: str = "jpg,jpeg,png"



    # =====================================================
    # IMAGE SETTINGS
    # =====================================================


    IMAGE_WIDTH: int = 224

    IMAGE_HEIGHT: int = 224

    IMAGE_CHANNELS: int = 3



    # =====================================================
    # AI MODEL PATHS
    # =====================================================


    DISEASE_MODEL: str

    FRUIT_MODEL: str

    VEGETABLE_MODEL: str

    WEED_MODEL: str

    CROP_MODEL: str



    # =====================================================
    # LABEL JSON PATHS
    # =====================================================


    DISEASE_LABELS: str = "disease/labels.json"

    FRUIT_LABELS: str = "fruit/labels.json"

    VEGETABLE_LABELS: str = "vegetable/labels.json"

    WEED_LABELS: str = "weed/labels.json"

    CROP_LABELS: str = "crop/labels.json"



    # =====================================================
    # REPORT
    # =====================================================


    REPORT_FOLDER: str = "reports"



    # =====================================================
    # LOGGING
    # =====================================================


    LOG_FOLDER: str = "logs"

    LOG_LEVEL: str = "INFO"



    # =====================================================
    # WEATHER API
    # =====================================================


    WEATHER_API_KEY: str

    WEATHER_BASE_URL: str



    # =====================================================
    # MARKET API
    # =====================================================


    MARKET_API_KEY: str

    MARKET_BASE_URL: str



    # =====================================================
    # CORS
    # =====================================================


    ALLOWED_ORIGINS: str = "*"



# =====================================================
# Settings Loader
# =====================================================


@lru_cache
def get_settings() -> Settings:

    return Settings()



settings = get_settings()