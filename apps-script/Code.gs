/**
 * Everyday Safe: progress sync.
 *
 * Paste this file into the Apps Script editor of a Google Sheet (Extensions > Apps Script),
 * then Deploy > New deployment > Web app, "Execute as: Me", "Who has access: Anyone".
 * Put the web app address (it ends in /exec) into SYNC_URL in src/app5.js.
 *
 * What it stores, one row per user name, on a tab called "progress":
 *   key      a scrambled code made from the user name (the name itself is never sent here)
 *   updated  when the row last changed
 *   t        the app's own timestamp for the progress
 *   c1..c5   the learner's progress as text, split so no cell passes the Sheets size limit
 * No names, emails or IP addresses are stored.
 */
var SHEET_NAME = 'progress';
var CHUNK = 40000;   // characters per cell (Sheets allows 50,000)
var NCH = 5;         // cells per row for progress
var MAX = CHUNK * NCH;

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.getRange(1, 1, 1, 3 + NCH).setValues([['key', 'updated', 't', 'c1', 'c2', 'c3', 'c4', 'c5']]);
    sh.setFrozenRows(1);
    // Plain text, so a key made only of digits or a chunk starting with "=" is never read as a number or formula.
    sh.getRange('A:A').setNumberFormat('@');
    sh.getRange('D:H').setNumberFormat('@');
  }
  return sh;
}

function find_(sh, k) {
  var last = sh.getLastRow();
  if (last < 2) return 0;
  var hit = sh.getRange(2, 1, last - 1, 1).createTextFinder(k).matchEntireCell(true).findNext();
  return hit ? hit.getRow() : 0;
}

function read_(sh, row) {
  var v = sh.getRange(row, 3, 1, 1 + NCH).getValues()[0];
  return { t: Number(v[0]) || 0, s: v.slice(1).join('') };
}

function write_(sh, row, k, s, t) {
  var cells = [];
  for (var i = 0; i < NCH; i++) cells.push(s.substr(i * CHUNK, CHUNK));
  sh.getRange(row, 1, 1, 3 + NCH).setValues([[k, new Date(), t].concat(cells)]);
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

/** Opening the address in a browser shows this, which is a quick way to check the deployment works. */
function doGet() {
  return out_({ ok: true, app: 'everyday-safe-sync' });
}

/**
 * Actions (JSON in the request body):
 *   {a:'create', k, s, t}  new user name. Fails with err:'taken' if the key exists.
 *   {a:'get',    k}        returns {found, s, t}.
 *   {a:'sync',   k, s, t}  stores s and returns what was stored before. Fails with err:'missing' if the key is gone.
 *   {a:'del',    k}        removes the row.
 */
function doPost(e) {
  var q;
  try { q = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, err: 'bad' }); }
  var a = String(q.a || ''), k = String(q.k || '');
  if (!/^[0-9a-f]{64}$/.test(k)) return out_({ ok: false, err: 'bad' });
  var s = q.s == null ? '' : String(q.s), t = Number(q.t) || 0;
  if (s.length > MAX) return out_({ ok: false, err: 'big' });
  if (a === 'create' || a === 'sync') {
    try {
      var o = JSON.parse(s);
      if (!o || typeof o !== 'object' || !o.done || typeof o.done !== 'object') throw new Error('shape');
    } catch (err) { return out_({ ok: false, err: 'bad' }); }
  }
  var lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch (err) { return out_({ ok: false, err: 'busy' }); }
  try {
    var sh = sheet_(), row = find_(sh, k), r;
    if (a === 'get') {
      if (!row) return out_({ ok: true, found: false });
      r = read_(sh, row);
      return out_({ ok: true, found: true, s: r.s, t: r.t });
    }
    if (a === 'create') {
      if (row) return out_({ ok: false, err: 'taken' });
      write_(sh, sh.getLastRow() + 1, k, s, t);
      return out_({ ok: true });
    }
    if (a === 'sync') {
      if (!row) return out_({ ok: false, err: 'missing' });
      r = read_(sh, row);
      write_(sh, row, k, s, t);
      return out_({ ok: true, s: r.s, t: r.t });
    }
    if (a === 'del') {
      if (row) sh.deleteRow(row);
      return out_({ ok: true });
    }
    return out_({ ok: false, err: 'bad' });
  } finally {
    lock.releaseLock();
  }
}
