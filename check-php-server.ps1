# Check if PHP server is running correctly
Write-Host "Checking PHP server status..." -ForegroundColor Cyan
Write-Host ""

$port = Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
if ($port) {
    Write-Host "✓ Port 8000 is in use (Process ID: $($port.OwningProcess))" -ForegroundColor Green
} else {
    Write-Host "✗ Port 8000 is NOT in use" -ForegroundColor Red
    Write-Host "  Start PHP server with: php -S localhost:8000 -t public" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Testing PHP server response..." -ForegroundColor Cyan
try {
    $response = Invoke-WebRequest -Uri "http://localhost:8000/contact.php" -Method OPTIONS -ErrorAction Stop
    Write-Host "✓ PHP server is responding" -ForegroundColor Green
    Write-Host "  Status: $($response.StatusCode)" -ForegroundColor Gray
} catch {
    Write-Host "✗ PHP server is not responding correctly" -ForegroundColor Red
    Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Make sure you started the server with:" -ForegroundColor Yellow
    Write-Host "  php -S localhost:8000 -t public" -ForegroundColor White
}

