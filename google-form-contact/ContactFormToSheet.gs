/**
 * Google Apps Script: receive contact form submissions and append to a Google Sheet.
 *
 * Setup:
 * 1. Create a new Google Sheet (or use existing). Note its ID from the URL.
 * 2. In the Sheet, add a first row with headers: Name | Email | Phone | Subject | Description | Timestamp
 * 3. Extensions → Apps Script, paste this code, save.
 * 4. Deploy → New deployment → Type: Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web app URL and set it in your site's .env as VITE_GOOGLE_SCRIPT_URL=
 */

var SHEET_ID = ''; // Optional: paste your sheet ID here (from URL). If empty, uses the sheet bound to the script.

var CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function doOptions() {
  return createCorsResponse('');
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = getSheet();
    sheet.appendRow([
      data.name || '',
      data.email || '',
      data.phone || '',
      data.subject || '',
      data.description || '',
      new Date()
    ]);
    return createCorsResponse(JSON.stringify({ success: true }));
  } catch (err) {
    return createCorsResponse(JSON.stringify({
      success: false,
      error: err.message || 'Server error'
    }), 500);
  }
}

function getSheet() {
  if (SHEET_ID) {
    return SpreadsheetApp.openById(SHEET_ID).getSheets()[0];
  }
  return SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
}

function createCorsResponse(body, status) {
  var output = ContentService.createTextOutput(body)
    .setMimeType(ContentService.MimeType.JSON);
  try {
    output = output.setHeaders(CORS_HEADERS);
  } catch (e) { /* some environments may not support setHeaders */ }
  return output;
}
