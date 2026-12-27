// Schnappschuss vor dem Wiederherstellen (K61). Genutzt von backupCrypto.js
// (Datei-Sicherung) und autoBackup.js (automatische Sicherung).
import { lesen } from './persoenlicherSpeicher.js';
import { tresorAktiv } from './tresorSitzung.js';

/**
 * Create a pre-restore snapshot of current data.
 * Stored in localStorage as or5_data_prerestore, or5_docs_prerestore, or5_reminders_prerestore.
 */
export function createPreRestoreSnapshot() {
  // Tresor aktiv (2b-UI, Abschnitt 2): KEINE Kopie. Die *_prerestore-Schlüssel wären
  // Klartext neben dem Chiffrat. Bewusst auch keine verschlüsselte Kopie: kein Code liest
  // sie (sie sind ein Rettungsweg von Hand), der Rückfallpunkt bei aktivem Tresor sind die
  // verschlüsselten Schnappschüsse (E2) und die vor dem Einschalten erzwungene Sicherung.
  // Abschnitt 3 entscheidet, ob vor einem Wiederherstellen ein verschlüsselter
  // Schnappschuss angelegt wird (Regel R4 «ohne Schnappschuss kein Wiederherstellen»).
  if (tresorAktiv()) return {};
  // K61: erst alles lesen, dann alles schreiben. Scheitert ein Schreiben
  // (z. B. QuotaExceededError), werden die in DIESEM Lauf geschriebenen
  // Schlüssel auf ihren vorherigen Wert zurückgesetzt (bzw. entfernt) und der
  // Fehler weitergeworfen — kein Schnappschuss aus zwei Ständen.
  const snapshot = {};
  const writes = [];
  // Die Stores über die Speicher-Schicht lesen; die *_prerestore-Kopien sind eigene
  // Schlüssel direkt in localStorage (nur ohne Tresor, siehe oben).
  for (const key of ['or5_data', 'or5_docs', 'or5_reminders', 'or5_contacts', 'or5_merkliste']) {
    const val = lesen(key);
    if (val) {
      writes.push([key + '_prerestore', val]);
      snapshot[key] = true;
    } else {
      // Leer → eine ältere Kopie aus einem früheren Lauf entfernen, sonst stünde
      // sie neben den neuen (Vorab-Prüfung 0.1.32, sechs Prüfer).
      writes.push([key + '_prerestore', null]);
    }
  }
  writes.push(['or5_prerestore_date', new Date().toISOString()]);
  const before = writes.map(([k]) => [k, localStorage.getItem(k)]);
  let done = 0;
  try {
    for (const [k, v] of writes) {
      if (v === null) localStorage.removeItem(k);
      else localStorage.setItem(k, v);
      done++;
    }
  } catch (e) {
    // Auch der gescheiterte Schlüssel wird zurückgesetzt (Teil-Schreiben möglich).
    for (const [k, prev] of before.slice(0, done + 1)) {
      try {
        if (prev === null) localStorage.removeItem(k);
        else localStorage.setItem(k, prev);
      } catch { /* bestmöglich */ }
    }
    throw e;
  }
  return snapshot;
}
