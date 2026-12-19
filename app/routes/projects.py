"""Project CRUD and dashboard."""

import uuid
from pathlib import Path

from flask import Blueprint, abort, current_app, flash, redirect, render_template, url_for
from flask_login import current_user, login_required
from PIL import Image
from werkzeug.utils import secure_filename

from app.extensions import db
from app.forms.project import ProjectForm
from app.models import Project

bp = Blueprint("projects", __name__)


def _allowed_logo(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in {
        "png",
        "jpg",
        "jpeg",
        "webp",
    }


@bp.route("/dashboard")
@login_required
def dashboard():
    items = Project.query.filter_by(user_id=current_user.id).order_by(Project.updated_at.desc()).all()
    return render_template("projects/dashboard.html", projects=items)


@bp.route("/projects/new", methods=["GET", "POST"])
@login_required
def new_project():
    form = ProjectForm()
    if form.validate_on_submit():
        project = Project(
            user_id=current_user.id,
            name=form.name.data.strip(),
            description=(form.description.data or "").strip() or None,
            brand_book=(form.brand_book.data or "").strip() or None,
        )
        db.session.add(project)
        db.session.flush()

        logo_file = form.logo.data
        if logo_file and logo_file.filename:
            filename = secure_filename(logo_file.filename)
            if not _allowed_logo(filename):
                flash("Formato de logo inválido.", "danger")
                db.session.rollback()
                return render_template("projects/form.html", form=form, title="Novo projeto")

            ext = filename.rsplit(".", 1)[1].lower()
            stored = f"{uuid.uuid4().hex}.{ext}"
            logos_dir = Path(current_app.static_folder) / "uploads" / "logos"
            logos_dir.mkdir(parents=True, exist_ok=True)
            dest = logos_dir / stored
            logo_file.save(dest)
            try:
                with Image.open(dest) as im:
                    im.load()
            except Exception:
                dest.unlink(missing_ok=True)
                flash("Arquivo de imagem inválido.", "danger")
                db.session.rollback()
                return render_template("projects/form.html", form=form, title="Novo projeto")

            project.logo_path = f"uploads/logos/{stored}"

        db.session.commit()

        count = Project.query.filter_by(user_id=current_user.id).count()
        if count == 1:
            flash("Brief criado. Hora de renderizar.", "success")
            return redirect(url_for("creative.create", project_id=project.id))

        flash("Projeto salvo.", "success")
        return redirect(url_for("projects.dashboard"))

    return render_template("projects/form.html", form=form, title="Novo projeto")


@bp.route("/projects/<int:project_id>/edit", methods=["GET", "POST"])
@login_required
def edit_project(project_id: int):
    project = Project.query.filter_by(id=project_id, user_id=current_user.id).first()
    if project is None:
        abort(404)

    form = ProjectForm(obj=project)
    if form.validate_on_submit():
        project.name = form.name.data.strip()
        project.description = (form.description.data or "").strip() or None
        project.brand_book = (form.brand_book.data or "").strip() or None

        logo_file = form.logo.data
        if logo_file and logo_file.filename:
            filename = secure_filename(logo_file.filename)
            if not _allowed_logo(filename):
                flash("Formato de logo inválido.", "danger")
                return render_template("projects/form.html", form=form, title="Editar projeto", project=project)

            ext = filename.rsplit(".", 1)[1].lower()
            stored = f"{uuid.uuid4().hex}.{ext}"
            logos_dir = Path(current_app.static_folder) / "uploads" / "logos"
            dest = logos_dir / stored
            logo_file.save(dest)
            try:
                with Image.open(dest) as im:
                    im.load()
            except Exception:
                dest.unlink(missing_ok=True)
                flash("Arquivo de imagem inválido.", "danger")
                return render_template("projects/form.html", form=form, title="Editar projeto", project=project)

            project.logo_path = f"uploads/logos/{stored}"

        db.session.commit()
        flash("Projeto atualizado.", "success")
        return redirect(url_for("projects.dashboard"))

    return render_template("projects/form.html", form=form, title="Editar projeto", project=project)
