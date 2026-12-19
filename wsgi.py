"""WSGI entrypoint for Flask CLI and production servers."""

from app import create_app

app = create_app()
