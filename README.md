# PG_Management

Initial Phase 1 foundation for the PG Management platform.

## Repository layout
- `docs/` - planning and architecture documents
- `db/` - PostgreSQL schema
- `backend/` - Express + TypeScript API scaffold
- `frontend/` - React + Vite UI scaffold

## Quick start
1. Start database
   ```bash
   docker compose up -d db
   ```
2. Backend setup
   ```bash
   cd backend
   npm install
   cp .env.example .env
   npm run dev
   ```
3. Frontend setup
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Initial endpoint
- `GET http://localhost:4000/api/v1/health`
