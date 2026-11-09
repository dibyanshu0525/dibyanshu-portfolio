#!/usr/bin/env bash
# Launch both backend and frontend for local development
echo "Starting FastAPI Backend on port 8000..."
(cd backend && uvicorn app.main:app --reload --port 8000) &

echo "Starting Next.js Frontend on port 3000..."
(cd frontend && npm run dev) &

wait
