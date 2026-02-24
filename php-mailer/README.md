# Contact form – PHP Mailer backend

The contact form on the site POSTs JSON to this script, which sends an email via PHPMailer.

## 1. Install dependencies

On the server (or locally) where this folder is deployed:

```bash
cd php-mailer
composer install
```

## 2. Configure

Set environment variables (or edit `send.php` defaults):

| Variable           | Description |
|--------------------|-------------|
| `CONTACT_TO_EMAIL` | Email address that receives contact messages (default: support@edike.africa) |
| `CONTACT_FROM_NAME`| Name used in the "From" header (optional) |
| `SMTP_HOST`        | SMTP server (e.g. smtp.gmail.com). If not set, PHP `mail()` is used |
| `SMTP_PORT`        | SMTP port (default 587) |
| `SMTP_USER`        | SMTP username |
| `SMTP_PASS`        | SMTP password |
| `SMTP_SECURE`      | e.g. `tls` or `ssl` (optional) |

Example with Gmail SMTP:

- Enable "App passwords" for your Google account and use that as `SMTP_PASS`.
- `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_USER=your@gmail.com`, `SMTP_PASS=app-password`.

## 3. Deploy

- Upload the `php-mailer` folder to your host (e.g. `https://edike.africa/php-mailer/send.php`).
- Ensure the web server runs PHP and can read `vendor/` (e.g. don't expose `vendor` via a public URL).

## 4. Wire the frontend

In the React app's `.env`:

```env
VITE_CONTACT_FORM_URL=https://edike.africa/php-mailer/send.php
```

Rebuild the site so the contact form uses this URL.

## Request format

POST body (JSON):

- `name` (string)
- `email` (string)
- `phone` (string, optional)
- `subject` (string)
- `description` (string)

Response: `{ "success": true }` or `{ "success": false, "error": "..." }`.
