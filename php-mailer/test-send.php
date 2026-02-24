<?php
/**
 * One-off test: send a single email to the given address using the same .env + PHPMailer setup.
 * Run from php-mailer directory: php test-send.php
 *
 * Usage: php test-send.php [email]
 * Default recipient: oludolapoakinbinu@gmail.com
 */

$testTo = $argv[1] ?? 'oludolapoakinbinu@gmail.com';

// Load .env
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

$smtpUser = getenv('SMTP_USER');
$smtpPass = getenv('SMTP_PASS');
$smtpHost = getenv('SMTP_HOST');
$fromName = getenv('CONTACT_FROM_NAME') ?: 'Edike Contact Form';

if (!$smtpUser || !$smtpPass || !$smtpHost) {
  fwrite(STDERR, "Missing SMTP config. Copy .env.example to .env and set SMTP_USER, SMTP_PASS, SMTP_HOST.\n");
  exit(1);
}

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
  $mail->addAddress($testTo);
  $mail->Subject = 'Contact form - Test';
  $mail->isHTML(true);
  $mail->CharSet = 'UTF-8';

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
      <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">Test email</p>
    </div>
    <div style="padding: 24px 32px 32px;">
      <p style="margin: 0 0 20px; color: ' . $textMuted . '; font-size: 13px;">' . $dateTime . '</p>
      <table cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.06);">
        <tr><th style="text-align: left; padding: 14px 18px; background: ' . $primaryGreen . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Name</th><td style="padding: 14px 18px; background: ' . $bgLight . '; color: ' . $textDark . ';">Test User</td></tr>
        <tr><th style="text-align: left; padding: 14px 18px; background: ' . $primaryDark . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Email</th><td style="padding: 14px 18px; background: ' . $bgWhite . '; color: ' . $textDark . ';">test@example.com</td></tr>
        <tr><th style="text-align: left; padding: 14px 18px; background: ' . $primaryGreen . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Subject</th><td style="padding: 14px 18px; background: ' . $bgLight . '; color: ' . $textDark . ';">Test</td></tr>
        <tr><th style="text-align: left; padding: 14px 18px; background: ' . $primaryDark . '; color: #ffffff; font-size: 12px; font-weight: 600; text-transform: uppercase; vertical-align: top;">Message</th><td style="padding: 14px 18px; background: ' . $bgWhite . '; color: ' . $textDark . ';">If you see this, the setup works.</td></tr>
      </table>
    </div>
    <div style="padding: 16px 32px 24px; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; color: ' . $textMuted . '; font-size: 12px;">Edike Africa · School fees shouldn\'t be a hassle</p>
    </div>
  </div>';
  $mail->AltBody = "Edike test email\n" . $dateTime . "\n\nIf you see this, the setup works.";

  $mail->send();
  echo "Test email sent to {$testTo}\n";
  exit(0);
} catch (Exception $e) {
  fwrite(STDERR, "Send failed: " . $mail->ErrorInfo . "\n");
  exit(1);
}
