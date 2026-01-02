<?php
/**
 * WHMCS API Proxy for Domain Checking
 * This proxy handles CORS and forwards requests to WHMCS feeds
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit();
}

$whmcsBaseUrl = 'https://fiddotechnology.com/billing';
$action = $_GET['action'] ?? '';

if ($action === 'domaincheck') {
  // Domain availability check
  $domain = $_POST['domain'] ?? '';
  $tlds = $_POST['tlds'] ?? '';
  
  if (empty($domain)) {
    http_response_code(400);
    echo json_encode(['error' => 'Domain name is required']);
    exit();
  }
  
  $url = $whmcsBaseUrl . '/feeds/domainchecker.php';
  $data = ['domain' => $domain];
  if (!empty($tlds)) {
    $data['tlds'] = $tlds;
  }
  
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_POST, true);
  curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($data));
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
  curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
  curl_setopt($ch, CURLOPT_TIMEOUT, 10);
  
  $response = curl_exec($ch);
  $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  
  if ($httpCode === 200 && $response) {
    echo $response;
  } else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to check domain availability']);
  }
  
} elseif ($action === 'domainpricing') {
  // Domain pricing
  $url = $whmcsBaseUrl . '/feeds/domainpricing.php';
  
  $ch = curl_init();
  curl_setopt($ch, CURLOPT_URL, $url);
  curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
  curl_setopt($ch, CURLOPT_FOLLOWLOCATION, true);
  curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, true);
  curl_setopt($ch, CURLOPT_TIMEOUT, 10);
  
  $response = curl_exec($ch);
  $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  
  if ($httpCode === 200 && $response) {
    echo $response;
  } else {
    http_response_code(500);
    echo json_encode(['error' => 'Failed to fetch domain pricing']);
  }
  
} else {
  http_response_code(400);
  echo json_encode(['error' => 'Invalid action']);
}

