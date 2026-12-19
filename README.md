# AI Video Ad Generator

A web app that turns a short brief into vertical video ads with text-to-video models (Sora 2 and others through kie.ai).

[Leia em português](README.pt-BR.md)

## What it does

- Users create projects and write a creative brief.
- The app sends the brief to a text-to-video model as a background job.
- It polls the provider until the video is ready and shows progress live.
- Each provider sits behind a common `BaseGenerator` interface, so adding a new model means adding one class (`app/services/generator_factory.py`).

## Stack

Python, Flask, SQLAlchemy and Alembic, PostgreSQL (Docker), Jinja2, Tailwind, plus a small in-house design system in `design-system/`.

## Run locally

```bash
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env        # add SECRET_KEY and KIE_API_KEY
docker compose up -d        # Postgres on localhost:5432
export FLASK_APP=wsgi:app
flask db upgrade
flask run
```
