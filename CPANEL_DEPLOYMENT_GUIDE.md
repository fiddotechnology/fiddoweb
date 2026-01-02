# 🚀 FIDDO TECHNOLOGY - cPanel Deployment Guide

## 📋 Prerequisites
- cPanel hosting account
- FTP/SFTP access or cPanel File Manager access
- Domain pointed to your cPanel hosting

---

## 🔧 Step-by-Step Deployment Instructions

### Method 1: Using cPanel File Manager (Recommended)

#### Step 1: Access cPanel
1. Log in to your cPanel account
2. Navigate to **File Manager**
3. Go to the `public_html` directory

#### Step 2: Backup Existing Files (If Any)
1. If you have existing files, create a backup folder:
   - Create new folder: `backup_[current_date]`
   - Move all existing files to this folder

#### Step 3: Clear public_html
1. Delete all files in `public_html` (except backups and `billing` folder)
2. **IMPORTANT:** Keep the `/billing/` folder if it exists (WHMCS installation)

#### Step 4: Upload Website Files
1. Navigate to your computer: `C:\Users\KCT\Pictures\Camera Roll\websi\fiddotech-nexus-main\dist\`
2. In cPanel File Manager, click **Upload** button
3. Upload ALL files from the `dist` folder:
   - `index.html`
   - `.htaccess` (security and routing configuration)
   - `favicon.png`
   - `logo.png`
   - `logowe.png`
   - `frd.png`
   - `placeholder.svg`
   - `robots.txt`
   - `_headers` (if exists)
   - `/assets/` folder (contains CSS and JS)
   - `/images/` folder (if exists)

#### Step 5: Set Correct Permissions
1. Select all uploaded files
2. Right-click → **Change Permissions**
3. Set the following:
   - Files: `644` (rw-r--r--)
   - Folders: `755` (rwxr-xr-x)
   - `.htaccess`: `644`

#### Step 6: Verify .htaccess File
1. Make sure `.htaccess` is visible (show hidden files in File Manager)
2. If not visible, enable "Show Hidden Files" in File Manager settings
3. Verify the `.htaccess` file is in the root of `public_html`

---

### Method 2: Using FTP/SFTP (FileZilla, WinSCP, etc.)

#### Step 1: Connect to Your Server
1. Open your FTP client (FileZilla recommended)
2. Enter your FTP credentials:
   - Host: `ftp.yourdomain.com` or your server IP
   - Username: Your cPanel username
   - Password: Your cPanel password
   - Port: `21` (FTP) or `22` (SFTP)

#### Step 2: Navigate to public_html
1. In the remote site panel, navigate to `/public_html/`
2. **Keep the `/billing/` folder** (don't delete it)

#### Step 3: Upload Files
1. Local folder: `C:\Users\KCT\Pictures\Camera Roll\websi\fiddotech-nexus-main\dist\`
2. Drag and drop all files from `dist` to `public_html`
3. Make sure to upload:
   - All files in the root
   - The entire `/assets/` folder
   - The `.htaccess` file (enable "Show hidden files" in FileZilla)

#### Step 4: Set Permissions
Right-click each file/folder and set permissions:
- Files: `644`
- Folders: `755`

---

## ✅ Post-Deployment Checklist

### 1. Test the Website
- [ ] Visit `https://fiddotechnology.com` (or your domain)
- [ ] Test all menu links (Hosting, Domains, Services, About, Contact)
- [ ] Test internal pages:
  - [ ] Web Hosting page
  - [ ] Email Hosting page
  - [ ] Domain Registration
  - [ ] Domain Transfer
  - [ ] Web Design
  - [ ] Cyber Security
  - [ ] System Development
  - [ ] Mobile Apps
  - [ ] Home Automation
  - [ ] About Us
  - [ ] Contact

### 2. Verify Routing
- [ ] Refresh any page - should not show 404 error
- [ ] Back/forward browser buttons work correctly
- [ ] Direct URL access works (e.g., `/about`, `/contact`)

