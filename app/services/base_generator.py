"""Abstract base for media generators (video, image, multiple providers)."""

from __future__ import annotations

from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Any

from app.models.enums import JobStatus, MediaType


@dataclass
class GenerationResult:
    """Outcome of a poll or synchronous generation step."""

    provider_task_id: str
    status: JobStatus
    output_url: str | None = None
    error_message: str | None = None


class BaseGenerator(ABC):
    """Provider-agnostic contract: submit async task, then poll until terminal state."""

    media_type: MediaType
    provider_key: str

    @abstractmethod
    def submit(self, prompt: str, **kwargs: Any) -> str:
        """Start remote generation; return provider task id."""

    @abstractmethod
    def poll(self, provider_task_id: str) -> GenerationResult:
        """Fetch current status and optional output URL from provider."""
