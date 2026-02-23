# ============================================================
# WishWave.pk — FastAPI Backend Entry Point
# ============================================================
from dotenv import load_dotenv
import os

load_dotenv()

print("GEMINI KEY:", os.getenv("GEMINI_API_KEY"))


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.routes import wishes, ai, payments, upload, group, qr
from app.config import settings
from app.routes.ai import router as ai_router


# ============================================================
# APP INITIALIZATION
# ============================================================

app = FastAPI(
    title="WishWave.pk API",
    description="Pakistan's first AI-powered birthday wish platform",
    version="1.0.1",
    docs_url="/docs" if settings.DEBUG else None,
    redoc_url="/redoc" if settings.DEBUG else None,
)

# ============================================================
# CORS MIDDLEWARE
# ============================================================

origins = [
    settings.FRONTEND_URL,
    "http://localhost:3000",
    "https://wishwave.pk",
    "https://www.wishwave.pk",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=list(set(origins)),  # duplicate avoid
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============================================================
# ROUTES
# ============================================================

app.include_router(wishes.router,   prefix="/api/wishes",   tags=["Wishes"])
app.include_router(ai_router, prefix="/api/ai", tags=["AI"])
app.include_router(payments.router, prefix="/api/payments", tags=["Payments"])
app.include_router(upload.router,   prefix="/api/upload",   tags=["Upload"])
app.include_router(group.router,    prefix="/api/group",    tags=["Group"])
app.include_router(qr.router,       prefix="/api/qr",       tags=["QR Code"])

# ============================================================
# HEALTH CHECK (Railway / Docker Monitoring)
# ============================================================

@app.get("/health", tags=["System"])
async def health_check():
    return {
        "status": "ok",
        "service": "WishWave.pk API",
        "version": "1.0.1",
        "environment": settings.ENVIRONMENT,
    }

# ============================================================
# ROOT ENDPOINT
# ============================================================

@app.get("/", tags=["System"])
async def root():
    return {
        "message": "WishWave.pk API — Birthday surprises jo dil choo jayein 💜",
        "docs": "/docs" if settings.DEBUG else "disabled in production",
    }

# ============================================================
# GLOBAL EXCEPTION HANDLER (Production Safe Errors)
# ============================================================

@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    return JSONResponse(
        status_code=500,
        content={
            "error": "Internal Server Error",
            "detail": str(exc) if settings.DEBUG else "Something went wrong",
        },
    )