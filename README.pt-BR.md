# Hell Yeah

Plataforma web para gerar vídeos de conversão (fase 1: **kie.ai** + Sora 2 text-to-video). Stack: **Flask**, **PostgreSQL**, **Jinja2**, **Tailwind Play CDN** + design system em `design-system/`.

## Requisitos

- Python 3.10+
- **Docker** (Engine + Compose v2) — para subir **PostgreSQL 16** em desenvolvimento e produção local, como no plano.

## Instalar Docker (Ubuntu / Debian / WSL)

Se `docker` não existir no PATH, rode **no seu terminal** (exige senha de `sudo` uma vez — não dá para automatizar daqui):

```bash
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2
sudo service docker start
# opcional: rodar compose sem sudo após relogar
sudo usermod -aG docker "$USER"
```

Verifique:

```bash
docker compose version
```

No **WSL2**, se preferir interface gráfica, use [Docker Desktop for Windows](https://docs.docker.com/desktop/wsl/) com integração na sua distro — aí o CLI `docker` vem do Desktop.

## Setup

```bash
python3 -m venv .venv
source .venv/bin/activate   # Linux / macOS
pip install -r requirements.txt

cp .env.example .env
# Edite .env: SECRET_KEY, KIE_API_KEY (DATABASE_URL já bate com o compose)
```

### Banco — PostgreSQL via Docker

```bash
docker compose up -d
```

Isso sobe Postgres em `localhost:5432` com usuário/senha/db `hellyeah` (veja [`docker-compose.yml`](docker-compose.yml)).

### Migrações

```bash
export FLASK_APP=wsgi:app
flask db upgrade
```

Se você apagou `migrations/` e precisa recriar do zero (já existe revisão inicial no repo):

```bash
flask db init      # só na primeira vez do projeto
flask db migrate -m "init"
flask db upgrade
```

## Rodar

```bash
source .venv/bin/activate
export FLASK_APP=wsgi:app
flask run --debug
```

Abra `http://127.0.0.1:5000` — login, crie um brief (projeto), depois **Novo render** com o prompt. O job roda em **thread** em background; a UI faz **polling** em `/jobs/<id>/status` a cada 3s. O vídeo final é baixado para `app/static/renders/<job_id>.mp4` (URLs da KIE expiram).

## Estrutura

- `app/` — factory `create_app`, blueprints (`auth`, `projects`, `creative`, `jobs`), models, forms, services (`kie_generator` + factory), `tasks/generation_task.py` (enqueue Celery-ready).
- `docs/external/kie-api/` — referência da API KIE copiada no repo.
- `design-system/` — tokens e marca Hell Yeah.

## Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `SECRET_KEY` | Chave da sessão / CSRF |
| `DATABASE_URL` | URI SQLAlchemy **PostgreSQL** (padrão alinhado ao `docker-compose.yml`) |
| `KIE_API_KEY` | Bearer token da [kie.ai](https://kie.ai/api-key) |
| `FLASK_ENV` | `development` (default) ou `production` |

## Licença

Proprietary / seu uso interno.
