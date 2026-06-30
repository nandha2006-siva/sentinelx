import os
import sys
from backend.routes import chatbot
# Ensure backend package resides in PYTHONPATH so that absolute imports work
# regardless of whether uvicorn is started in the workspace root or the backend subdirectory
backend_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(backend_dir)
if parent_dir not in sys.path:
    sys.path.insert(0, parent_dir)

from contextlib import asynccontextmanager
from fastapi import FastAPI, Request, status
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import SQLAlchemyError

from backend.database.connection import engine, Base, SessionLocal
from backend.services.seeder import seed_database
from backend.utils.logging_config import logger

# Import routes
from backend.routes import (
    dashboard,
    complaints,
    investigation,
    network,
    correlation,
    reports,
    alerts,
    settings,
)

# Async lifecycle manager for database creation and seeding
@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Initializing SQLite database tables...")
    try:
        # Create tables
        Base.metadata.create_all(bind=engine)
        logger.info("Database tables initialized successfully.")
        
        # Safe column migrations on startup
        from sqlalchemy import text
        db_mig = SessionLocal()
        try:
            db_mig.execute(text("ALTER TABLE complaints ADD COLUMN evidenceImage TEXT;"))
            db_mig.commit()
            logger.info("Successfully added evidenceImage column to complaints table.")
        except Exception:
            db_mig.rollback()
        try:
            db_mig.execute(text("ALTER TABLE complaints ADD COLUMN aiSummary TEXT;"))
            db_mig.commit()
            logger.info("Successfully added aiSummary column to complaints table.")
        except Exception:
            db_mig.rollback()
        finally:
            db_mig.close()
        
        # Seed database if empty
        db = SessionLocal()
        try:
            seed_database(db)
            logger.info("Database seeding checked/completed.")
        finally:
            db.close()
    except Exception as e:
        logger.critical(f"Failed to initialize/seed database on startup: {str(e)}")
        
    yield
    logger.info("Shutting down SentinelX AI Backend.")

# Initialize FastAPI App
app = FastAPI(
    title="SentinelX AI Backend",
    description="SentinelX AI Threat Intelligence and Fraud Case Management API",
    version="1.0.0",
    lifespan=lifespan
)

# CORS configuration for React frontend
# Matches React's default development server http://localhost:5173
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176",
        "http://localhost:5177",
        "http://localhost:5178",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
        "http://127.0.0.1:5176",
        "http://127.0.0.1:5177",
        "http://127.0.0.1:5178",
    ],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
app.include_router(dashboard.router)
app.include_router(complaints.router)
app.include_router(investigation.router)
app.include_router(chatbot.router)
app.include_router(network.router)
app.include_router(correlation.router)
app.include_router(reports.router)
app.include_router(alerts.router)
app.include_router(settings.router)

# Custom exception handler for database errors
@app.exception_handler(SQLAlchemyError)
async def sqlalchemy_exception_handler(request: Request, exc: SQLAlchemyError):
    logger.error(f"Database error encountered: {str(exc)}")
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "A database integrity or transaction error occurred."}
    )

# Custom global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled server error: {str(exc)}", exc_info=True)
    return JSONResponse(
        status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
        content={"detail": "Internal server error occurred. Please check server logs."}
    )

@app.get("/", tags=["Health"])
def health_check():
    """Health check endpoint to verify service uptime."""
    return {
        "status": "online",
        "service": "SentinelX AI Backend API",
        "version": "1.0.0"
    }
