# 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class IndexFetchResult:
    data: list[list[float]]
    source: str
    is_close_only: bool = False
