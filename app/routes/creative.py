"""Creative generation flow: compose prompt, enqueue job, view progress."""

from uuid import UUID

from flask import Blueprint, abort, current_app, redirect, render_template, request, url_for
from flask_login import current_user, login_required

from app.extensions import db
from app.forms.creative import CreativeForm, RetryJobForm
from app.models import GenerationJob, JobStatus, MediaType, Project
from app.services.kie_video_models import (
    KIE_VIDEO_CHOICES,
    kie_video_label,
    kie_video_provider_keys,
    normalize_default_provider,
)
from app.tasks.generation_task import enqueue

bp = Blueprint("creative", __name__)


@bp.route("/projects/<int:project_id>/create", methods=["GET", "POST"])
@login_required
def create(project_id: int):
    project = Project.query.filter_by(id=project_id, user_id=current_user.id).first()
    if project is None:
        abort(404)

    form = CreativeForm()
    form.provider.choices = list(KIE_VIDEO_CHOICES)
    if request.method == "GET":
        form.provider.data = normalize_default_provider(
            current_app.config.get("DEFAULT_VIDEO_PROVIDER", "kie_grok_tv")
        )

    if form.validate_on_submit():
        provider = form.provider.data
        if provider not in kie_video_provider_keys():
            abort(400)
        job = GenerationJob(
            user_id=current_user.id,
            project_id=project.id,
            media_type=MediaType.VIDEO,
            provider=provider,
            prompt=form.prompt.data.strip(),
            status=JobStatus.PENDING,
        )
        db.session.add(job)
        db.session.commit()
        enqueue(current_app._get_current_object(), job.id)
        return redirect(url_for("creative.job_view", project_id=project_id, job_id=job.id))

    return render_template("creative/create.html", form=form, project=project)


@bp.route("/projects/<int:project_id>/jobs/<uuid:job_id>")
@login_required
def job_view(project_id: int, job_id: UUID):
    project = Project.query.filter_by(id=project_id, user_id=current_user.id).first()
    if project is None:
        abort(404)
    job = GenerationJob.query.filter_by(
        id=job_id, project_id=project.id, user_id=current_user.id
    ).first()
    if job is None:
        abort(404)

    retry_form = RetryJobForm()
    return render_template(
        "creative/job.html",
        project=project,
        job=job,
        retry_form=retry_form,
        video_model_label=kie_video_label(job.provider),
    )


@bp.route("/projects/<int:project_id>/jobs/<uuid:job_id>/retry", methods=["POST"])
@login_required
def retry_job(project_id: int, job_id: UUID):
    form = RetryJobForm()
    if not form.validate_on_submit():
        abort(400)

    project = Project.query.filter_by(id=project_id, user_id=current_user.id).first()
    if project is None:
        abort(404)
    old = GenerationJob.query.filter_by(
        id=job_id, project_id=project.id, user_id=current_user.id
    ).first()
    if old is None:
        abort(404)

    provider = (
        old.provider
        if old.provider in kie_video_provider_keys()
        else normalize_default_provider(
            current_app.config.get("DEFAULT_VIDEO_PROVIDER", "kie_grok_tv")
        )
    )
    job = GenerationJob(
        user_id=current_user.id,
        project_id=project.id,
        media_type=old.media_type,
        provider=provider,
        prompt=old.prompt,
        reference_file_url=old.reference_file_url,
        status=JobStatus.PENDING,
    )
    db.session.add(job)
    db.session.commit()
    enqueue(current_app._get_current_object(), job.id)
    return redirect(url_for("creative.job_view", project_id=project_id, job_id=job.id))
