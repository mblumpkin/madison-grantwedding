/**
 * Bella Notte RSVP backend · Google Apps Script
 * ------------------------------------------------------------------
 * Paste this into a Google Sheet's Apps Script editor (Extensions →
 * Apps Script). Each RSVP from the website is:
 *   1. saved on the "RSVPs" tab (a guest who replies again updates their row),
 *   2. marked on the "Guest List" tab, so you can see who has responded,
 *   3. emailed to you.
 * Step-by-step setup: README.md → "Turning on RSVPs".
 */

// Who receives the notification emails. Leave blank to use the Google
// account that deploys this script. Separate several addresses with commas.
const NOTIFY_EMAIL = '';

const RESPONSES_SHEET = 'RSVPs';
const GUEST_SHEET = 'Guest List';
const RESPONSE_HEADERS = [
  'First Submitted', 'Last Updated', 'Name', 'Email', 'Attending', 'Party Size',
  'Guest Names', 'Dietary Needs', 'Song Request', 'Message', 'On Guest List',
];
const GUEST_HEADERS = ['Name', 'Seats Reserved', 'RSVP Status', 'Attending Count', 'Responded On'];

/** Run once from the editor: creates both tabs and asks for permissions. */
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  getOrCreateSheet(ss, RESPONSES_SHEET, RESPONSE_HEADERS);
  const guests = getOrCreateSheet(ss, GUEST_SHEET, GUEST_HEADERS);
  guests.getRange('C2:C').setDataValidation(
    SpreadsheetApp.newDataValidation().requireValueInList(['Attending', 'Not attending'], true).setAllowInvalid(true).build()
  );
  MailApp.getRemainingDailyQuota(); // triggers the email permission prompt
}

/** Visiting the web-app URL in a browser shows this, confirming it's live. */
function doGet() {
  return ContentService.createTextOutput('Bella Notte RSVP service is running.');
}

/** Receives an RSVP from the website form. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const p = (e && e.parameter) || {};
    if (p.website) return respond({ ok: true }); // spam trap people never see

    const name = clean(p.name, 120);
    const attending = p.attending === 'yes' ? 'Yes' : p.attending === 'no' ? 'No' : '';
    if (!name || !attending) {
      return respond({ ok: false, error: 'Please share your name and whether you can attend.' });
    }

    const coming = attending === 'Yes';
    const rsvp = {
      name,
      attending,
      email: clean(p.email, 200),
      partySize: coming ? Math.min(Math.max(parseInt(p.partySize, 10) || 1, 1), 10) : 0,
      guests: coming ? clean(p.guests, 500) : '',
      dietary: coming ? clean(p.dietary, 500) : '',
      song: coming ? clean(p.song, 200) : '',
      message: clean(p.message, 1000),
    };

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = new Date();
    const onGuestList = markGuestList(ss, rsvp, now);
    const updated = saveResponse(ss, rsvp, onGuestList, now);

    try {
      notify(ss, rsvp, updated, onGuestList);
    } catch (mailError) {
      console.error('RSVP saved but email failed', mailError);
    }

    return respond({ ok: true, updated });
  } catch (err) {
    console.error(err);
    return respond({ ok: false, error: 'Something went wrong saving your RSVP.' });
  } finally {
    lock.releaseLock();
  }
}

/* ------------------------------------------------------------------ */

function saveResponse(ss, r, onGuestList, now) {
  const sheet = getOrCreateSheet(ss, RESPONSES_SHEET, RESPONSE_HEADERS);
  const values = [
    r.name, r.email, r.attending, r.partySize, r.guests, r.dietary, r.song, r.message,
    onGuestList ? 'Yes' : 'No, please check',
  ].map(safeCell);

  const row = findRowByName(sheet, 3, r.name);
  if (row) {
    sheet.getRange(row, 2, 1, values.length + 1).setValues([[now].concat(values)]);
    return true;
  }
  sheet.appendRow([now, now].concat(values));
  return false;
}

function markGuestList(ss, r, now) {
  const sheet = ss.getSheetByName(GUEST_SHEET);
  if (!sheet) return false;
  const row = findRowByName(sheet, 1, r.name);
  if (!row) return false;
  sheet.getRange(row, 3, 1, 3).setValues([[
    r.attending === 'Yes' ? 'Attending' : 'Not attending',
    r.partySize,
    now,
  ]]);
  return true;
}

function notify(ss, r, updated, onGuestList) {
  const to = NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
  if (!to) return;

  const status = r.attending === 'Yes' ? `attending (party of ${r.partySize})` : 'not attending';
  const details = [
    r.email && `Email: ${r.email}`,
    r.guests && `Party: ${r.guests}`,
    r.dietary && `Dietary needs: ${r.dietary}`,
    r.song && `Song request: ${r.song}`,
    r.message && `Message: ${r.message}`,
    updated && '(This replaces an earlier RSVP from the same name.)',
    !onGuestList && 'Note: this name did not match anyone on your Guest List tab.',
  ].filter(Boolean);

  const message = {
    to,
    subject: `${updated ? 'Updated RSVP' : 'New RSVP'}: ${r.name}, ${status}`,
    body: [`${r.name} is ${status}.`, '', ...details, '', `All responses: ${ss.getUrl()}`].join('\n'),
  };
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) message.replyTo = r.email;
  MailApp.sendEmail(message);
}

/* Helpers ----------------------------------------------------------- */

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function findRowByName(sheet, column, name) {
  const last = sheet.getLastRow();
  if (last < 2) return 0;
  const key = normalizeName(name);
  const names = sheet.getRange(2, column, last - 1, 1).getDisplayValues();
  for (let i = 0; i < names.length; i++) {
    if (normalizeName(names[i][0]) === key) return i + 2;
  }
  return 0;
}

function normalizeName(value) {
  return String(value)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function clean(value, maxLength) {
  return String(value || '').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

/** Stops text like "=SUM(...)" from being run as a spreadsheet formula. */
function safeCell(value) {
  return typeof value === 'string' && /^[=+\-@]/.test(value) ? `'${value}` : value;
}

function respond(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}
