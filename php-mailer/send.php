<?php
/**
 * Contact form handler – receives JSON POST and sends email via PHPMailer.
 *
 * All credentials and addresses MUST be set via environment variables on the server,
 * or via a .env file in this directory (loaded automatically if present).
 * Do not hardcode them here.
 *
 * Required: CONTACT_TO_EMAIL, SMTP_HOST, SMTP_USER, SMTP_PASS
 * Optional: SMTP_PORT, SMTP_SECURE, CONTACT_FROM_NAME
 *
 * Hostinger Email: use SMTP_HOST=smtp.hostinger.com, SMTP_PORT=587, SMTP_SECURE=tls
 * Gmail: use SMTP_HOST=smtp.gmail.com, SMTP_PORT=587, SMTP_SECURE=tls, and an App Password for SMTP_PASS
 */

// Load .env file if present (e.g. on shared hosting where env vars are not set)
$envFile = __DIR__ . '/.env';
if (is_file($envFile) && is_readable($envFile)) {
  $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
  foreach ($lines as $line) {
    $line = trim($line);
    if ($line === '' || strpos($line, '#') === 0) continue;
    if (strpos($line, '=') !== false) {
      list($key, $val) = explode('=', $line, 2);
      $key = trim($key);
      $val = trim($val, " \t\"'");
      if ($key !== '') putenv("$key=$val");
    }
  }
}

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

$toEmail  = getenv('CONTACT_TO_EMAIL');
$smtpUser = getenv('SMTP_USER');
$smtpPass = getenv('SMTP_PASS');
$smtpHost = getenv('SMTP_HOST');

if (!$toEmail || !$smtpUser || !$smtpPass || !$smtpHost) {
  http_response_code(500);
  echo json_encode(['success' => false, 'error' => 'Failed to send message']);
  exit;
}

$fromName = getenv('CONTACT_FROM_NAME') ?: 'Edike Contact Form';

require __DIR__ . '/vendor/autoload.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

$mail = new PHPMailer(true);

try {
  $mail->isSMTP();
  $mail->Host       = $smtpHost;
  $mail->Port       = (int) (getenv('SMTP_PORT') ?: 587);
  $mail->SMTPAuth   = true;
  $mail->Username   = $smtpUser;
  $mail->Password   = $smtpPass;
  $mail->SMTPSecure = getenv('SMTP_SECURE') ?: PHPMailer::ENCRYPTION_STARTTLS;

  $mail->setFrom($smtpUser, $fromName);
  $mail->addAddress($toEmail);
  $mail->addReplyTo($data['email'], $data['name']);
  $mail->Subject = 'Contact form - ' . ($data['subject'] ?? '');
  $mail->isHTML(true);
  $mail->CharSet = 'UTF-8';

  $name        = htmlspecialchars($data['name'] ?? '', ENT_QUOTES, 'UTF-8');
  $email       = htmlspecialchars($data['email'] ?? '', ENT_QUOTES, 'UTF-8');
  $phone       = htmlspecialchars($data['phone'] ?? '—', ENT_QUOTES, 'UTF-8');
  $subject     = htmlspecialchars($data['subject'] ?? '', ENT_QUOTES, 'UTF-8');
  $description = nl2br(htmlspecialchars($data['description'] ?? '', ENT_QUOTES, 'UTF-8'));

  $dateTime = date('l, F j, Y \a\t g:i A T');

  $primaryGreen = '#2db87b';
  $primaryDark  = '#1e6b4a';
  $bgLight      = '#e8f7f1';
  $bgWhite      = '#ffffff';
  $textDark     = '#1a1a1a';
  $textMuted    = '#5f6b73';

  $mail->Body = '
  <div style="font-family: \'Segoe UI\', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: ' . $bgWhite . ';">
    <div style="background: linear-gradient(135deg, ' . $primaryGreen . ' 0%, ' . $primaryDark . ' 100%); padding: 28px 32px; border-radius: 12px 12px 0 0;">
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: -0.02em;">Edike Contact Us Form</h1>
      <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">New contact form submission</p>
    </div>
    <div style="padding: 24px 32px 32px;">
      <p style="margin: 0 0 20px; color: ' . $textMuted . '; font-size: 13px;">' . $dateTime . '</p>
      <table cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.06);">
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ' . $primaryGreen . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;">Name</th>
          <td style="padding: 14px 18px; background: ' . $bgLight . '; color: ' . $textDark . '; font-size: 15px;">' . $name . '</td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ' . $primaryDark . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;">Email</th>
          <td style="padding: 14px 18px; background: ' . $bgWhite . '; color: ' . $textDark . '; font-size: 15px;"><a href="mailto:' . $email . '" style="color: ' . $primaryGreen . '; text-decoration: none;">' . $email . '</a></td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ' . $primaryGreen . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;">Phone</th>
          <td style="padding: 14px 18px; background: ' . $bgLight . '; color: ' . $textDark . '; font-size: 15px;">' . $phone . '</td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ' . $primaryDark . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em;">Subject</th>
          <td style="padding: 14px 18px; background: ' . $bgWhite . '; color: ' . $textDark . '; font-size: 15px;">' . $subject . '</td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ' . $primaryGreen . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.04em; vertical-align: top;">Message</th>
          <td style="padding: 14px 18px; background: ' . $bgLight . '; color: ' . $textDark . '; font-size: 15px; line-height: 1.5;">' . $description . '</td>
        </tr>
      </table>
    </div>
    <div style="padding: 16px 32px 24px; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; color: ' . $textMuted . '; font-size: 12px;">Edike Africa · School fees shouldn\'t be a hassle</p>
    </div>
  </div>';

  $mail->AltBody = "Edike Contact Form\n" . $dateTime . "\n\nName: " . ($data['name'] ?? '') . "\nEmail: " . ($data['email'] ?? '') . "\nPhone: " . ($data['phone'] ?? '') . "\nSubject: " . ($data['subject'] ?? '') . "\n\nMessage:\n" . ($data['description'] ?? '');

  $mail->send();
  echo json_encode(['success' => true]);
} catch (Exception $e) {
  http_response_code(500);
  echo json_encode(['success' => false, 'error' => 'Failed to send message']);
}
