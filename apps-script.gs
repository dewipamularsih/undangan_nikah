// Tempel seluruh kode ini di Google Sheets: Ekstensi > Apps Script
const NAMA_SHEET = 'Ucapan';

function lembar() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(NAMA_SHEET);
  if (!s) { s = ss.insertSheet(NAMA_SHEET); s.appendRow(['Waktu', 'Nama', 'Ucapan']); }
  return s;
}
const aman = t => { t = String(t || '').trim(); return /^[=+\-@]/.test(t) ? "'" + t : t; };

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const n = aman(d.n).slice(0, 40), m = aman(d.m).slice(0, 300);
  if (n && m) lembar().appendRow([new Date(), n, m]);
  return ContentService.createTextOutput('ok');
}

function doGet() {
  const r = lembar().getDataRange().getValues().slice(1)
    .map(x => ({ t: new Date(x[0]).getTime(), n: String(x[1]), m: String(x[2]) }));
  return ContentService.createTextOutput(JSON.stringify(r)).setMimeType(ContentService.MimeType.JSON);
}
