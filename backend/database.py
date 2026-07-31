"""
==========================================================
AI Smart Agriculture System
Database Configuration
==========================================================
"""

from typing import Generator

from sqlalchemy import create_engine
from sqlalchemy.orm import (
    DeclarativeBase,
    Session,
    sessionmaker
)

from config import settings


# ==========================================================
# Base Model
# ==========================================================

class Base(DeclarativeBase):
    """
    Base class for all SQLAlchemy models.
    """
    pass


# ==========================================================
# Database Engine
# ==========================================================

engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.DEBUG,
    future=True,
    pool_pre_ping=True,
    pool_recycle=3600
)


# ==========================================================
# Session Factory
# ==========================================================

SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    autocommit=False,
    expire_on_commit=False,
    class_=Session
)


# ==========================================================
# Database Dependency
# ==========================================================

def get_db() -> Generator[Session, None, None]:
    """
    FastAPI database dependency.
    """

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


# ==========================================================
# Create Database Tables
# ==========================================================

def create_database() -> None:
    """
    Create all database tables.
    """

    Base.metadata.create_all(bind=engine)