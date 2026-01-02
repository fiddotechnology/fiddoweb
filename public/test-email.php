<?php
/**
 * Email Test Script
 * Access this file directly in browser to test email sending
 * URL: https://fiddotechnology.com/test-email.php
 */

header('Content-Type: text/html; charset=UTF-8');

// Security: Only allow from localhost or specific IPs in production
// Remove this check for testing, but add it back for production
$allowedIPs = ['127.0.0.1', '::1'];
$clientIP = $_SERVER['REMOTE_ADDR'] ?? '';

echo "<h1>Email Configuration Test</h1>";
echo "<pre>";

// Test 1: PHP mail() function availability
echo "Test 1: Checking mail() function...\n";
if (function_exists('mail')) {
    echo "✓ mail() function is available\n\n";
} else {
    echo "✗ mail() function is NOT available\n\n";
}

// Test 2: Sendmail path
echo "Test 2: Checking sendmail configuration...\n";
$sendmailPath = ini_get('sendmail_path');
if ($sendmailPath) {
    echo "✓ Sendmail path: " . $sendmailPath . "\n\n";
} else {
    echo "⚠ Sendmail path not configured (may use system default)\n\n";
}

// Test 3: SMTP settings
echo "Test 3: SMTP configuration...\n";
$smtpHost = ini_get('SMTP');
$smtpPort = ini_get('smtp_port');
if ($smtpHost) {
    echo "✓ SMTP Host: " . $smtpHost . "\n";
    echo "✓ SMTP Port: " . ($smtpPort ?: 'default') . "\n\n";
} else {
    echo "⚠ SMTP not configured in php.ini (using system mail)\n\n";
}

// Test 4: Test email sending
echo "Test 4: Sending test email...\n";
$to = 'support@fiddotechnology.com';
$subject = 'Email Test from FIDDO Website - ' . date('Y-m-d H:i:s');
$body = "This is a test email from the FIDDO Technology website.\n\n";
$body .= "Server: " . ($_SERVER['SERVER_NAME'] ?? 'Unknown') . "\n";
$body .= "Time: " . date('Y-m-d H:i:s') . "\n";
$body .= "PHP Version: " . phpversion() . "\n";

$headers = [];
$headers[] = 'From: Test Script <noreply@fiddotechnology.com>';
$headers[] = 'Reply-To: noreply@fiddotechnology.com';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'X-Mailer: PHP/' . phpversion();

error_reporting(0);
$result = @mail($to, $subject, $body, implode("\r\n", $headers));
error_reporting(E_ALL);

if ($result) {
    echo "✓ Test email sent successfully!\n";
    echo "  Check inbox at: {$to}\n\n";
} else {
    echo "✗ Test email FAILED to send\n";
    $lastError = error_get_last();
    if ($lastError) {
        echo "  Error: " . $lastError['message'] . "\n\n";
    }
}

// Test 5: File permissions
echo "Test 5: Checking file permissions...\n";
$logFile = __DIR__ . '/contact.log';
if (is_writable(__DIR__)) {
    echo "✓ Directory is writable\n";
} else {
    echo "✗ Directory is NOT writable (cannot create log files)\n";
}

if (file_exists($logFile)) {
    if (is_writable($logFile)) {
        echo "✓ Log file exists and is writable\n";
    } else {
        echo "⚠ Log file exists but is NOT writable\n";
    }
} else {
    echo "⚠ Log file does not exist (will be created on first use)\n";
}

echo "\n";
echo "=== Recommendations ===\n";
echo "1. If mail() failed, contact your hosting provider to enable PHP mail()\n";
echo "2. Check spam/junk folder for test email\n";
echo "3. Ensure 'noreply@fiddotechnology.com' email account exists in cPanel\n";
echo "4. Consider using SMTP for more reliable email delivery\n";
echo "5. Check contact.log file for detailed error messages\n";

echo "</pre>";
?>

