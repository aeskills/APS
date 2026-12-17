/**
 * ============================================================================
 *  Army Public School X Adobe Express for Education
 *  Participation Certificate: Google Sheet Submission Script
 * ============================================================================
 *  SETUP (2 minutes)
 *  1. Sign in to the Google account you want to own the data (Chrome profile).
 *  2. Create a new Google Sheet (or open an existing one).
 *  3. Extensions > Apps Script. Delete the default code and paste this file.
 *  4. Click Save (disk icon). In the toolbar, pick  setupSheet  in the function
 *     drop-down and click Run. Authorise when Google asks. This creates the
 *     "Submissions" tab with the header row (Timestamp first).
 *  5. Click Deploy > New deployment > type "Web app":
 *       Execute as:      Me
 *       Who has access:  Anyone
 *  6. Click Deploy, authorise if asked, and copy the Web app URL (ends /exec).
 *  7. Paste that URL into APS/config.js > data.submissionWebAppUrl, then push.
 *
 *  Optional: run  testWrite  once to add a sample row and confirm everything works
 *  (delete that row afterwards).
 *
 *  Using a standalone script instead of one bound to the Sheet?
 *  Put the Sheet ID in SPREADSHEET_ID below (the long id in the Sheet URL).
 *
 *  Sheet columns (created automatically on first submission):
 *  A Timestamp | B Student Name | C School | D Class | E Section (optional)
 *  F Activity 1: Comic Strip Link | G Activity 2: Generated Image Link
 *  H Activity 3: Animated Character Link | I Consent | J Certificate ID
 * ============================================================================
 */

var SPREADSHEET_ID = '';            // leave '' when the script is bound to the Sheet
var SHEET_NAME = 'Submissions';
var TIMEZONE = 'Asia/Kolkata';      // timestamp timezone (IST)

var HEADERS = [
  'Timestamp',
  'Student Name',
  'School',
  'Class',
  'Section',
  'Activity 1: Comic Strip Link',
  'Activity 2: Generated Image Link',
  'Activity 3: Animated Character Link',
  'Consent',
  'Certificate ID'
];

/** Accepts ONLY https://go.adobe.com/, https://new.express.adobe.com/, https://express.adobe.com/ */
function isValidExpressUrl_(url) {
  var s = String(url || '').trim();
  return /^https:\/\/(go\.adobe\.com|new\.express\.adobe\.com|express\.adobe\.com)\/\S+/i.test(s);
}

function getSheet_() {
  var ss = SPREADSHEET_ID
    ? SpreadsheetApp.openById(SPREADSHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    var head = sheet.getRange(1, 1, 1, HEADERS.length);
    head.setFontWeight('bold').setBackground('#14284B').setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    sheet.setColumnWidth(1, 170);
    sheet.setColumnWidths(2, 3, 190);
    sheet.setColumnWidth(5, 80);
    sheet.setColumnWidths(6, 3, 300);
  }
  return sheet;
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * RUN THIS ONCE from the Apps Script editor (pick "setupSheet" in the toolbar
 * function drop-down, then click Run). It creates the "Submissions" tab and the
 * header row: Timestamp | Student Name | School | Class | Section | ...
 * Safe to run again; it never deletes data.
 */
function setupSheet() {
  var sheet = getSheet_();
  var url = sheet.getParent().getUrl();
  Logger.log('Sheet ready: "' + sheet.getName() + '" with ' + sheet.getLastColumn() + ' columns.');
  Logger.log('Spreadsheet URL: ' + url);
  try {
    sheet.getParent().toast('Setup complete. Headers created in "' + sheet.getName() + '".', 'APS Submissions', 6);
  } catch (e) { /* toast not available outside a bound sheet */ }
  return url;
}

/** Health check: open the /exec URL in a browser to confirm it is live. */
function doGet() {
  return jsonOut_({ ok: true, service: 'APS Participation Certificate Submissions' });
}

function doPost(e) {
  try {
    var body = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var d = JSON.parse(body);

    // Required fields (Section is optional)
    var required = [
      ['studentName', 'Student Name'],
      ['school', 'School'],
      ['class', 'Class'],
      ['comicStripLink', 'Activity 1 link'],
      ['generatedImageLink', 'Activity 2 link'],
      ['animatedCharacterLink', 'Activity 3 link']
    ];
    for (var i = 0; i < required.length; i++) {
      if (!String(d[required[i][0]] || '').trim()) {
        return jsonOut_({ ok: false, error: 'Missing required field: ' + required[i][1] });
      }
    }
    if (d.consent !== true && String(d.consent).toLowerCase() !== 'true') {
      return jsonOut_({ ok: false, error: 'Certificate consent is required.' });
    }

    // Link validation (server-side safety net)
    if (!isValidExpressUrl_(d.comicStripLink) ||
        !isValidExpressUrl_(d.generatedImageLink) ||
        !isValidExpressUrl_(d.animatedCharacterLink)) {
      return jsonOut_({
        ok: false,
        error: 'Links must start with https://go.adobe.com/, https://new.express.adobe.com/ or https://express.adobe.com/'
      });
    }

    var lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      var sheet = getSheet_();
      var timestamp = Utilities.formatDate(new Date(), TIMEZONE, 'dd-MMM-yyyy HH:mm:ss');
      sheet.appendRow([
        timestamp,
        String(d.studentName).trim(),
        String(d.school).trim(),
        String(d['class']).trim(),
        String(d.section || '').trim(),   // optional
        String(d.comicStripLink).trim(),
        String(d.generatedImageLink).trim(),
        String(d.animatedCharacterLink).trim(),
        'Yes',
        String(d.certificateId || '').trim()
      ]);
    } finally {
      lock.releaseLock();
    }

    return jsonOut_({ ok: true, certificateId: d.certificateId || '' });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

/** Optional: run once from the editor to test the sheet + permissions. */
function testWrite() {
  var res = doPost({
    postData: {
      contents: JSON.stringify({
        certificateId: 'APS-TEST-0001',
        studentName: 'Test Student',
        school: 'Army Public School, Test Station',
        'class': 'Class 6',
        section: '',
        comicStripLink: 'https://new.express.adobe.com/test-1',
        generatedImageLink: 'https://express.adobe.com/test-2',
        animatedCharacterLink: 'https://go.adobe.com/test-3',
        consent: true
      })
    }
  });
  Logger.log(res.getContent());
}
