# SceneShift Monorepo

This repo contains both frontend (React) and backend (Express).

## Frontend (React - Vercel)
- In `/frontend`
- Deploy to Vercel by selecting the `frontend` folder
- Env var: `REACT_APP_API_URL` must point to backend URL

## Backend (Express - Railway)
- In `/backend`
- Deploy to Railway by selecting the `backend` folder
- Requires env var: `REMOVE_BG_KEY` (from remove.bg API)

## Development
1. Start backend: `cd backend && npm install && npm start`
2. Start frontend: `cd frontend && npm install && npm start`
3. Ensure `REACT_APP_API_URL` is set in frontend `.env` to backend URL (e.g., http://localhost:4000)

