"""KIE.ai — text-to-video integrations (Sora 2, Grok Imagine)."""

from __future__ import annotations

import json
import logging
from typing import Any

import requests

from app.models.enums import JobStatus, MediaType
from app.services.base_generator import BaseGenerator, GenerationResult

logger = logging.getLogger(__name__)

KIE_BASE = "https://api.kie.ai"
CREATE_TASK_PATH = "/api/v1/jobs/createTask"
RECORD_INFO_PATH = "/api/v1/jobs/recordInfo"


class KieVideoJobBase(BaseGenerator):
    """Shared createTask / recordInfo flow for KIE video models."""

    media_type = MediaType.VIDEO
    provider_key: str = ""

    def __init__(self, api_key: str | None = None) -> None:
        self._api_key = (api_key or "").strip()
        if not self._api_key:
            raise ValueError("KIE_API_KEY is not configured")

    def _headers(self) -> dict[str, str]:
        return {
            "Authorization": f"Bearer {self._api_key}",
            "Content-Type": "application/json",
        }

    def poll(self, provider_task_id: str) -> GenerationResult:
        url = f"{KIE_BASE}{RECORD_INFO_PATH}"
        resp = requests.get(
            url,
            headers=self._headers(),
            params={"taskId": provider_task_id},
            timeout=60,
        )
        return self._parse_record(resp, provider_task_id)

    def _post_create_task(self, payload: dict[str, Any]) -> str:
        url = f"{KIE_BASE}{CREATE_TASK_PATH}"
        resp = requests.post(url, headers=self._headers(), json=payload, timeout=120)
        return self._parse_task_id(resp)

    def _parse_task_id(self, resp: requests.Response) -> str:
        try:
            body = resp.json()
        except ValueError:
            body = {}

        code = body.get("code")
        msg = body.get("msg") or resp.text or "Erro desconhecido"

        if resp.status_code == 401 or code == 401:
            raise RuntimeError("KIE: credenciais inválidas (401).")
        if resp.status_code == 402 or code == 402:
            raise RuntimeError("KIE: créditos insuficientes (402).")
        if resp.status_code == 429 or code == 429:
            raise RuntimeError("KIE: limite de taxa — tente de novo em instantes (429).")

        if code != 200:
            raise RuntimeError(f"KIE createTask falhou ({code}): {msg}")

        data = body.get("data") or {}
        task_id = data.get("taskId")
        if not task_id:
            raise RuntimeError(f"KIE createTask sem taskId: {body}")
        return str(task_id)

    def _parse_record(self, resp: requests.Response, task_id: str) -> GenerationResult:
        if resp.status_code >= 500:
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.PROCESSING,
                error_message="Servidor KIE temporariamente indisponível.",
            )

        try:
            body = resp.json()
        except ValueError:
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.PROCESSING,
                error_message="Resposta inválida da KIE.",
            )

        outer_code = body.get("code")
        msg = body.get("msg") or ""

        if outer_code == 401 or resp.status_code == 401:
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.FAILED,
                error_message="KIE: não autorizado (401).",
            )
        if outer_code == 404:
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.FAILED,
                error_message="KIE: tarefa não encontrada (404).",
            )
        if outer_code == 422:
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.FAILED,
                error_message=msg or "KIE: registro indisponível (422).",
            )
        if outer_code == 429 or resp.status_code == 429:
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.PROCESSING,
                error_message="Rate limit — aguardando.",
            )

        if outer_code not in (200, None):
            if outer_code == 501:
                return GenerationResult(
                    provider_task_id=task_id,
                    status=JobStatus.FAILED,
                    error_message=msg or "Geração falhou (501).",
                )
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.FAILED,
                error_message=f"KIE erro {outer_code}: {msg}",
            )

        data = body.get("data")
        if not isinstance(data, dict):
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.PROCESSING,
                error_message=None,
            )

        state = (data.get("state") or "").lower()
        fail_msg = (data.get("failMsg") or "").strip()

        if state == "success":
            video_url = _extract_video_url(data)
            if not video_url:
                logger.warning("KIE success without video URL: %s", data)
                return GenerationResult(
                    provider_task_id=task_id,
                    status=JobStatus.FAILED,
                    error_message="KIE retornou sucesso sem URL de vídeo.",
                )
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.DONE,
                output_url=video_url,
            )

        if state == "fail":
            return GenerationResult(
                provider_task_id=task_id,
                status=JobStatus.FAILED,
                error_message=fail_msg or "Geração falhou na KIE.",
            )

        return GenerationResult(provider_task_id=task_id, status=JobStatus.PROCESSING)


def _extract_video_url(data: dict[str, Any]) -> str | None:
    raw = data.get("resultJson")
    if not raw:
        return None
    try:
        parsed = json.loads(raw) if isinstance(raw, str) else raw
    except json.JSONDecodeError:
        return None
    urls = parsed.get("resultUrls") if isinstance(parsed, dict) else None
    if isinstance(urls, list) and urls:
        return str(urls[0])
    return None


class KieSora2Generator(KieVideoJobBase):
    """Text-to-video via model `sora-2-text-to-video`."""

    provider_key = "kie_sora2"

    def submit(
        self,
        prompt: str,
        *,
        aspect_ratio: str = "portrait",
        n_frames: str = "10",
        remove_watermark: bool = True,
        upload_method: str = "s3",
        **kwargs: Any,
    ) -> str:
        payload = {
            "model": "sora-2-text-to-video",
            "input": {
                "prompt": prompt,
                "aspect_ratio": aspect_ratio,
                "n_frames": n_frames,
                "remove_watermark": remove_watermark,
                "upload_method": upload_method,
            },
        }
        return self._post_create_task(payload)


class KieGrokImagineTextToVideoGenerator(KieVideoJobBase):
    """Text-to-video via model `grok-imagine/text-to-video`."""

    provider_key = "kie_grok_tv"

    def submit(
        self,
        prompt: str,
        *,
        aspect_ratio: str = "2:3",
        mode: str = "normal",
        duration: int = 6,
        resolution: str = "480p",
        nsfw_checker: bool = False,
        **kwargs: Any,
    ) -> str:
        payload = {
            "model": "grok-imagine/text-to-video",
            "input": {
                "prompt": prompt,
                "aspect_ratio": aspect_ratio,
                "mode": mode,
                "duration": str(duration),
                "resolution": resolution,
                "nsfw_checker": nsfw_checker,
            },
        }
        return self._post_create_task(payload)
