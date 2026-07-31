"""
==========================================================
AI Smart Agriculture System
CSV Utilities
==========================================================
"""

import csv
import io
from pathlib import Path
from typing import Any, Dict, List, Sequence


# ==========================================================
# Export Dictionary List to CSV
# ==========================================================

def export_to_csv(
    data: List[Dict[str, Any]]
) -> bytes:
    """
    Convert list of dictionaries into CSV bytes.
    """

    if not data:
        return b""

    buffer = io.StringIO()

    writer = csv.DictWriter(
        buffer,
        fieldnames=data[0].keys()
    )

    writer.writeheader()
    writer.writerows(data)

    return buffer.getvalue().encode("utf-8")


# ==========================================================
# Save CSV File
# ==========================================================

def save_csv(
    file_path: str,
    data: List[Dict[str, Any]]
) -> str:
    """
    Save dictionary list to CSV file.
    """

    path = Path(file_path)

    path.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    with open(
        path,
        "w",
        newline="",
        encoding="utf-8"
    ) as csv_file:

        writer = csv.DictWriter(
            csv_file,
            fieldnames=data[0].keys() if data else []
        )

        if data:
            writer.writeheader()
            writer.writerows(data)

    return str(path)


# ==========================================================
# Read CSV File
# ==========================================================

def read_csv(
    file_path: str
) -> List[Dict[str, str]]:
    """
    Read CSV file.
    """

    path = Path(file_path)

    if not path.exists():
        return []

    with open(
        path,
        "r",
        encoding="utf-8"
    ) as csv_file:

        reader = csv.DictReader(csv_file)

        return list(reader)


# ==========================================================
# Append Row
# ==========================================================

def append_csv_row(
    file_path: str,
    row: Dict[str, Any]
) -> None:
    """
    Append one row to CSV.
    """

    path = Path(file_path)

    path.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    file_exists = path.exists()

    with open(
        path,
        "a",
        newline="",
        encoding="utf-8"
    ) as csv_file:

        writer = csv.DictWriter(
            csv_file,
            fieldnames=row.keys()
        )

        if not file_exists:
            writer.writeheader()

        writer.writerow(row)


# ==========================================================
# CSV From Table
# ==========================================================

def table_to_csv(
    headers: Sequence[str],
    rows: Sequence[Sequence[Any]]
) -> bytes:
    """
    Convert table into CSV bytes.
    """

    buffer = io.StringIO()

    writer = csv.writer(buffer)

    writer.writerow(headers)

    for row in rows:
        writer.writerow(row)

    return buffer.getvalue().encode("utf-8")


# ==========================================================
# CSV String
# ==========================================================

def csv_to_string(
    data: List[Dict[str, Any]]
) -> str:
    """
    Convert data to CSV string.
    """

    return export_to_csv(data).decode("utf-8")


# ==========================================================
# Delete CSV
# ==========================================================

def delete_csv(
    file_path: str
) -> bool:
    """
    Delete CSV file.
    """

    path = Path(file_path)

    if path.exists():
        path.unlink()
        return True

    return False


# ==========================================================
# Check CSV Exists
# ==========================================================

def csv_exists(
    file_path: str
) -> bool:
    """
    Check if CSV exists.
    """

    return Path(file_path).exists()


# ==========================================================
# CSV Row Count
# ==========================================================

def csv_row_count(
    file_path: str
) -> int:
    """
    Return total number of rows.
    """

    rows = read_csv(file_path)

    return len(rows)