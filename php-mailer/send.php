<?php
/**
 * Contact form handler – receives JSON POST and sends email via PHPMailer.
 *
 * Configure via environment variables or edit the defaults below:
 *   CONTACT_TO_EMAIL   – address that receives the messages (required)
 *   CONTACT_FROM_NAME  – sender name in the "From" header (optional)
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_SECURE – for SMTP (optional; if not set, uses PHP mail())
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(204);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['success' => false, 'error' => 'Method not allowed']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data || !isset($data['name'], $data['email'], $data['subject'], $data['description'])) {
  http_response_code(400);
  echo json_encode(['success' => false, 'error' => 'Missing required fields']);
  exit;
}

$toEmail   = getenv('CONTACT_TO_EMAIL') ?: 'support@edike.africa';
$fromName  = getenv('CONTACT_FROM_NAME') ?: 'Edike Contact Form';
$useSmtp   = getenv('SMTP_HOST') && getenv('SMTP_USER');

require __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

try {
  if ($useSmtp) {
    $mail->isSMTP();
    $mail->Host       = getenv('SMTP_HOST');
    $mail->Port       = (int) (getenv('SMTP_PORT') ?: 587);
    $mail->SMTPAuth   = true;
    $mail->Username   = getenv('SMTP_USER');
    $mail->Password   = getenv('SMTP_PASS');
    $mail->SMTPSecure = getenv('SMTP_SECURE') ?: PHPMailer::ENCRYPTION_STARTTLS;
  }

  $mail->setFrom($data['email'], $data['name']);
  $mail->addAddress($toEmail);
  $mail->addReplyTo($data['email'], $data['name']);
  $mail->Subject = '[Edike Contact] ' . $data['subject'];
  $mail->isHTML(false);
  $body = "Name: " . ($data['name'] ?? '') . "\n";
  $body .= "Email: " . ($data['email'] ?? '') . "\n";
  $body .= "Phone: " . ($data['phone'] ?? '') . "\n";
  $body .= "Subject: " . ($data['subject'] ?? '') . "\n\n";
  $body .= "Message:\n" . ($data['description'] ?? '');
  $mail->Body = $body;

  $mail->send();
  echo json_encode(['success' => true]);
} catch (Exception $e) {
  http_response_code(500);
  echo json_encode(['success' => false, 'error' => 'Failed to send message']);
}
