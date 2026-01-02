<?php
// NO whitespace before <?php
// Turn off ALL error output - CRITICAL
error_reporting(0);
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
ini_set('log_errors', '0');
ini_set('html_errors', '0');

// Start output buffering IMMEDIATELY
ob_start();

// Set headers - MUST be before any output
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  ob_end_clean();
  http_response_code(204);
  exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  ob_end_clean();
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit();
}

// Load configuration if exists (buffer any output)
$configFile = __DIR__ . '/contact-config.php';
$config = [];
if (file_exists($configFile)) {
  ob_start();
  try {
    $config = include $configFile;
    if (!is_array($config)) {
      $config = [];
    }
  } catch (Exception $e) {
    $config = [];
  }
  ob_end_clean(); // Discard any output from config file
}

// Default configuration
$method = $config['method'] ?? 'mail';
$to = $config['to_email'] ?? 'support@fiddotechnology.com';

$name = isset($_POST['name']) ? trim($_POST['name']) : '';
$email = isset($_POST['email']) ? trim($_POST['email']) : '';
$message = isset($_POST['message']) ? trim($_POST['message']) : '';

if ($name === '' || $email === '' || $message === '') {
  ob_end_clean();
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Missing required fields']);
  exit();
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
  ob_end_clean();
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Invalid email']);
  exit();
}
$subject = 'New Contact Message from ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8');
$body = "New contact form submission:\n\n";
$body .= "Name: " . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . "\n";
$body .= "Email: " . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . "\n";
$body .= "Message:\n" . htmlspecialchars($message, ENT_QUOTES, 'UTF-8') . "\n";
$body .= "\n---\n";
$body .= "Sent from: " . (isset($_SERVER['HTTP_REFERER']) ? $_SERVER['HTTP_REFERER'] : 'FIDDO Website') . "\n";
$body .= "IP Address: " . (isset($_SERVER['REMOTE_ADDR']) ? $_SERVER['REMOTE_ADDR'] : 'Unknown') . "\n";
$body .= "Date: " . date('Y-m-d H:i:s') . "\n";

// Get From address from config or auto-detect
if ($method === 'smtp' && isset($config['smtp']['from_email'])) {
  $fromAddress = $config['smtp']['from_email'];
  $fromName = $config['smtp']['from_name'] ?? 'FIDDO Technology Contact Form';
} elseif ($method === 'mail' && isset($config['mail']['from_email'])) {
  $fromAddress = $config['mail']['from_email'];
  $fromName = $config['mail']['from_name'] ?? 'FIDDO Technology Contact Form';
} else {
  // Auto-detect from domain
  $host = isset($_SERVER['HTTP_HOST']) ? $_SERVER['HTTP_HOST'] : (isset($_SERVER['SERVER_NAME']) ? $_SERVER['SERVER_NAME'] : 'fiddotechnology.com');
  $domain = preg_replace('/[^A-Za-z0-9\.-]/', '', strtolower($host));
  $domain = preg_replace('/:\d+$/', '', $domain);
  $fromAddress = 'noreply@' . $domain;
  if (!filter_var($fromAddress, FILTER_VALIDATE_EMAIL)) {
    $fromAddress = 'noreply@fiddotechnology.com';
  }
  $fromName = 'FIDDO Technology Contact Form';
}

$replyTo = $config['mail']['reply_to'] ?? $config['smtp']['reply_to'] ?? 'support@fiddotechnology.com';
$sendConfirmation = $config['send_confirmation'] ?? true;
$forceSendOnLocal = !empty($config['force_send_on_local']);

// Build comprehensive headers
$headers = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-Type: text/plain; charset=UTF-8';
$headers[] = 'From: FIDDO Website Contact Form <' . $fromAddress . '>';
$headers[] = 'Reply-To: ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . ' <' . $email . '>';
$headers[] = 'X-Mailer: PHP/' . phpversion();
$headers[] = 'X-Priority: 1';
$headers[] = 'Importance: High';

$headerString = implode("\r\n", $headers);

// Send email based on configured method
$sent = false;
$lastError = '';

// Check if running on localhost - skip actual SMTP for local development
$isLocalhost = (
  isset($_SERVER['HTTP_HOST']) && 
  (strpos($_SERVER['HTTP_HOST'], 'localhost') !== false || 
   strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false ||
   strpos($_SERVER['HTTP_HOST'], ':8000') !== false ||
   strpos($_SERVER['HTTP_HOST'], ':8080') !== false)
);

