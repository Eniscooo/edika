# Deploy Edike Contact API to Vercel

This folder is a **standalone Vercel serverless API** that handles the contact form and sends email via [Resend](https://resend.com). Use it when the PHP mailer on Host Africa keeps returning 500.

---

## 1. Resend setup

1. Sign up at [resend.com](https://resend.com).
2. Create an API key: **API Keys** → **Create API Key**.
3. (Optional) Add your domain in Resend so you can send from `notification@edike.africa`. Until then you can send from `onboarding@resend.dev` (Resend’s test domain).

---

## 2. Deploy to Vercel (browser)

1. Push this repo (edike-parent-pay) to GitHub.
2. Go to [vercel.com](https://vercel.com) → **Add New** → **Project** → import your repo.
3. Set **Root Directory** to **`edike-contact-api`** (Edit → type or choose the folder). This makes Vercel deploy only this API.
4. Add **Environment Variables**:
   - `RESEND_API_KEY` = your Resend API key
   - `CONTACT_TO_EMAIL` = `support@edike.africa`
   - (Optional) `CONTACT_FROM_EMAIL` = e.g. `Edike Contact <onboarding@resend.dev>`
5. Click **Deploy**. Your API URL will be `https://your-project.vercel.app/api/contact`.

---

## 2b. Deploy via CLI (alternative)

From the **edike-parent-pay** folder:

```bash
cd edike-contact-api
npm install
vercel
```

Then add the same environment variables in the Vercel dashboard and redeploy.

---

## 3. Point the website to this API

In **edike-parent-pay/.env**:

```env
VITE_CONTACT_FORM_URL=https://your-project-name.vercel.app/api/contact
```

Rebuild and redeploy the frontend (e.g. `npm run build` then upload to Host Africa). The contact form will POST to Vercel.

---

## Summary

| Step | Action |
|------|--------|
| 1 | Create Resend account and API key |
| 2 | In Vercel: import repo, set Root Directory to **edike-contact-api**, add env vars, deploy |
| 3 | Set `VITE_CONTACT_FORM_URL` in **edike-parent-pay/.env** to your Vercel `/api/contact` URL |
| 4 | Rebuild and redeploy the main site |

You can remove or stop using the `php-mailer` folder on Host Africa for the contact form once this is working.
