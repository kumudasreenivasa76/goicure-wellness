from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.exceptions import RequestValidationError
from sqlalchemy.exc import SQLAlchemyError
from app.core.config import settings
from app.api import auth, users, programs, applications, organizations, documents, appointments, payments, retreats
from app.middleware.logging import log_requests
from app.middleware.error_handler import (
    validation_exception_handler,
    sqlalchemy_exception_handler,
    general_exception_handler
)

app = FastAPI(
    title=settings.APP_NAME,
    description="Wellspring Wellness Platform API",
    version="1.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Logging Middleware
app.middleware("http")(log_requests)

# Exception Handlers
app.add_exception_handler(RequestValidationError, validation_exception_handler)
app.add_exception_handler(SQLAlchemyError, sqlalchemy_exception_handler)
app.add_exception_handler(Exception, general_exception_handler)

# Routers
app.include_router(auth.router)
app.include_router(users.router)
app.include_router(programs.router)
app.include_router(applications.router)
app.include_router(organizations.router)
app.include_router(documents.router)
app.include_router(appointments.router)
app.include_router(payments.router)
app.include_router(retreats.router)

@app.get("/health")
@app.get("/healthz")
def health():
    return {"status": "ok", "service": "goiretreat-api"}

@app.get("/")
def root():
    return {
        "message": "GoiRetreat Wellness Platform API",
        "version": "1.0.0",
        "docs": "/docs",
        "endpoints": {
            "auth": "/auth",
            "users": "/users",
            "retreats": "/retreats",
            "bookings": "/bookings",
            "organizations": "/organizations"
        }
    }
