# Contact Form Setup

## Development Setup

The contact form requires a PHP server to be running alongside the Vite dev server.

### Option 1: Run Both Servers Manually (Recommended)

**Terminal 1 - Vite Dev Server:**
```bash
npm run dev
```
This starts the React app on http://localhost:8080

**Terminal 2 - PHP Server:**
```bash
npm run php:server
```
OR
```bash
php -S localhost:8000 -t public
```
This starts the PHP server on http://localhost:8000

### Option 2: Run Both Servers Together (Requires concurrently)

First install concurrently:
```bash
npm install --save-dev concurrently
```

Then run:
```bash
npm run dev:full
```

### Option 3: Use PowerShell Script

Run the PowerShell script:
```powershell
.\start-php-server.ps1
```

## Troubleshooting

### Error: "PHP server not available"

This means the PHP server on port 8000 is not running. 

**Solution:**
1. Open a new terminal/command prompt
2. Navigate to the project directory
3. Run: `php -S localhost:8000 -t public`
4. Keep that terminal open while testing the contact form

### Check if PHP server is running:

```powershell
# Check if port 8000 is in use
Get-NetTCPConnection -LocalPort 8000 -ErrorAction SilentlyContinue
```

### Stop PHP servers:

If you need to stop all PHP servers:
```powershell
Get-Process php | Stop-Process
```

## Production

In production (cPanel), the PHP files will be served directly by Apache. No separate PHP server is needed.

