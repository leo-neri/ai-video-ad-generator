"""Resolve concrete generator implementation by provider string."""

from app.services.base_generator import BaseGenerator
from app.services.kie_generator import KieGrokImagineTextToVideoGenerator, KieSora2Generator

_REGISTRY: dict[str, type[BaseGenerator]] = {
    "kie_grok_tv": KieGrokImagineTextToVideoGenerator,
    "kie_sora2": KieSora2Generator,
}


def get_generator(provider: str, api_key: str | None = None) -> BaseGenerator:
    """Return configured generator for the given provider key."""
    cls = _REGISTRY.get(provider)
    if cls is None:
        raise ValueError(f"Unknown generator provider: {provider}")
    return cls(api_key=api_key)
