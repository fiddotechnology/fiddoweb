# Production deployment – FIDDO Technology

Use this checklist to build and deploy the site and WHMCS integration to production.

---

## 1. Pre-deployment

- [ ] **WHMCS** is installed and accessible at `https://fiddotechnology.com/billing` (or your `/billing/` path).

---

## 2. Build

From the `fiddoweb` directory:

```bash
npm ci
npm run build
```

This produces the **`dist/`** folder. Vite copies everything from **`public/`** into `dist/` (including `.htaccess`, `whmcs-proxy.php`, `images/`).

---

## 3. What to upload

Upload to your **document root** (e.g. `public_html`):

| Source | Action |
|--------|--------|
| **Contents of `dist/`** | Upload all files and folders: `index.html`, `.htaccess`, `assets/`, `images/`, `favicon.png`, `logo.png`, `robots.txt`, `whmcs-proxy.php`, etc. |

**Important:** Do **not** delete or overwrite the **`/billing/`** folder (WHMCS). Upload only into the document root; leave `billing/` untouched.

---

## 4. Server requirements

- **PHP** (e.g. 7.4+) for `whmcs-proxy.php` (domain checker) if you use it.
- **Apache** with `mod_rewrite` and `AllowOverride` so `.htaccess` works (HTTPS redirect, SPA routing, headers).
- **HTTPS** – the app and WHMCS should be served over HTTPS.

---

## 5. .htaccess

The repo **`public/.htaccess`** is copied to `dist/` and should be in your document root. It:

- Redirects HTTP → HTTPS (301).
- Sends non-file, non-directory requests to `index.html` (SPA routing).
- Leaves real files (e.g. `whmcs-proxy.php`) to be served by Apache/PHP.
- Adds security headers and caching.

If your WHMCS is in a subdirectory (e.g. `/billing/`), ensure the server or main `.htaccess` does not rewrite that path (e.g. `RewriteCond %{REQUEST_URI} !^/billing/` if you use a single root .htaccess).

---

## 6. Post-deployment checks

- [ ] **Homepage:** `https://fiddotechnology.com` loads and shows the React app.
- [ ] **SPA routing:** Open inner pages (e.g. Contact, Web Design) and refresh – no 404.
- [ ] **HTTPS:** HTTP redirects to HTTPS.
- [ ] **WHMCS:** `https://fiddotechnology.com/billing` (or your URL) opens the client area/store.
- [ ] **Contact page:** “Email us” and “Open support ticket” link to mailto and WHMCS.
- [ ] **Links:** “Order Now” (Web Design, Google Suite, Business Plans), “Transfer Domain,” “Open support ticket,” and “Client area” go to the correct WHMCS pages.

---

## 7. Security

- Keep **WHMCS** and PHP up to date.
- If you use the domain checker or other APIs from the frontend, ensure CORS and any proxy (`whmcs-proxy.php`) are restricted to your domain in production if possible.

---

## 8. Quick reference

| Item | Value |
|------|--------|
| Build output | `fiddoweb/dist/` |
| Document root | Upload `dist/` contents here; keep `/billing/` |
| Contact | Static page: “Email us” (mailto) + “Open support ticket” (WHMCS). No backend. |
| WHMCS base URL | `https://fiddotechnology.com/billing` (used in app when not localhost) |

---

For cPanel step-by-step, see **DEPLOYMENT_CHECKLIST.txt** and **CPANEL_DEPLOYMENT_GUIDE.md**.
