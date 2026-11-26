# free signals: https://194-242-56-10.sslip.io/m/gh
"""Compatibility entry point for the shared native index chart transport."""
from app.infra.market_data.index_chart import IndexChartClient


class VixIntradayClient(IndexChartClient):
    def history(self, interval, start, end):
        return super().history("US_VIX", interval, start, end)
