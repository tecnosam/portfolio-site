/**
 * samuelabolo.dev form storage. Paste this into an Apps Script project bound to your Google Sheet.
 *
 * Setup:
 * 1. Create a Google Sheet. Extensions > Apps Script, paste this file.
 * 2. Project Settings > Script properties: add SHARED_SECRET with a long random value.
 * 3. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 4. Put the web app URL in APPS_SCRIPT_URL and the same secret in APPS_SCRIPT_SECRET (Vercel env).
 * 5. Optional: script property NOTIFY_EMAIL sends each new submission to that address. Without it,
 *    emails go to the account that owns the script. Set NOTIFY_EMAIL to "off" to stop them.
 *
 * After changing this file: Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 * The URL stays the same. Run testNotify once from the editor to authorize sending mail.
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

    if (body.action === "append") {
      var record = body.record || {};
      var result = append(body.sheet, record);
      notify(body.sheet, record);
      return json(result);
    }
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

var SUBJECTS = {
  contact_messages: "New contact message",
  jd_submissions: "New JD analyzed",
  help_inquiries: "New How Can I Help inquiry",
};

// Emails a readable copy of the new row. Never fails the save: the row is already written.
function notify(name, record) {
  try {
    var props = PropertiesService.getScriptProperties();
    var to = props.getProperty("NOTIFY_EMAIL") || Session.getEffectiveUser().getEmail();
    if (!to || to === "off") return;

    var who = record.name || record.company || record.email || "";
    var subject = (SUBJECTS[name] || "New submission") + (who ? ": " + who : "") + " | samuelabolo.dev";
    var lines = Object.keys(record).map(function (key) {
      var v = record[key];
      if (v === undefined || v === null || v === "") return null;
      v = String(v);
      if (v.length > 1500) v = v.slice(0, 1500) + "…";
      return key + ":\n" + v;
    }).filter(Boolean);
    lines.push("Sheet: " + SpreadsheetApp.getActiveSpreadsheet().getUrl() + "#gid=" + sheetFor(name).getSheetId());

    var options = { name: "samuelabolo.dev" };
    // Replying to the email answers the visitor directly.
    if (record.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(record.email))) options.replyTo = String(record.email);
    MailApp.sendEmail(to, subject, lines.join("\n\n"), options);
  } catch (err) {
    console.error("notify failed: " + err);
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

// Run this once from the editor (select it, then Run) to authorize email and send yourself a test.
function testNotify() {
  notify("contact_messages", { name: "Test", email: "", message: "If you can read this, notifications work." });
}
