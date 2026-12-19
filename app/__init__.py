"""Hell Yeah — Flask application factory."""

import os
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, redirect, url_for

from app.config import config_by_name, get_config_name
from app.extensions import csrf, db, login_manager, migrate


def create_app(config_name: str | None = None) -> Flask:
    load_dotenv()
    app = Flask(__name__, static_folder="static", template_folder="templates")

    name = config_name or get_config_name()
    if name == "production" and not os.environ.get("DATABASE_URL"):
        raise ValueError("DATABASE_URL must be set when FLASK_ENV=production")

    app.config.from_object(config_by_name[name])

    _ensure_upload_dirs(app)

    db.init_app(app)
    migrate.init_app(app, db)
    login_manager.init_app(app)
    login_manager.login_view = "auth.login"
    login_manager.login_message_category = "info"
    csrf.init_app(app)

    from app.models import GenerationJob, Project, User  # noqa: F401 — metadata

    @login_manager.user_loader
    def load_user(user_id: str):
        return db.session.get(User, int(user_id))

    from app.routes import auth, creative, jobs, projects

    app.register_blueprint(auth.bp)
    app.register_blueprint(projects.bp)
    app.register_blueprint(creative.bp)
    app.register_blueprint(jobs.bp)

    @app.route("/")
    def index():
        from flask_login import current_user

        if current_user.is_authenticated:
            return redirect(url_for("projects.dashboard"))
        return redirect(url_for("auth.login"))

    return app


def _ensure_upload_dirs(app: Flask) -> None:
    """Create static subdirs for uploads and rendered media."""
    static = Path(app.static_folder or "static")
    for sub in ("uploads/logos", "uploads/refs", "renders"):
        path = static / sub
        path.mkdir(parents=True, exist_ok=True)