if ($method === 'smtp' && isset($config['smtp'])) {
  // SMTP method
  $smtp = $config['smtp'];
  
  if ($isLocalhost && !$forceSendOnLocal) {
    // Local development mode - simulate success and log
    $logMessage = "=== LOCAL DEV MODE ===\n";
    $logMessage .= date('Y-m-d H:i:s') . "\n";
    $logMessage .= "From: {$name} <{$email}>\n";
    $logMessage .= "To: {$to}\n";
    $logMessage .= "Subject: {$subject}\n";
    $logMessage .= "Message:\n{$message}\n";
    $logMessage .= "==================\n\n";
    @file_put_contents(__DIR__ . '/contact.log', $logMessage, FILE_APPEND);
    $sent = true;
    $lastError = ''; // Clear any error
  } else {
    // Production mode - use actual SMTP
    if ($isLocalhost && $forceSendOnLocal) {
      @file_put_contents(__DIR__ . '/contact.log',
        date('Y-m-d H:i:s') . " | LOCALHOST OVERRIDE | Forcing SMTP send\n",
        FILE_APPEND
      );
    }
    // Validate SMTP configuration
    if (empty($smtp['host'])) {
      $lastError = 'SMTP host not configured';
    } elseif (empty($smtp['username'])) {
      $lastError = 'SMTP username not configured';
    } elseif (empty($smtp['password']) || $smtp['password'] === 'YOUR_EMAIL_PASSWORD_HERE') {
      $lastError = 'SMTP password not configured';
    } else {
      // Log the attempt
      @file_put_contents(__DIR__ . '/contact.log', 
        date('Y-m-d H:i:s') . " | Starting email send | From: {$name} <{$email}> | To: {$to}\n", 
        FILE_APPEND
      );
      
      // Call SMTP function and capture any errors
      $smtpResult = sendViaSMTP($smtp, $to, $subject, $body, $fromAddress, $fromName, $email, $name);
      
      if (is_array($smtpResult)) {
        // Function returned error details
        $sent = false;
        $lastError = $smtpResult['error'] ?? 'SMTP sending failed';
        @file_put_contents(__DIR__ . '/contact.log', 
          date('Y-m-d H:i:s') . " | Error returned: {$lastError}\n", 
          FILE_APPEND
        );
      } else {
        $sent = $smtpResult;
        if (!$sent) {
          $lastError = 'SMTP sending failed without error message';
          @file_put_contents(__DIR__ . '/contact.log', 
            date('Y-m-d H:i:s') . " | Send returned false\n", 
            FILE_APPEND
          );
        }
      }
    }
  }
} else {
  // PHP mail() method - try multiple approaches
  // Method 1: mail() with envelope sender (best for cPanel)
  $additionalParams = '-f' . $fromAddress;
  error_reporting(0);
  $sent = @mail($to, $subject, $body, $headerString, $additionalParams);
  error_reporting(E_ALL);

  if (!$sent) {
    // Method 2: mail() without envelope sender
    error_reporting(0);
    $sent = @mail($to, $subject, $body, $headerString);
    error_reporting(E_ALL);
    
    if (!$sent) {
      // Method 3: Minimal headers
      $minimalHeaders = 'From: ' . $fromAddress . "\r\n" . 
                       'Reply-To: ' . $email . "\r\n" .
                       'Content-Type: text/plain; charset=UTF-8';
      error_reporting(0);
      $sent = @mail($to, $subject, $body, $minimalHeaders);
      error_reporting(E_ALL);
      if (!$sent) {
        $lastError = 'PHP mail() function failed. Server may not be configured for email sending.';
      }
    }
  }
}

/**
 * Send email via SMTP using socket connection
 * Returns true on success, false on failure, or array with error details
 */
