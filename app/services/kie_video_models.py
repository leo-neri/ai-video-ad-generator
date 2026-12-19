"""KIE text-to-video models exposed in the UI (single source of truth)."""

from __future__ import annotations

# (provider_key stored on GenerationJob.provider, label for dropdown / job page)
KIE_VIDEO_CHOICES: list[tuple[str, str]] = [
    ("kie_grok_tv", "Grok Imagine (text-to-video)"),
    ("kie_sora2", "Sora 2 (text-to-video)"),
]

# Max prompt length per provider (from KIE docs)
PROMPT_MAX_BY_PROVIDER: dict[str, int] = {
    "kie_grok_tv": 5000,
    "kie_sora2": 10000,
}


def kie_video_provider_keys() -> frozenset[str]:
    return frozenset(key for key, _ in KIE_VIDEO_CHOICES)


def kie_video_label(provider: str) -> str:
    return dict(KIE_VIDEO_CHOICES).get(provider, provider)


def prompt_max_for_provider(provider: str | None) -> int:
    if not provider:
        return 10000
    return PROMPT_MAX_BY_PROVIDER.get(provider, 10000)


def normalize_default_provider(configured: str) -> str:
    """Return configured key if registered, else first catalog entry."""
    keys = kie_video_provider_keys()
    if configured in keys:
        return configured
    return KIE_VIDEO_CHOICES[0][0]
