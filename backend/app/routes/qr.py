# WishWave.pk — QR Code Generation Route
from fastapi import APIRouter
from fastapi.responses import Response
import qrcode
import io

router = APIRouter()

@router.get("/{wish_id}")
async def generate_qr(wish_id: str):
    """Wish ke liye QR code generate karo"""
    url = f"https://wishwave.pk/wish/{wish_id}"

    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_L,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)

    img = qr.make_image(fill_color="#7C4DFF", back_color="white")
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)

    return Response(content=buf.read(), media_type="image/png")
