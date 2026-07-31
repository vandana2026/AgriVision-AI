"""
==========================================================
AI Smart Agriculture System
Main FastAPI Application
==========================================================
"""


from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware


from api_router import api_router

from config import settings

from database import create_database

from logging_config import get_logger



# ==========================================================
# Logger
# ==========================================================

logger = get_logger(__name__)



# ==========================================================
# Application Lifespan
# ==========================================================

@asynccontextmanager
async def lifespan(app: FastAPI):

    """
    Application Startup and Shutdown Events
    """


    logger.info(
        "=" * 60
    )

    logger.info(
        "Starting AI Smart Agriculture Backend..."
    )

    logger.info(
        "=" * 60
    )


    try:

        create_database()


        logger.info(
            "Database Initialized Successfully."
        )


    except Exception as e:


        logger.error(
            f"Database Initialization Failed: {e}"
        )

        raise e



    logger.info(
        "Application Started Successfully."
    )


    yield



    logger.info(
        "Application Shutdown Successfully."
    )



# ==========================================================
# FastAPI App
# ==========================================================


app = FastAPI(

    title=settings.APP_NAME,

    version=settings.APP_VERSION,


    description="""

AI Smart Agriculture Backend API


Features:

• JWT Authentication

• Disease Detection

• Fruit Disease Detection

• Vegetable Disease Detection

• Weed Detection

• Crop Recommendation

• Fertilizer Recommendation

• Irrigation Recommendation

• Weather Integration

• Market Price API

• Prediction History

• Reports

• Notifications

• Admin Panel

""",


    lifespan=lifespan,


    docs_url="/docs",

    redoc_url="/redoc",

    openapi_url="/openapi.json"

)



# ==========================================================
# CORS Configuration
# ==========================================================


origins = [

    origin.strip()

    for origin in settings.ALLOWED_ORIGINS.split(",")

]



app.add_middleware(

    CORSMiddleware,


    allow_origins=origins,


    allow_credentials=True,


    allow_methods=["*"],


    allow_headers=["*"],

)



# ==========================================================
# API ROUTER
# ==========================================================


app.include_router(

    api_router

)



# ==========================================================
# Root API
# ==========================================================


@app.get(
    "/",
    tags=["Root"]
)
async def root():


    return {


        "success": True,


        "message":
        "AI Smart Agriculture Backend is Running",


        "version":
        settings.APP_VERSION

    }



# ==========================================================
# Health Check
# ==========================================================


@app.get(
    "/health",
    tags=["Health"]
)
async def health_check():


    return {


        "success": True,


        "status":
        "Healthy",


        "application":
        settings.APP_NAME

    }