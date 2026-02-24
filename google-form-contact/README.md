# Connect Contact Form to Google Sheet

The contact form can send submissions to a **Google Sheet** via a small Google Apps Script web app (no Google Form needed). Responses appear as rows in the sheet.

## 1. Create a Google Sheet

- Go to [Google Sheets](https://sheets.google.com) and create a new spreadsheet.
- In the first row, add headers: **Name** | **Email** | **Phone** | **Subject** | **Description** | **Timestamp**
- (Optional) Copy the Sheet ID from the URL: `https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit`

## 2. Add the script

- In the sheet: **Extensions → Apps Script**
- Delete any sample code and paste in the contents of `ContactFormToSheet.gs`
- If you use a separate sheet (not the one bound to the script), set `SHEET_ID` at the top of the script to your sheet ID string
- **File → Save**, give the project a name (e.g. "Contact Form")

## 3. Deploy as web app

- **Deploy → New deployment**
- Click the gear icon, choose **Web app**
- **Description:** e.g. "Contact form"
- **Execute as:** Me (your account)
- **Who has access:** Anyone
- Click **Deploy**, authorize the app if prompted, then **Copy** the web app URL (looks like `https://script.google.com/macros/s/.../exec`)

## 4. Wire it to the site

- In the project root (e.g. `edike-parent-pay`), create or edit `.env`:
  ```env
  VITE_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
  ```
- Replace the URL with your copied web app URL.
- Rebuild the site (`npm run build`). The contact form will POST to this URL and show a thank-you message on success.

## CORS

The script sets CORS headers so the browser can call it from your domain. If you still see CORS errors, try deploying again with **Who has access: Anyone** and ensure the URL ends with `/exec`.

## Optional: Use a Google Form instead

If you prefer a **Google Form** (and don’t need submissions to stay on your site):

1. Create a Google Form with the same fields (name, email, phone, subject, description).
2. Get the form’s pre-fill URL (Form → Get pre-filled link) or the form’s response sheet.
3. You could then redirect users to the form with query params to pre-fill fields, or link to the form from the contact page. The current setup uses the script + sheet so submissions happen on your site and data goes to a sheet.