function sendViaSMTP($smtp, $to, $subject, $body, $fromEmail, $fromName, $replyToEmail, $replyToName) {
  $host = $smtp['host'];
  $port = intval($smtp['port'] ?? 465);
  $username = $smtp['username'];
  $password = $smtp['password'];
  $encryption = strtolower($smtp['encryption'] ?? 'ssl');
  
  $logFile = __DIR__ . '/contact.log';
  $logEntry = date('Y-m-d H:i:s') . " | SMTP Attempt | Host: {$host}:{$port} | User: {$username} | Encryption: {$encryption}\n";
  @file_put_contents($logFile, $logEntry, FILE_APPEND);
  
  try {
    // For SSL (port 465), use ssl:// prefix
    // For TLS (port 587), use tcp:// and then STARTTLS
    if ($encryption === 'ssl' && $port == 465) {
      $connectionString = "ssl://{$host}:{$port}";
    } else {
      $connectionString = "tcp://{$host}:{$port}";
    }
    
    // SSL context options
    $contextOptions = [
      'ssl' => [
        'verify_peer' => false,
        'verify_peer_name' => false,
        'allow_self_signed' => true,
        'crypto_method' => STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT | STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT
      ]
    ];
    
    $context = stream_context_create($contextOptions);
    
    $errno = 0;
    $errstr = '';
    $socket = @stream_socket_client(
      $connectionString,
      $errno,
      $errstr,
      20,
      STREAM_CLIENT_CONNECT,
      $context
    );
    
    if (!$socket || !is_resource($socket)) {
      $errorMsg = "Connection Failed | Error: {$errno} - {$errstr} | String: {$connectionString}";
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      return ['error' => "Cannot connect to SMTP server: {$errstr}"];
    }
    
    // Set timeouts
    stream_set_timeout($socket, 20);
    stream_set_blocking($socket, true);
    
    // Read greeting
    $greeting = fgets($socket, 515);
    if (!$greeting) {
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | No greeting from server\n", FILE_APPEND);
      fclose($socket);
      return ['error' => 'No greeting from SMTP server'];
    }
    
    // Send EHLO
    fwrite($socket, "EHLO {$host}\r\n");
    $ehloResponse = '';
    $line = '';
    do {
      $line = fgets($socket, 515);
      $ehloResponse .= $line;
    } while ($line && substr($line, 3, 1) === '-');
    
    if (strpos($ehloResponse, '250') === false) {
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | EHLO Failed: " . trim($ehloResponse) . "\n", FILE_APPEND);
      fclose($socket);
      return ['error' => 'EHLO command failed'];
    }
    
    // For TLS on port 587, start TLS
    if ($encryption === 'tls' && $port == 587) {
      fwrite($socket, "STARTTLS\r\n");
      $tlsResponse = fgets($socket, 515);
      if (strpos($tlsResponse, '220') === false) {
        @file_put_contents($logFile, date('Y-m-d H:i:s') . " | STARTTLS Failed: " . trim($tlsResponse) . "\n", FILE_APPEND);
        fclose($socket);
        return ['error' => 'STARTTLS failed'];
      }
      
      if (!stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
        @file_put_contents($logFile, date('Y-m-d H:i:s') . " | TLS encryption failed\n", FILE_APPEND);
        fclose($socket);
        return ['error' => 'Failed to enable TLS encryption'];
      }
      
      // Send EHLO again after TLS
      fwrite($socket, "EHLO {$host}\r\n");
      do {
        $line = fgets($socket, 515);
      } while ($line && substr($line, 3, 1) === '-');
    }
    
    // Authenticate
    fwrite($socket, "AUTH LOGIN\r\n");
    $authResponse = fgets($socket, 515);
    if (strpos($authResponse, '334') === false) {
      $errorMsg = "AUTH LOGIN failed: " . trim($authResponse);
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      fclose($socket);
      return ['error' => $errorMsg];
    }
    
    // Send username
    fwrite($socket, base64_encode($username) . "\r\n");
    $userResponse = fgets($socket, 515);
    if (strpos($userResponse, '334') === false) {
      $errorMsg = "Username rejected: " . trim($userResponse);
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      fclose($socket);
      return ['error' => $errorMsg];
    }
    
    // Send password
    fwrite($socket, base64_encode($password) . "\r\n");
    $passResponse = fgets($socket, 515);
    if (strpos($passResponse, '235') === false && strpos($passResponse, '250') === false) {
      $errorMsg = "Authentication failed: " . trim($passResponse);
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      fclose($socket);
      return ['error' => 'Authentication failed. Check username and password.'];
    }
    
    @file_put_contents($logFile, date('Y-m-d H:i:s') . " | Authentication successful\n", FILE_APPEND);
    
    // Send email
    fwrite($socket, "MAIL FROM:<{$fromEmail}>\r\n");
    $mailFromResponse = fgets($socket, 515);
    if (strpos($mailFromResponse, '250') === false) {
      $errorMsg = "MAIL FROM failed: " . trim($mailFromResponse);
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      fclose($socket);
      return ['error' => $errorMsg];
    }
    
    fwrite($socket, "RCPT TO:<{$to}>\r\n");
    $rcptResponse = fgets($socket, 515);
    if (strpos($rcptResponse, '250') === false && strpos($rcptResponse, '251') === false) {
      $errorMsg = "RCPT TO failed: " . trim($rcptResponse);
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      fclose($socket);
      return ['error' => $errorMsg];
    }
    
    fwrite($socket, "DATA\r\n");
    $dataResponse = fgets($socket, 515);
    if (strpos($dataResponse, '354') === false) {
      $errorMsg = "DATA command failed: " . trim($dataResponse);
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
      fclose($socket);
      return ['error' => $errorMsg];
    }
    
    // Build and send email with proper encoding
    // Escape dots at start of lines in body (RFC requirement)
    $safeBody = preg_replace('/^\./m', '..', $body);
    
    $emailHeaders = "From: {$fromName} <{$fromEmail}>\r\n";
    $emailHeaders .= "To: {$to}\r\n";
    $emailHeaders .= "Reply-To: {$replyToName} <{$replyToEmail}>\r\n";
    $emailHeaders .= "Subject: {$subject}\r\n";
    $emailHeaders .= "MIME-Version: 1.0\r\n";
    $emailHeaders .= "Content-Type: text/plain; charset=UTF-8\r\n";
    $emailHeaders .= "Content-Transfer-Encoding: 8bit\r\n";
    $emailHeaders .= "Date: " . date('r') . "\r\n";
    $emailHeaders .= "\r\n";
    
    fwrite($socket, $emailHeaders);
    fwrite($socket, $safeBody);
    fwrite($socket, "\r\n.\r\n");
    
    $sendResponse = fgets($socket, 515);
    $success = ($sendResponse && strpos($sendResponse, '250') !== false);
    
    if ($success) {
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | Email sent successfully! Response: " . trim($sendResponse) . "\n", FILE_APPEND);
    } else {
      $errorMsg = "Email send failed. Response: " . ($sendResponse ? trim($sendResponse) : 'No response');
      @file_put_contents($logFile, date('Y-m-d H:i:s') . " | {$errorMsg}\n", FILE_APPEND);
    }
    
    fwrite($socket, "QUIT\r\n");
    fclose($socket);
    
    return $success;
    
  } catch (Exception $e) {
    @file_put_contents($logFile, date('Y-m-d H:i:s') . " | Exception: " . $e->getMessage() . "\n", FILE_APPEND);
    return ['error' => 'SMTP error: ' . $e->getMessage()];
  }
}

