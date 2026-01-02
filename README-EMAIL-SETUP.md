# Email Setup Instructions

## Fix "Failed to Send" Error

The contact form requires your email password to be configured. Follow these steps:

### Step 1: Edit the Configuration File

1. Open the file: `public/contact-config.php`
2. Find this line:
   ```php
   'password' => 'YOUR_EMAIL_PASSWORD_HERE',
   ```
3. Replace `YOUR_EMAIL_PASSWORD_HERE` with your actual email password
4. Save the file

### Step 2: Verify Settings

Make sure these match your email account:
- `username`: Your email address (currently: support@fiddotechnology.com)
- `password`: Your email password
- `host`: mail.fiddotechnology.com ✓
- `port`: 465 ✓
- `encryption`: ssl ✓

### Step 3: Test

After updating the password, test the contact form again.

### Troubleshooting

If it still fails:
1. Check `public/contact.log` file for detailed error messages
2. Verify your email password is correct
3. Make sure the email account `support@fiddotechnology.com` exists in cPanel
4. Contact your hosting provider if SMTP is blocked

