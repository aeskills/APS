/**
 * ============================================================================
 *  Army Public School X Adobe Express for Education — DCAIS Submissions Script
 * ============================================================================
 *  Paste this file into Extensions > Apps Script inside the Google Sheet where
 *  you want Student Activity Submissions to be recorded, then deploy as:
 *    Deploy > New deployment > Web app
 *    Execute as: Me
 *    Who has access: Anyone
 *  Copy the resulting /exec URL into config.js -> data.submissionWebAppUrl.
 * ============================================================================
 */

var SHEET_NAME = 'DCAIS Submissions';

function isValidExpressUrl_(url) {
  if (!url) return false;
  var s = String(url).trim();
  return /^https:\/\/([a-z0-9-]+\.)?(express\.adobe\.com|adobesparkpost\.app\.link)\/.+/i.test(s) ||
         /^https:\/\/(adobe\.ly|go\.adobe\.com)\/.+/i.test(s) ||
         /^https:\/\/(www\.)?adobe\.com\/express\/.+/i.test(s);
}

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    sheet.appendRow([
      'Timestamp',
      'Certificate ID',
      'Certificate Code',
      'Student Name',
      'School',
      'Class',
      'Section',
      'Activity 1 (Comic Strip)',
      'Activity 2 (AI Generated Image)',
      'Activity 3 (Animated Character)',
      'Consent Given'
    ]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut_({ status: 'ok', service: 'APS DCAIS Submissions Web App' });
}

function doPost(e) {
  try {
    var body = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var data = JSON.parse(body);

    var required = ['studentName', 'school', 'class', 'section', 'comicStripLink', 'generatedImageLink', 'animatedCharacterLink'];
    for (var i = 0; i < required.length; i++) {
      if (!String(data[required[i]] || '').trim()) {
        return jsonOut_({ ok: false, error: 'Missing required field: ' + required[i] });
      }
    }

    if (!data.consent) {
      return jsonOut_({ ok: false, error: 'Certificate consent is required.' });
    }

    if (!isValidExpressUrl_(data.comicStripLink) ||
        !isValidExpressUrl_(data.generatedImageLink) ||
        !isValidExpressUrl_(data.animatedCharacterLink)) {
      return jsonOut_({ ok: false, error: 'All three links must be valid Adobe Express share links.' });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      var sheet = getOrCreateSheet_();
      sheet.appendRow([
        data.timestamp || new Date().toISOString(),
        data.certificateId || '',
        data.certificateCode || 'DCAIS',
        String(data.studentName).trim(),
        String(data.school).trim(),
        String(data.class).trim(),
        String(data.section).trim(),
        String(data.comicStripLink).trim(),
        String(data.generatedImageLink).trim(),
        String(data.animatedCharacterLink).trim(),
        'Yes'
      ]);
    } finally {
      lock.releaseLock();
    }

    return jsonOut_({ ok: true, certificateId: data.certificateId || '' });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}
