# 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
from __future__ import annotations

from typing import Any


def to_float(value: Any) -> float | None:
    if value in (None, ""):
        return None
    return float(value)


def to_int(value: Any) -> int | None:
    if value in (None, ""):
        return None
    return int(float(value))


def safe_float(value: Any) -> float | None:
    try:
        return to_float(value)
    except (TypeError, ValueError):
        return None


def safe_int(value: Any) -> int | None:
    try:
        return to_int(value)
    except (TypeError, ValueError):
        return None
