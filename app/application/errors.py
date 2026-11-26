# free signals: https://194-242-56-10.sslip.io/m/gh
from __future__ import annotations


class InvalidRequestError(ValueError):
    """A use case rejected otherwise well-formed user input."""


class RemoteDataUnavailable(RuntimeError):
    """The configured collector could not return a current observation."""
