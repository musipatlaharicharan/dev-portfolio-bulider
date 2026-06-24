# DevFolio — Start Both Frontend & Backend
# Usage: .\run-dev.ps1

Write-Host "🚀 Starting DevFolio Dev Servers..." -ForegroundColor Cyan
Write-Host ""

# Start Backend
Write-Host "📡 Starting Backend (port 5000)..." -ForegroundColor Yellow
$backend = Start-Process -FilePath "cmd" -ArgumentList "/k cd backend && `"C:\Program Files\nodejs\npm.cmd`" run dev" -PassThru -WindowStyle Normal

Start-Sleep -Seconds 2

# Start Frontend
Write-Host "⚡ Starting Frontend (port 5173)..." -ForegroundColor Green
$frontend = Start-Process -FilePath "cmd" -ArgumentList "/k cd frontend && `"C:\Program Files\nodejs\npm.cmd`" run dev" -PassThru -WindowStyle Normal

Write-Host ""
Write-Host "✅ Both servers started!" -ForegroundColor Green
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "  Backend:  http://localhost:5000" -ForegroundColor Cyan
Write-Host "  Admin:    http://localhost:5173/admin" -ForegroundColor Magenta
Write-Host ""
Write-Host "Press Ctrl+C to stop..." -ForegroundColor Gray

Wait-Process -Id $frontend.Id
