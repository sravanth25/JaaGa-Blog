/**
 * JaaGa — Property tax lead capture (Google Apps Script)
 *
 * Paste this whole file into the Google Sheet's Apps Script editor
 * (Extensions → Apps Script), then Deploy → New deployment → Web app:
 *   Execute as: Me
 *   Who has access: Anyone
 * Copy the Web app URL and give it to the developer.
 *
 * Each form submission from blog.jaaga.ai adds one row to the "Leads" tab
 * and sends an email alert to ALERT_EMAIL.
 */

const SHEET_NAME = 'Leads';
const ALERT_EMAIL = 'social@jaaga.ai';
const HEADERS = [
  'Submitted at (IST)', 'Name', 'Mobile', 'Email', 'Corporation',
  'House / door number', 'Owner name on record', 'PTIN', 'Locality',
  'Source', 'Page', 'Status', 'Notes'
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const sheet = getSheet_();
    const submittedAt = Utilities.formatDate(new Date(), 'Asia/Kolkata', 'yyyy-MM-dd HH:mm:ss');
    const row = [
      submittedAt,
      safe_(data.name),
      "'" + String(data.mobile || '').replace(/[^\d+]/g, '').slice(0, 15),  // text, keeps leading +
      safe_(data.email),
      safe_(data.corporation),
      safe_(data.houseNumber),
      safe_(data.ownerName),
      data.ptin ? "'" + String(data.ptin).replace(/[^\w-]/g, '').slice(0, 20) : '',
      safe_(data.locality),
      safe_(data.source),
      safe_(data.page),
      'New',
      ''
    ];
    sheet.appendRow(row);
    sendAlert_(row);
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  // Use the "Leads" tab if present, otherwise the first tab.
  const sheet = ss.getSheetByName(SHEET_NAME) || ss.getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Stop spreadsheet formulas being injected through form fields.
function safe_(value) {
  const s = String(value == null ? '' : value).slice(0, 300);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function sendAlert_(row) {
  if (!ALERT_EMAIL) return;
  const lines = HEADERS.slice(0, 11).map(function (h, i) {
    return h + ': ' + String(row[i]).replace(/^'/, '');
  });
  MailApp.sendEmail(
    ALERT_EMAIL,
    'New property tax request: ' + String(row[1]) + ' (' + String(row[4]) + ')',
    lines.join('\n') + '\n\nOpen the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl()
  );
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Run once from the editor to create the header row and grant permissions. */
function setup() {
  getSheet_();
}
