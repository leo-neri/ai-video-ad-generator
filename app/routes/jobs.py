"""JSON endpoints for async job status (polling)."""

from uuid import UUID

from flask import Blueprint, abort, jsonify
from flask_login import current_user, login_required

from app.models import GenerationJob

bp = Blueprint("jobs", __name__)


@bp.route("/jobs/<uuid:job_id>/status")
@login_required
def job_status(job_id: UUID):
    job = GenerationJob.query.filter_by(id=job_id, user_id=current_user.id).first()
    if job is None:
        abort(404)
    return jsonify(
        {
            "status": job.status.value,
            "output_url": job.output_url,
            "error_message": job.error_message,
        }
    )
