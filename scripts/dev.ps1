# Launch both backend and frontend on Windows PowerShell
Write-Host "Starting Dibyanshu's Portfolio Development Services..." -ForegroundColor Cyan

Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python -m uvicorn app.main:app --reload --port 8000"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "FastAPI Backend: http://127.0.0.1:8000 (Docs: http://127.0.0.1:8000/docs)" -ForegroundColor Green
Write-Host "Next.js Frontend: http://localhost:3000" -ForegroundColor Green
