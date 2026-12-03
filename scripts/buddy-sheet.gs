/**
 * Google Apps Script a "Társat keresek" jelentkezésekhez.
 * Beállítás: Google Sheet > Bővítmények > Apps Script, ide bemásolni, a SECRET-et átírni,
 * majd Telepítés > Új telepítés > Webes alkalmazás (Végrehajtás: Én, Hozzáférés: Bárki).
 * A kapott /exec URL kerül a Vercelben a BUDDY_SHEET_WEBHOOK változóba, a SECRET a BUDDY_SHEET_SECRET-be.
 */
const SECRET = "IDE_IRD_A_TITKOS_KULCSOT";
const HEADERS = ["Időpont", "Keresztnév", "Email", "Mit csinálna", "Mikor ér rá", "Nyelv", "Környék", "Megjegyzés", "Oldal nyelve", "Csoport", "Meghívva"];

function doPost(e) {
  const data = JSON.parse(e.postData.contents);
  if (data.secret !== SECRET) return json({ ok: false });

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.appendRow([
    new Date(), data.name, data.email, data.activities, data.days,
    data.lang, data.district, data.note, data.locale, "", "",
  ]);
  return json({ ok: true });
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
