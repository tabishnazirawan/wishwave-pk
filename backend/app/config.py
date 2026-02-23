# ============================================================
# WishWave.pk — Backend Configuration
# ============================================================

from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    # ===== Supabase =====
    SUPABASE_URL: str
    SUPABASE_SERVICE_KEY: str

    # ===== AI APIs =====
    ANTHROPIC_API_KEY: str
    GEMINI_API_KEY: str

    # ===== Cloudinary =====
    CLOUDINARY_CLOUD_NAME: str = ""
    CLOUDINARY_API_KEY: str = ""
    CLOUDINARY_API_SECRET: str = ""

    # ===== Email =====
    RESEND_API_KEY: str = ""

    # ===== JazzCash =====
    JAZZCASH_MERCHANT_ID: str = ""
    JAZZCASH_PASSWORD: str = ""
    JAZZCASH_INTEGRITY_SALT: str = ""
    JAZZCASH_SANDBOX: bool = True

    # ===== App Settings =====
    FRONTEND_URL: str = "http://localhost:3000"
    JWT_SECRET: str = "change-this-in-production-please"
    ENVIRONMENT: str = "development"
    DEBUG: bool = True  # ✅ Missing tha — add kar diya

    # ===== Rate Limiting =====
    FREE_WISHES_PER_IP_PER_DAY: int = 1
    MAX_PHOTOS_PER_WISH: int = 10
    MAX_PHOTO_SIZE_KB: int = 500

    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()