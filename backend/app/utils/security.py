# ============================================================
# WishWave.pk — Security Utilities
# Code generation, JWT, etc.
# ============================================================

import secrets
import string
from datetime import datetime, timedelta
from jose import jwt
from app.config import settings


def generate_security_code() -> str:
    """
    6-char alphanumeric code generate karo
    Confusing chars remove: 0, O, I, 1
    """
    chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
    return "".join(secrets.choice(chars) for _ in range(6))


def generate_wish_id() -> str:
    """
    8-char URL-safe wish ID generate karo
    e.g. "x7k2m9pa"
    """
    return secrets.token_urlsafe(6)[:8].lower()


def verify_security_code(input_code: str, stored_code: str) -> bool:
    """Case-insensitive code compare karo"""
    return input_code.upper().strip() == stored_code.upper().strip()


def get_tonight_midnight() -> datetime:
    """Aaj raat 12:00 AM ka timestamp"""
    tomorrow = datetime.now().replace(
        hour=0, minute=0, second=0, microsecond=0
    ) + timedelta(days=1)
    return tomorrow


def create_access_token(data: dict, expire_minutes: int = 60) -> str:
    """JWT token create karo (payment verification ke liye)"""
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=expire_minutes)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, settings.JWT_SECRET, algorithm="HS256")


def decode_token(token: str) -> dict:
    """JWT decode karo"""
    return jwt.decode(token, settings.JWT_SECRET, algorithms=["HS256"])
