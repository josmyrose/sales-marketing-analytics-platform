import os

from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg2://revenue:revenue@localhost:5432/revenue_intelligence",
)

Base = declarative_base()


def get_engine():
    return create_engine(DATABASE_URL, pool_pre_ping=True)


def get_session_factory():
    return sessionmaker(autocommit=False, autoflush=False, bind=get_engine())


def database_status():
    return {
        "driver": "PostgreSQL",
        "orm": "SQLAlchemy",
        "configured": bool(DATABASE_URL),
    }
