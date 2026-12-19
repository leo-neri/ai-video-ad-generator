"""Background generation runner (threading now, Celery-ready interface)."""

from __future__ import annotations

import threading
import time
import uuid
from pathlib import Path

import requests
from flask import Flask

from app.extensions import db
from app.models import GenerationJob, JobStatus
from app.services.generator_factory import get_generator


def enqueue(app: Flask, job_id: uuid.UUID) -> None:
    """Start async generation. Swap implementation for Celery without changing callers."""
    thread = threading.Thread(
        target=_run_job,
        args=(app, job_id),
        daemon=True,
        name=f"generation-{job_id}",
    )
    thread.start()


def _run_job(app: Flask, job_id: uuid.UUID) -> None:
    with app.app_context():
        job = db.session.get(GenerationJob, job_id)
        if job is None or job.status != JobStatus.PENDING:
            return

        api_key = app.config.get("KIE_API_KEY", "")
        try:
            generator = get_generator(job.provider, api_key=api_key)
        except Exception as exc:  # noqa: BLE001
            job.status = JobStatus.FAILED
            job.error_message = str(exc)
            db.session.commit()
            return

        try:
            task_id = generator.submit(job.prompt)
        except Exception as exc:  # noqa: BLE001
            job.status = JobStatus.FAILED
            job.error_message = str(exc)
            db.session.commit()
            return

        job.provider_task_id = task_id
        job.status = JobStatus.PROCESSING
        db.session.commit()

        delays = [5, 5, 10, 10, 15, 15, 20, 30, 30]
        idx = 0
        deadline = time.monotonic() + 15 * 60

        while time.monotonic() < deadline:
            time.sleep(delays[min(idx, len(delays) - 1)])
            idx += 1

            db.session.expire_all()
            job = db.session.get(GenerationJob, job_id)
            if job is None or not job.provider_task_id:
                return

            try:
                result = generator.poll(job.provider_task_id)
            except Exception as exc:  # noqa: BLE001
                job.status = JobStatus.FAILED
                job.error_message = f"Erro ao consultar status: {exc}"
                db.session.commit()
                return

            if result.status == JobStatus.PROCESSING and result.error_message:
                if "Rate limit" in result.error_message or "429" in result.error_message:
                    continue

            if result.status == JobStatus.DONE and result.output_url:
                local_url = _download_video(app, job_id, result.output_url)
                if local_url:
                    job.output_url = local_url
                    job.status = JobStatus.DONE
                    job.error_message = None
                else:
                    job.status = JobStatus.FAILED
                    job.error_message = "Falha ao baixar o vídeo gerado."
                db.session.commit()
                return

            if result.status == JobStatus.FAILED:
                job.status = JobStatus.FAILED
                job.error_message = result.error_message or "Falha na geração."
                db.session.commit()
                return

        job.status = JobStatus.FAILED
        job.error_message = "Tempo limite da geração. Tente de novo."
        db.session.commit()


def _download_video(app: Flask, job_id: uuid.UUID, remote_url: str) -> str | None:
    """Persist remote file under static/renders; return public URL path."""
    try:
        response = requests.get(remote_url, stream=True, timeout=300)
        response.raise_for_status()
        rel_path = f"renders/{job_id}.mp4"
        dest = Path(app.static_folder or "static") / rel_path
        dest.parent.mkdir(parents=True, exist_ok=True)
        with dest.open("wb") as outfile:
            for chunk in response.iter_content(chunk_size=256 * 1024):
                if chunk:
                    outfile.write(chunk)
        return f"/static/{rel_path}"
    except Exception:
        return None
