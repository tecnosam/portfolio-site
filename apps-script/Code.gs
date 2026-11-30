/**
 * samuelabolo.dev form storage. Paste this into an Apps Script project bound to your Google Sheet.
 *
 * Setup:
 * 1. Create a Google Sheet. Extensions > Apps Script, paste this file.
 * 2. Project Settings > Script properties: add SHARED_SECRET with a long random value.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Put the web app URL in APPS_SCRIPT_URL and the same secret in APPS_SCRIPT_SECRET (Vercel env).
 *
 * The site sends JSON: { secret, action: "append" | "get", sheet, record | id }.
 * Tabs (contact_messages, jd_submissions, help_inquiries) and their header rows are created on first use;
 * new fields add new columns automatically.
 */

var ALLOWED_SHEETS = ["contact_messages", "jd_submissions", "help_inquiries"];

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET");
    if (!secret || body.secret !== secret) return json({ ok: false, error: "unauthorized" });
    if (ALLOWED_SHEETS.indexOf(body.sheet) === -1) return json({ ok: false, error: "unknown sheet" });

    if (body.action === "append") return json(append(body.sheet, body.record || {}));
    if (body.action === "get") return json(getById(body.sheet, String(body.id || "")));
    return json({ ok: false, error: "unknown action" });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doGet() {
  return json({ ok: true, service: "samuelabolo.dev forms" });
}

function sheetFor(name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["id", "created_at"]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function headersOf(sheet) {
  return sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String);
}

function append(name, record) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = sheetFor(name);
    var headers = headersOf(sheet);
    Object.keys(record).forEach(function (key) {
      if (headers.indexOf(key) === -1) {
        headers.push(key);
        sheet.getRange(1, headers.length).setValue(key);
      }
    });
    var row = headers.map(function (h) {
      var v = record[h];
      if (v === undefined || v === null) return "";
      // Stop spreadsheet formula injection from visitor input.
      if (typeof v === "string" && /^[=+\-@]/.test(v)) return "'" + v;
      return v;
    });
    sheet.appendRow(row);
    return { ok: true, id: record.id };
  } finally {
    lock.releaseLock();
  }
}

function getById(name, id) {
  var sheet = sheetFor(name);
  if (sheet.getLastRow() < 2) return { ok: true, record: null };
  var values = sheet.getDataRange().getValues();
  var headers = values[0].map(String);
  var idCol = headers.indexOf("id");
  for (var r = values.length - 1; r >= 1; r--) {
    if (String(values[r][idCol]) === id) {
      var record = {};
      headers.forEach(function (h, i) { record[h] = values[r][i]; });
      return { ok: true, record: record };
    }
  }
  return { ok: true, record: null };
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
