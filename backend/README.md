# TaskFlow Backend (Django + DRF)

## Local Setup

```bash
python -m venv venv
venv\Scripts\activate            # Windows PowerShell
# source venv/bin/activate       # macOS/Linux

pip install -r requirements.txt
copy .env.example .env           # Windows
# cp .env.example .env           # macOS/Linux

python manage.py migrate
python manage.py createsuperuser # optional
python manage.py runserver
```

Runs at `http://127.0.0.1:8000`. Health check: `GET /api/`.

By default this uses **SQLite** with zero configuration. To use PostgreSQL,
set `DATABASE_URL` in `.env`, e.g.:

```
DATABASE_URL=postgres://postgres:yourpassword@localhost:5432/taskmanager
```

## Environment Variables (`.env`)

| Variable              | Description                                  | Default              |
|------------------------|-----------------------------------------------|-----------------------|
| SECRET_KEY             | Django secret key                             | dev key (change it!) |
| DEBUG                  | Debug mode                                    | True                  |
| ALLOWED_HOSTS          | Comma-separated hosts                         | 127.0.0.1,localhost   |
| DATABASE_URL           | Postgres connection string (blank = SQLite)  | (blank)                |
| CORS_ALLOWED_ORIGINS   | Comma-separated frontend origins              | localhost:5173         |

## Deploying (Render example)

1. Push this `backend/` folder to a GitHub repo (or the repo root — adjust the root directory in Render).
2. Create a new **Web Service** on [render.com](https://render.com), connect the repo.
3. Build Command: `./build.sh`
4. Start Command: `gunicorn core.wsgi`
5. Add a **PostgreSQL** instance on Render (free tier) and copy its Internal Database URL into the `DATABASE_URL` environment variable on the web service.
6. Set `SECRET_KEY`, `DEBUG=False`, `ALLOWED_HOSTS=<your-app>.onrender.com`, and `CORS_ALLOWED_ORIGINS=<your-frontend-url>` as env vars.
7. Deploy. Render sets `RENDER_EXTERNAL_HOSTNAME` automatically, which `settings.py` already whitelists.

Railway works the same way: set the same env vars, use `gunicorn core.wsgi` as the start command, and add a Postgres plugin.

## Running Tests / Manual API Checks

```bash
python manage.py check
python manage.py test          # if you add tests
```

Or hit the endpoints directly with curl/Postman — see the root `README.md` for the full endpoint table.
