"""Application configuration by environment."""

import os


class BaseConfig:
    """Shared configuration loaded from environment variables."""

    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-secret-change-me")
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SQLALCHEMY_ENGINE_OPTIONS = {"pool_pre_ping": True}

    # 20 MB max upload (logo + future reference files)
    MAX_CONTENT_LENGTH = 20 * 1024 * 1024

    KIE_API_KEY = os.environ.get("KIE_API_KEY", "")

    # Default video generation provider for new jobs (see app.services.kie_video_models)
    DEFAULT_VIDEO_PROVIDER = "kie_grok_tv"


class DevelopmentConfig(BaseConfig):
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        "DATABASE_URL",
        "postgresql+psycopg://hellyeah:hellyeah@localhost:5432/hellyeah",
    )


class ProductionConfig(BaseConfig):
    DEBUG = False
    SQLALCHEMY_DATABASE_URI = os.environ.get("DATABASE_URL", "")


config_by_name = {
    "development": DevelopmentConfig,
    "production": ProductionConfig,
}


def get_config_name() -> str:
    return "production" if os.environ.get("FLASK_ENV") == "production" else "development"