### 3. Check SSL Certificate
- [ ] Website loads with `https://`
- [ ] No SSL warnings in browser
- [ ] If needed, install free SSL in cPanel:
  1. Go to cPanel → **SSL/TLS Status**
  2. Click **Run AutoSSL**

### 4. Test WHMCS Integration
- [ ] Click "Client Area" button → Should go to `/billing/`
- [ ] Hosting plan "Order Now" buttons work
- [ ] Email hosting "Buy Now" buttons work

### 5. Test WhatsApp Widget
- [ ] WhatsApp button appears in bottom right
- [ ] Clicking opens WhatsApp with correct number: +252614797654

### 6. Mobile Responsiveness
- [ ] Test on mobile device or browser dev tools
- [ ] Menu works on mobile
- [ ] All sections display correctly

---

## 🔐 Security Verification

### Check Security Headers
1. Visit: https://securityheaders.com
2. Enter your domain: `fiddotechnology.com`
3. Should see good security ratings

### Verify .htaccess Working
1. Try accessing: `yourdomain.com/test` (non-existent page)
2. Should redirect to homepage, not show 404

---

## 🐛 Troubleshooting

### Issue 1: 404 Error on Page Refresh
**Solution:** Make sure `.htaccess` file is uploaded and in the correct location
```bash
# Check .htaccess exists
ls -la public_html/.htaccess
```

### Issue 2: CSS/JS Not Loading
**Solution:** 
1. Clear browser cache (Ctrl + Shift + R)
2. Check if `/assets/` folder uploaded correctly
3. Verify file permissions (644 for files, 755 for folders)

### Issue 3: Images Not Showing
**Solution:**
1. Check if image files are in `public_html/`
2. Verify image paths in code
3. Check file names (case-sensitive on Linux servers)

### Issue 4: HTTPS Not Working
**Solution:**
1. Install SSL certificate in cPanel
2. Wait 10-15 minutes for SSL to propagate
3. Clear browser cache

### Issue 5: Billing/WHMCS Not Accessible
**Solution:**
1. Make sure `/billing/` folder wasn't deleted
2. Check `.htaccess` has exception for `/billing/`:
```apache
RewriteCond %{REQUEST_URI} !^/billing/
```

---

## 📁 File Structure in public_html

After deployment, your structure should look like:
```
public_html/
├── .htaccess               ← Routing & security
├── index.html              ← Main HTML file
├── favicon.png             ← Browser icon
├── logo.png                ← Main logo
├── logowe.png              ← White logo (footer)
├── frd.png                 ← Additional image
├── placeholder.svg         ← Placeholder image
├── robots.txt              ← SEO configuration
├── assets/                 ← CSS & JavaScript
│   ├── index-[hash].css
│   └── index-[hash].js
├── images/                 ← Image assets (if exists)
└── billing/                ← WHMCS (keep this!)
    └── [WHMCS files]
```

---

## 🔄 Future Updates

### To Update the Website:
1. Make changes locally
2. Run: `npm run build`
3. Upload new files from `dist/` to `public_html/`
4. **Don't delete** the `billing` folder
5. Clear browser cache to see changes

---

## 📞 Support

If you encounter any issues:
- Email: support@fiddotechnology.com
- Phone: +252 61 479 7656 / +252 61 479 7654
- WhatsApp: +252 61 479 7654

---

## ✨ Production Optimization Tips

### 1. Enable Cloudflare (Recommended)
- Free CDN and security
- Faster page loads worldwide
- DDoS protection

### 2. Monitor Website
- Set up Google Analytics
- Use Google Search Console
- Monitor uptime with UptimeRobot

### 3. Regular Backups
- Use cPanel backup feature
- Schedule weekly backups
- Store backups off-server

---

**🎉 Congratulations! Your website is now live!**

Visit: https://fiddotechnology.com


