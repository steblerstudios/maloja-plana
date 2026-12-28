// Bis 28.12.2026 legte jede Wiederherstellung Kopien or5_*_prerestore in localStorage an. Keine Stelle
// der App las sie zurück; seither steht der bisherige Stand in der Liste «Automatische Sicherungen»
// (autoBackup.js, ersetzeMitRueckweg). Hier werden nur noch die alten Reste auf den Geräten entfernt.

const RESTE = ['or5_data', 'or5_docs', 'or5_reminders', 'or5_contacts', 'or5_merkliste'].map((k) => k + '_prerestore');
const DATUM = 'or5_prerestore_date';
const SCHONFRIST_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Alte Kopien entfernen. Jünger als 30 Tage bleiben sie noch liegen: für einen Import von vor dem
 * Update sind sie der einzige Rest des damaligen Stands. Ohne lesbares Datum gelten sie als alt.
 */
export function raeumeAlteKopienAuf(jetzt = Date.now()) {
  try {
    const alter = jetzt - Date.parse(localStorage.getItem(DATUM) || '');
    if (alter < SCHONFRIST_MS) return;
    for (const k of [...RESTE, DATUM]) localStorage.removeItem(k);
  } catch { /* Speicher gesperrt: beim nächsten Start wieder */ }
}
