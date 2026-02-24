# Contact form – PHP Mailer backend

The contact form on the site POSTs JSON to this script, which sends an email via PHPMailer. **Credentials and addresses are read only from server environment variables** – they are never in the frontend or in this repo, so they cannot be seen in the browser console or by inspecting the app.

## 1. Install dependencies

On the server (or locally) where this folder is deployed:

```bash
cd php-mailer
composer install
```

## 2. Configure (server only)

Use **Gmail SMTP**. Google requires an **App Password** (not your normal Gmail password):

1. Use a Gmail account for sending (e.g. notification@edike.africa if it’s a Gmail address, or any Gmail you control).
2. Turn on 2-Step Verification: [Google Account → Security](https://myaccount.google.com/security).
3. Create an App Password: Security → 2-Step Verification → App passwords → generate one for “Mail”.
4. Put that 16-character password in `SMTP_PASS` (no spaces).

| Variable           | Description | Gmail value |
|--------------------|-------------|-------------|
| `CONTACT_TO_EMAIL` | Where contact messages are delivered | `support@edike.africa` |
| `CONTACT_FROM_NAME`| "From" display name | `Edike Contact Form` |
| `SMTP_HOST`        | Outgoing server | **`smtp.gmail.com`** |
| `SMTP_PORT`        | Submission port | **`587`** |
| `SMTP_SECURE`      | Encryption | **`tls`** |
| `SMTP_USER`        | Full Gmail address | `your@gmail.com` |
| `SMTP_PASS`        | Gmail **App Password** (16 chars) | *(set only on the server)* |

Set these **on the server** (env vars or a `.env` file in `php-mailer/` that is **not** committed to git). Copy `.env.example` to `.env` and fill in the Gmail address and App Password. Emails are sent **to** `CONTACT_TO_EMAIL` and **from** `SMTP_USER`; replies go to the submitter’s email.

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
