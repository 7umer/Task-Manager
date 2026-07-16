# TaskFlow Frontend (React + Vite + Tailwind)

## Local Setup

```bash
npm install
copy .env.example .env.development   # Windows
# cp .env.example .env.development   # macOS/Linux
npm run dev
```

Runs at `http://127.0.0.1:5173`. Make sure the backend is running at the URL
configured in `VITE_API_URL` (defaults to `http://127.0.0.1:8000/api`).

## Build

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

## Deploying (Vercel example)

1. Push the `frontend/` folder to GitHub.
2. Import the repo into vercel.com, set the **Root Directory** to `frontend`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add environment variable `VITE_API_URL` = your deployed backend URL + `/api` (e.g. `https://taskflow-api.onrender.com/api`).
5. Deploy.

Netlify works the same way: build command `npm run build`, publish directory `dist`, same `VITE_API_URL` env var.

## What's Inside

- `src/api/` — axios client with automatic JWT refresh on 401
- `src/context/AuthContext.jsx` — register/login/logout state, stored in `localStorage`
- `src/pages/` — Login, Register, Dashboard
- `src/components/` — Navbar, TaskCard, TaskFormModal, ProtectedRoute, Spinner
