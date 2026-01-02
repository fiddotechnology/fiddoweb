# Quick Start Guide - Contact Form

## ✅ PHP Server is Now Running!

I've started the PHP server for you in a **new PowerShell window**. 

**The server is running at:** `http://localhost:8000`

## How to Use

1. **Keep the PHP server window open** - Don't close it while testing the contact form
2. **Your Vite dev server** should be running on `http://localhost:8080`
3. **Test the contact form** - It should now work!

## If the Server Stops

Run this command in a new terminal:
```powershell
php -S localhost:8000 -t public
```

OR use the npm script:
```bash
npm run php:server
```

## To Stop the Server

- Close the PowerShell window running the PHP server
- OR press `Ctrl+C` in that window

## Verify Server is Running

Check if port 8000 is active:
```powershell
Get-NetTCPConnection -LocalPort 8000
```

## Troubleshooting

**Error: "PHP server not available"**
- Make sure the PHP server window is still open
- Check that port 8000 is not blocked by firewall
- Restart the PHP server: `php -S localhost:8000 -t public`

**Error: "Connection refused"**
- The PHP server stopped. Restart it using the command above.