// Success response
if ($sent) {
  // Send confirmation email to user if configured (skip on localhost)
  // Do this before sending response to avoid any output issues
  if ($sendConfirmation && !empty($email) && !$isLocalhost) {
    $confirmSubject = "Thank you for contacting FIDDO Technology";
    $confirmBody = "Dear {$name},\n\n";
    $confirmBody .= "Thank you for contacting us. We have received your message and will get back to you shortly.\n\n";
    $confirmBody .= "Your message:\n{$message}\n\n";
    $confirmBody .= "Best regards,\n";
    $confirmBody .= "FIDDO Technology Team\n";
    $confirmBody .= "support@fiddotechnology.com";
    
    if ($method === 'smtp' && isset($config['smtp'])) {
      @sendViaSMTP($config['smtp'], $email, $confirmSubject, $confirmBody, $fromAddress, $fromName, $fromAddress, $fromName);
    }
  }
  
  // Send clean JSON response
  // Clear ALL output buffers completely
  while (ob_get_level() > 0) {
    ob_end_clean();
  }
  
  // Prevent any further output
  @ob_start();
  
  http_response_code(200);
  
  // Ensure JSON header is set
  if (!headers_sent()) {
    header('Content-Type: application/json; charset=UTF-8', true);
  }
  
  // Create response array
  $response = ['ok' => true, 'message' => 'Email sent successfully'];
  
  // Encode to JSON
  $json = json_encode($response);
  if ($json === false || json_last_error() !== JSON_ERROR_NONE) {
    $json = json_encode(['ok' => false, 'error' => 'Response encoding failed']);
  }
  
  // Clear any buffered output before sending JSON
  @ob_end_clean();
  
  // Output only JSON
  echo $json;
  
  // Flush and exit
  if (ob_get_level() > 0) {
    @ob_end_flush();
  }
  
  exit(0);
}

// Error response - only reach here if $sent is false
// Clear ALL output buffers completely
while (ob_get_level() > 0) {
  ob_end_clean();
}

// Prevent any further output
@ob_start();

http_response_code(500);

// Ensure JSON header is set
if (!headers_sent()) {
  header('Content-Type: application/json; charset=UTF-8', true);
}

$errorMsg = $lastError ?: 'Email sending failed. Please contact support@fiddotechnology.com';
$errorResponse = [
  'ok' => false, 
  'error' => $errorMsg
];

// Encode to JSON
$json = json_encode($errorResponse);
if ($json === false || json_last_error() !== JSON_ERROR_NONE) {
  $json = json_encode(['ok' => false, 'error' => 'Internal server error']);
}

// Clear any buffered output before sending JSON
@ob_end_clean();

// Output only JSON
echo $json;

// Flush and exit
if (ob_get_level() > 0) {
  @ob_end_flush();
}

exit(0);