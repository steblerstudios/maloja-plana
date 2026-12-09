// ─── Schreibsperre bis zum Neuladen ─────────────────────────────────────────
// Nach einer Wiederherstellung steht der neue Stand schon in localStorage, die App hält
// im Speicher aber noch den alten. Bis zum Neuladen (ZipExport.jsx: 1,5 s) dürfen die
// Speicherwege den alten Stand nicht zurückschreiben — sonst wäre die Wiederherstellung
// still verloren. Am verlässlichsten trifft das `pagehide` beim Neuladen selbst: das
// Auto-Save speichert «beim Verlassen» (utils/autoSave.js) den alten Stand, genau dann,
// wenn kurz vorher noch etwas getippt wurde. Ein `storage`-Ereignis gibt es im selben
// Tab nicht, die Sperre nach fremder Änderung (K116) greift hier also nicht.
//
// Bewusst ein Modulzustand ohne Entsperren: die Sperre gilt bis zum Neuladen der Seite,
// wie die Sperre des Löschwegs (utils/datenLoeschen.js). Sie setzt sich erst nach einer
// GELUNGENEN Wiederherstellung — scheitert sie, bleibt das Speichern frei.

let gesperrt = false;

export function sperreBisNeuladen() {
  gesperrt = true;
}

export function istSchreibGesperrt() {
  return gesperrt;
}

// Nur für Tests: dieselbe Modulinstanz läuft über mehrere Testfälle.
export function _entsperrenFuerTests() {
  gesperrt = false;
}
