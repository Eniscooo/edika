import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

function setCors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Content-Type', 'application/json');
}

export default async function handler(req, res) {
  setCors(res);

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method not allowed' });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'Edike Contact <onboarding@resend.dev>';
  if (!process.env.RESEND_API_KEY || !toEmail) {
    return res.status(503).json({ success: false, error: 'Contact form is not configured.' });
  }

  const data = req.body || {};
  if (!data.name || !data.email || !data.subject || !data.description) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }

  const name = String(data.name).trim();
  const email = String(data.email).trim();
  const subject = String(data.subject).trim();
  const description = String(data.description).trim();
  const phone = (data.phone && String(data.phone).trim()) || '—';

  if (!name || !email || !subject || !description) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }

  const primaryGreen = '#2db87b';
  const primaryDark = '#1e6b4a';
  const bgLight = '#e8f7f1';
  const bgWhite = '#ffffff';
  const textDark = '#1a1a1a';
  const textMuted = '#5f6b73';
  const dateTime = new Date().toLocaleString('en-NG', { dateStyle: 'full', timeStyle: 'short' });
  const safe = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const descHtml = String(description).replace(/\n/g, '<br>').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const html = `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background: ${bgWhite};">
    <div style="background: linear-gradient(135deg, ${primaryGreen} 0%, ${primaryDark} 100%); padding: 28px 32px; border-radius: 12px 12px 0 0;">
      <h1 style="margin: 0; color: #ffffff; font-size: 24px; font-weight: 700;">Edike Contact Us Form</h1>
      <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">New contact form submission</p>
    </div>
    <div style="padding: 24px 32px 32px;">
      <p style="margin: 0 0 20px; color: ${textMuted}; font-size: 13px;">${safe(dateTime)}</p>
      <table cellpadding="0" cellspacing="0" style="width: 100%; border-collapse: collapse; border-radius: 10px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.06);">
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ${primaryGreen}; color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Name</th>
          <td style="padding: 14px 18px; background: ${bgLight}; color: ${textDark}; font-size: 15px;">${safe(name)}</td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ${primaryDark}; color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Email</th>
          <td style="padding: 14px 18px; background: ${bgWhite}; color: ${textDark}; font-size: 15px;"><a href="mailto:${safe(email)}" style="color: ${primaryGreen}; text-decoration: none;">${safe(email)}</a></td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ${primaryGreen}; color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Phone</th>
          <td style="padding: 14px 18px; background: ${bgLight}; color: ${textDark}; font-size: 15px;">${safe(phone)}</td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ${primaryDark}; color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;">Subject</th>
          <td style="padding: 14px 18px; background: ${bgWhite}; color: ${textDark}; font-size: 15px;">${safe(subject)}</td>
        </tr>
        <tr>
          <th style="text-align: left; padding: 14px 18px; background: ${primaryGreen}; color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase; vertical-align: top;">Message</th>
          <td style="padding: 14px 18px; background: ${bgLight}; color: ${textDark}; font-size: 15px; line-height: 1.5;">${descHtml}</td>
        </tr>
      </table>
    </div>
    <div style="padding: 16px 32px 24px; border-top: 1px solid #e5e7eb;">
      <p style="margin: 0; color: ${textMuted}; font-size: 12px;">Edike Africa · School fees shouldn't be a hassle</p>
    </div>
  </div>`;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `Contact form - ${subject}`,
      html,
    });

    if (error) {
      console.error('[Edike contact API] Resend error:', error);
      return res.status(500).json({ success: false, error: 'Failed to send message' });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('[Edike contact API] Error:', err);
    return res.status(500).json({ success: false, error: 'Something went wrong. Please try again later.' });
  }
}
