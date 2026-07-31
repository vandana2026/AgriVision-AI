"""
==========================================================
AI Smart Agriculture System
Image Utilities
==========================================================
"""

import io
import os
import uuid
from pathlib import Path
from typing import Optional, Tuple

from fastapi import HTTPException, UploadFile
from PIL import Image

from config import settings


# ==========================================================
# Allowed Extensions
# ==========================================================

ALLOWED_EXTENSIONS = {
    ext.strip().lower()
    for ext in settings.ALLOWED_IMAGE_EXTENSIONS.split(",")
}


# ==========================================================
# Validate Image File
# ==========================================================

def validate_image_file(file: UploadFile) -> None:
    """
    Validate uploaded image extension.
    """

    if file is None:
        raise HTTPException(
            status_code=400,
            detail="No image uploaded."
        )

    if not file.filename:
        raise HTTPException(
            status_code=400,
            detail="Filename is missing."
        )

    extension = (
        Path(file.filename)
        .suffix
        .replace(".", "")
        .lower()
    )

    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(
            status_code=400,
            detail=(
                "Invalid image format. "
                f"Allowed: {', '.join(sorted(ALLOWED_EXTENSIONS))}"
            )
        )


# ==========================================================
# Validate Image (Compatibility)
# ==========================================================

def validate_image(file: UploadFile) -> None:
    """
    Wrapper function.
    """
    validate_image_file(file)


# ==========================================================
# Validate File Size
# ==========================================================

def validate_file_size(size: int) -> None:
    """
    Validate uploaded image size.
    """

    if size > settings.MAX_UPLOAD_SIZE:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Maximum upload size is "
                f"{settings.MAX_UPLOAD_SIZE // (1024*1024)} MB."
            )
        )


# ==========================================================
# Compress Image
# ==========================================================

def compress_image(
    image_bytes: bytes,
    max_size: Tuple[int, int] = (800, 800),
    quality: int = 85
) -> bytes:
    """
    Compress uploaded image.
    """

    try:

        image = Image.open(
            io.BytesIO(image_bytes)
        )

        if image.mode in (
            "RGBA",
            "P"
        ):
            image = image.convert(
                "RGB"
            )

        image.thumbnail(
            max_size,
            Image.Resampling.LANCZOS
        )

        output = io.BytesIO()

        image.save(
            output,
            format="JPEG",
            quality=quality,
            optimize=True
        )

        return output.getvalue()

    except Exception as exc:

        raise HTTPException(
            status_code=400,
            detail=f"Image processing failed: {exc}"
        )


# ==========================================================
# Save Upload Image (Async)
# ==========================================================

async def save_upload_image(
    image: UploadFile,
    folder: Optional[str] = None,
    compress: bool = False
) -> str:
    """
    Save uploaded image.
    """

    validate_image_file(image)

    if folder is None:
        folder = settings.UPLOAD_FOLDER

    os.makedirs(
        folder,
        exist_ok=True
    )

    extension = (
        Path(image.filename)
        .suffix
        .lower()
    )

    if extension == "":
        extension = ".jpg"

    filename = (
        f"{uuid.uuid4().hex}"
        f"{extension}"
    )

    file_path = os.path.join(
        folder,
        filename
    )

    content = await image.read()

    validate_file_size(
        len(content)
    )

    if compress:
        content = compress_image(
            content
        )

    with open(
        file_path,
        "wb"
    ) as file:
        file.write(content)

    return file_path


# ==========================================================
# Save Upload File (Sync)
# ==========================================================

def save_upload_file(
    file: UploadFile,
    folder: Optional[str] = None
) -> str:
    """
    Save upload synchronously.
    """

    validate_image_file(file)

    if folder is None:
        folder = settings.UPLOAD_FOLDER

    os.makedirs(
        folder,
        exist_ok=True
    )

    extension = (
        Path(file.filename)
        .suffix
        .lower()
    )

    if extension == "":
        extension = ".jpg"

    filename = (
        f"{uuid.uuid4().hex}"
        f"{extension}"
    )

    file_path = os.path.join(
        folder,
        filename
    )

    content = file.file.read()

    validate_file_size(
        len(content)
    )

    with open(
        file_path,
        "wb"
    ) as f:
        f.write(content)

    return file_path


# ==========================================================
# Delete File
# ==========================================================

def delete_file(
    file_path: Optional[str]
) -> bool:
    """
    Delete saved image.
    """

    if (
        file_path is None
        or file_path == ""
    ):
        return False

    if os.path.exists(
        file_path
    ):
        os.remove(
            file_path
        )
        return True

    return False


# ==========================================================
# Read Image
# ==========================================================

def read_image(
    file_path: str
) -> Image.Image:
    """
    Read image using Pillow.
    """

    if not os.path.exists(
        file_path
    ):
        raise FileNotFoundError(
            file_path
        )

    return Image.open(
        file_path
    )


# ==========================================================
# Get Image Size
# ==========================================================

def get_image_size(
    file_path: str
) -> Tuple[int, int]:
    """
    Return width and height.
    """

    image = read_image(
        file_path
    )

    return image.size


# ==========================================================
# Check Image Exists
# ==========================================================

def image_exists(
    file_path: str
) -> bool:
    """
    Check image exists.
    """

    return os.path.exists(
        file_path
    )


# ==========================================================
# Supported Extension Check
# ==========================================================

def is_supported_image(
    filename: str
) -> bool:
    """
    Check extension.
    """

    extension = (
        Path(filename)
        .suffix
        .replace(".", "")
        .lower()
    )

    return extension in ALLOWED_EXTENSIONS