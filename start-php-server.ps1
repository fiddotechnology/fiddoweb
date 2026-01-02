# PowerShell script to start PHP development server
Write-Host "Starting PHP development server on http://localhost:8000..." -ForegroundColor Green
Write-Host "Serving from: public directory" -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

# Start PHP server
php -S localhost:8000 -t public

