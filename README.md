# GigFlow — Smart Leads Dashboard

Full-stack lead management dashboard built with the MERN stack (TypeScript, Express, MongoDB, React, Tailwind).

## Features

- JWT authentication (register, login, protected routes)
- Lead CRUD with RBAC (Admin sees all leads; Sales sees own leads only)
- Combined filters: status, source, search (name/email), sort (latest/oldest)
- Backend pagination (10 per page) with metadata
- Debounced search (300ms)
- CSV export with active filters
- HashiCorp-inspired dark UI (charcoal surfaces, product-accent badges)
- Docker Compose for local full-stack run

## Tech Stack

| Layer | Stack |
|-------|-------|
| Frontend | React 19, Vite, TypeScript, Tailwind CSS v4, TanStack Query, React Hook Form, Zod |
| Backend | Node.js, Express, TypeScript, Mongoose, JWT, bcrypt, Zod |
| Database | MongoDB |

## Prerequisites

- Node.js 20+
- MongoDB 7+ (local or Docker)
- Docker & Docker Compose (optional)

## Quick Start (Development)

### 1. Clone and install

```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 2. Environment

Copy `.env.example` to `backend/.env` and adjust values. The frontend uses `frontend/.env` with `VITE_API_URL=/api/v1` (proxied to the API in dev).

### 3. Start MongoDB

```bash
docker run -d -p 27017:27017 --name gigflow-mongo mongo:7
```

### 4. Seed admin user

```bash
npm run seed --prefix backend
```

Default admin: `admin@gigflow.com` / `Admin@12345`

### 5. Run dev servers

```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- Health: http://localhost:5000/api/v1/health

## Docker Compose

```bash
docker compose up --build
```

- App: http://localhost:3000
- API (direct): http://localhost:5000

After containers are up, seed the admin inside the API container:

```bash
docker compose exec api node dist/scripts/seedAdmin.js
```

(Or run seed locally against `mongodb://localhost:27017/gigflow`.)

## Project Structure

```
├── backend/          # Express API
├── frontend/         # React SPA
├── docker-compose.yml
├── API.md            # API reference
└── README.md
```

## Deployment (Documented)

1. **MongoDB Atlas** — create a cluster and get `MONGODB_URI`.
2. **Backend (Render / Railway)** — deploy `backend/`, set env vars from `.env.example`, run seed once.
3. **Frontend (Vercel / Netlify)** — deploy `frontend/` with `VITE_API_URL` pointing to your API `/api/v1`.
4. Set `FRONTEND_URL` on the API to your frontend origin for CORS.

## Security Notes

- JWT is stored in `localStorage` (standard SPA pattern; be aware of XSS risk in production).
- Use a strong `JWT_SECRET` (32+ characters) in production.
- Never commit `.env` files.

## License

MIT
