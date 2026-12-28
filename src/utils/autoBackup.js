// ─── Automatic Local Backup ─────────────────────────────────
// Creates periodic snapshots of or5_data and or5_docs in IndexedDB.
// Keeps up to 5 rolling backups (MAX_BACKUPS; at most one per 12 hours).
// Restores are manual — user must explicitly trigger.
//
// Storage: IndexedDB 'maloja-plana-backups' store.
// No network. No cloud. Fully local.
import { hydrateDocs } from './docBlobs.js';
import { idb } from './storage.js';
import { JETZT_SPEICHERN } from './autoSave.js';
import { openIDB, openIDBWithStore } from './idbUtils.js';
// Wiederherstellen läuft über backupCrypto.restoreBackup (nachgeladen in ersetzeMitRueckweg unten):
// dort Prüfung, ganz-oder-gar-nicht-Schreiben und Schreibsperre.
import { raeumeAlteKopienAuf } from './prerestore.js';

const BACKUP_DB_NAME = 'maloja-plana-backups';
const OLD_BACKUP_DB_NAME = 'ordnung-ruhe-backups';
const BACKUP_STORE = 'snapshots';
const MAX_BACKUPS = 5;
const MIN_BACKUP_INTERVAL_MS = 12 * 60 * 60 * 1000; // 12 hours minimum between backups
// Zeitpunkt der letzten AUTOMATISCHEN Sicherung im Browser. Nicht zu verwechseln mit `or5_lastBackup`: das ist die
// letzte heruntergeladene Datei (ZipExport.jsx). Beide Namen bleiben, sie stehen so auf den Geräten.
const BACKUP_TIMESTAMP_KEY = 'or5_last_backup';

// Fehlerkennung: der jetzige Stand liess sich vor dem Zurückholen nicht sichern, ersetzt wurde nichts.
export const STAND_NICHT_GESICHERT = 'stand_nicht_gesichert';

// Was ein Schnappschuss enthält: Feld → [Schlüssel in localStorage, leerer Wert].
const FELDER = {
  data: ['or5_data', '{}'],
  docs: ['or5_docs', '[]'],
  reminders: ['or5_reminders', '[]'],
  contacts: ['or5_contacts', '[]'],
  merkliste: ['or5_merkliste', '[]'],
};

let backupDb = null;
let backupDbPromise = null;

const ensureBackupStore = (db) => {
  if (!db.objectStoreNames.contains(BACKUP_STORE)) {
    const store = db.createObjectStore(BACKUP_STORE, { keyPath: 'id' });
    store.createIndex('createdAt', 'createdAt', { unique: false });
  }
};

const openBDB = (name, version) =>
  openIDB(name, { version, onUpgrade: ensureBackupStore, errorMessage: 'Backup DB open failed' });

const migrateOldBackups = async (newDb) => {
  try {
    const dbs = await indexedDB.databases();
    if (!dbs.some(d => d.name === OLD_BACKUP_DB_NAME)) return;

    const oldDb = await openBDB(OLD_BACKUP_DB_NAME);
    const tx = oldDb.transaction(BACKUP_STORE, 'readonly');
    const items = await new Promise((res, rej) => {
      const req = tx.objectStore(BACKUP_STORE).getAll();
      req.onsuccess = () => res(req.result || []);
      req.onerror = () => rej(req.error);
    });

    if (items.length > 0) {
      const tx2 = newDb.transaction(BACKUP_STORE, 'readwrite');
      const store2 = tx2.objectStore(BACKUP_STORE);
      for (const item of items) store2.put(item);
      console.info('[backup] Migrated', items.length, 'snapshots from', OLD_BACKUP_DB_NAME);
    }

    oldDb.close();
    indexedDB.deleteDatabase(OLD_BACKUP_DB_NAME);
  } catch (e) {
    console.warn('[backup] Old DB migration skipped:', e.message);
  }
};

const openBackupDB = async () => {
  if (backupDb) return backupDb;
  // In-flight-Guard: parallele Erstaufrufe teilen sich EINE Öffnung, sonst
  // würden mehrere Verbindungen ein erzwungenes Upgrade gegenseitig blockieren.
  if (!backupDbPromise) {
    backupDbPromise = (async () => {
      const db = await openIDBWithStore(BACKUP_DB_NAME, BACKUP_STORE, {
        onUpgrade: ensureBackupStore,
        errorMessage: 'Backup DB open failed',
      });
      await migrateOldBackups(db);
      return db;
    })();
  }
  try {
    backupDb = await backupDbPromise;
    return backupDb;
  } catch (e) {
    backupDbPromise = null; // Fehlschlag nicht cachen → Retry erlauben
    throw e;
  }
};

/**
 * or5_docs (nur Metadaten) als selbst-enthaltenden String mit aus IndexedDB
 * hydrierten Dokument-Blobs liefern → Snapshots bleiben vollständig.
 */
async function hydratedDocsString() {
  const raw = localStorage.getItem('or5_docs');
  try {
    const parsed = JSON.parse(raw || '[]');
    return JSON.stringify(await hydrateDocs(parsed));
  } catch {
    return raw;
  }
}

/** Aus den rohen JSON-Strings einen Schnappschuss mit Kennung, Zeitpunkt und Grösse machen. */
function alsSnapshot(felder) {
  return {
    id: 'backup_' + Date.now(),
    createdAt: new Date().toISOString(),
    ...felder,
    sizeBytes: Object.keys(FELDER).reduce((summe, f) => summe + (felder[f]?.length || 0), 0),
  };
}

/**
 * Einen Schnappschuss schreiben — Erfolg erst bei `tx.oncomplete`.
 * `put()` merkt nur vor; `req.onsuccess` kommt vor dem Festschreiben. Bei vollem
 * Speicher bricht die Transaktion oft erst danach ab (QuotaExceededError) — dann
 * war die Sicherung gemeldet und der Zeitstempel gesetzt (12 h keine neue), aber
 * nicht da. Gleicher Fix wie utils/storage.js für die Dokumente (Bugsuche 09.11.2026).
 */
function schreibeSnapshot(db, snapshot, fehlertext) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BACKUP_STORE, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error || new Error(fehlertext));
    tx.onerror = () => reject(tx.error || new Error(fehlertext));
    const req = tx.objectStore(BACKUP_STORE).put(snapshot);
    req.onerror = () => reject(req.error || new Error(fehlertext));  });
}

/** Einträge löschen — fertig erst bei `tx.oncomplete`, wie beim Schreiben. */
function loescheSnapshots(db, ids) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(BACKUP_STORE, 'readwrite');
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error || new Error('Backup delete failed'));
    tx.onerror = () => reject(tx.error || new Error('Backup delete failed'));
    const store = tx.objectStore(BACKUP_STORE);
    for (const id of ids) store.delete(id);
  });
}

/**
 * Check if enough time has passed since the last backup.
 */
function shouldBackup() {
  try {
    const last = localStorage.getItem(BACKUP_TIMESTAMP_KEY);
    if (!last) return true;
    const elapsed = Date.now() - new Date(last).getTime();
    return elapsed >= MIN_BACKUP_INTERVAL_MS;
  } catch {
    return true;
  }
}

/**
 * Create a backup snapshot in IndexedDB.
 * Reads or5_data and or5_docs from localStorage, stores as a single snapshot.
 * Returns { success, id, error }
 */
export async function createBackup() {
  raeumeAlteKopienAuf(); // läuft bei jedem Start, im Beispiel nicht (main.jsx)
  if (!shouldBackup()) {
    return { success: false, id: null, error: 'too_soon' };
  }

  try {
    const data = localStorage.getItem('or5_data');
    const reminders = localStorage.getItem('or5_reminders');
    const contacts = localStorage.getItem('or5_contacts');
    const merkliste = localStorage.getItem('or5_merkliste');

    // Don't backup empty data
    if (!data || data === '{}') {
      return { success: false, id: null, error: 'empty_data' };
    }

    const docs = await hydratedDocsString();

    // Rohe JSON-Strings, kein doppeltes Serialisieren.
    const snapshot = alsSnapshot({ data, docs, reminders, contacts, merkliste });

    const db = await openBackupDB();
    await schreibeSnapshot(db, snapshot, 'Backup write failed');

    // Record timestamp
    localStorage.setItem(BACKUP_TIMESTAMP_KEY, snapshot.createdAt);

    // Prune old backups (keep MAX_BACKUPS most recent)
    await pruneOldBackups(db);

    console.info('[backup] Snapshot created:', snapshot.id, '(' + Math.round(snapshot.sizeBytes / 1024) + ' KB)');
    return { success: true, id: snapshot.id, error: null };

  } catch (e) {
    console.error('[backup] Failed:', e.message);
    return { success: false, id: null, error: e.message };
  }
}

/**
 * Remove excess backups, keeping only the MAX_BACKUPS most recent.
 *
 * Nach dem Zurückholen kommen zwei Angaben dazu: `gewaehlt` (id der zurückgeholten Sicherung) und
 * `kopie` (der eben gesicherte Stand) werden nie gelöscht, auch wenn die gewählte die älteste ist.
 * Zuerst gehen Einträge mit demselben Inhalt wie die Kopie, erst dann die ältesten: wer mehrere
 * Sicherungen der Reihe nach ansieht, verdrängt so nicht den Stand, von dem er ausging.
 */
async function pruneOldBackups(db, { gewaehlt = null, kopie = null } = {}) {
  try {
    const tx = db.transaction(BACKUP_STORE, 'readonly');
    const alle = await new Promise((resolve, reject) => {
      const req = tx.objectStore(BACKUP_STORE).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(new Error('Failed to read backups'));
    });
    const zuViel = alle.length - MAX_BACKUPS;
    if (zuViel <= 0) return;

    const doppelt = (s) => !!kopie && Object.entries(FELDER).every(([f, [, leer]]) => (s[f] ?? leer) === (kopie[f] ?? leer));
    const weg = alle
      .filter((s) => s.id !== gewaehlt && s.id !== kopie?.id)
      .map((s) => ({ id: s.id, createdAt: s.createdAt, doppelt: doppelt(s) }))
      .sort((a, b) => (b.doppelt - a.doppelt) || a.createdAt.localeCompare(b.createdAt))
      .slice(0, zuViel);
    await loescheSnapshots(db, weg.map((s) => s.id));
  } catch (e) {
    console.error('[backup] Prune failed:', e.message);
  }
}

/**
 * List all available backups.
 * Returns array of { id, createdAt, sizeKB } sorted newest first,
 * or null if the backup database could not be read (so the UI can tell
 * «no backups yet» apart from «could not read them»).
 */
export async function listBackups() {
  try {
    const db = await openBackupDB();
    const tx = db.transaction(BACKUP_STORE, 'readonly');
    const store = tx.objectStore(BACKUP_STORE);

    const all = await new Promise((resolve, reject) => {
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(new Error('Failed to list backups'));
    });

    return all
      .map(s => ({ id: s.id, createdAt: s.createdAt, sizeKB: Math.round((s.sizeBytes || 0) / 1024) }))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  } catch (e) {
    console.error('[backup] List failed:', e.message);
    return null;
  }
}

/**
 * Schnappschuss (rohe JSON-Strings) in die Form einer Sicherungsdatei bringen,
 * damit er durch denselben geprüften Weg geht wie ein Datei-Import.
 * Fehlende Felder (ältere Schnappschüsse ohne contacts/merkliste) bleiben
 * `undefined` — applyBackup lässt die aktuellen Werte dann unangetastet.
 * Wirft, wenn ein Feld kein gültiges JSON ist.
 */
export function snapshotAlsSicherung(snapshot) {
  const lies = (roh) => (roh == null ? undefined : JSON.parse(roh));
  return {
    created: snapshot.createdAt,
    version: 'auto-snapshot',
    data: lies(snapshot.data),
    docs: lies(snapshot.docs),
    reminders: lies(snapshot.reminders),
    contacts: lies(snapshot.contacts),
    merkliste: lies(snapshot.merkliste),
  };
}

/** Die fünf Schlüssel, wie sie gerade in localStorage stehen (fehlt einer: null). */
const roherStand = () =>
  Object.fromEntries(Object.entries(FELDER).map(([f, [schluessel]]) => [f, localStorage.getItem(schluessel)]));

/**
 * Den jetzigen Stand vor dem Zurückholen als eigenen Eintrag sichern, samt Dokument-Dateien.
 * Wirft, wenn das nicht gelingt. Gibt den Schnappschuss zurück, oder null, wenn gar nichts da ist.
 *
 * Anders als createBackup: kein 12-Stunden-Takt; Leeres steht als «leer» darin statt zu fehlen,
 * sonst liesse der Rückweg Listen stehen, die es vorher nicht gab; und eine Datei, die sich nicht
 * lesen lässt, ist ein Fehler statt eines stillen Lochs.
 */
async function sichereJetzigenStand(roh) {
  const felder = Object.fromEntries(Object.entries(FELDER).map(([f, [, leer]]) => [f, roh[f] || leer]));
  if (Object.entries(FELDER).every(([f, [, leer]]) => felder[f] === leer)) return null;

  let docs = null;
  try { docs = JSON.parse(felder.docs); } catch { /* unlesbar: der rohe Text kommt unverändert mit */ }
  if (Array.isArray(docs) && docs.length > 0) {
    docs = await hydrateDocs(docs);
    // Fehlt danach eine Datei, war sie entweder nie da (dann ist nichts verloren) oder die Datenbank
    // geht nicht auf: idb.getAllKeys meldet das nur als leere Liste, `oeffnen` wirft.
    if (docs.some((d) => d && d.data == null)) await idb.oeffnen();
    felder.docs = JSON.stringify(docs);
  }

  const snapshot = alsSnapshot(felder);
  await schreibeSnapshot(await openBackupDB(), snapshot, 'Backup write failed');
  return snapshot;
}

/**
 * Der eine Weg, den Stand auf dem Gerät zu ersetzen, für die automatische Sicherung und für die Datei:
 * jetzigen Stand sichern → geprüft ersetzen → aufräumen. `gewaehlt` = id der zurückgeholten Sicherung.
 * Gelingt die Kopie nicht, wird nichts ersetzt (error: STAND_NICHT_GESICHERT). Aufgeräumt wird erst
 * nach dem Gelingen; scheitert das Ersetzen, geht die eben angelegte Kopie wieder weg.
 */
async function ersetzeMitRueckweg(sicherung, gewaehlt = null) {
  const { restoreBackup: geprueftWiederherstellen } = await import('./backupCrypto.js');

  // Das Auto-Save wartet bis zu 5 s: eine eben getippte Eingabe zuerst in den Speicher holen.
  if (typeof window !== 'undefined') window.dispatchEvent(new Event(JETZT_SPEICHERN));
  const vorher = roherStand();
  let kopie;
  try {
    kopie = await sichereJetzigenStand(vorher);
  } catch (e) {
    console.error('[backup] Current state not saved, nothing restored:', e.message);
    return { success: false, blocked: false, errors: [], error: STAND_NICHT_GESICHERT };
  }

  const { success, blocked, errors, error } = await geprueftWiederherstellen(sicherung);
  if (kopie && success) {
    await pruneOldBackups(await openBackupDB(), { gewaehlt, kopie });
  } else if (kopie) {
    // Steht der Stand unverändert da, braucht es die Kopie nicht. Sonst bleibt sie als Rückweg.
    const jetzt = roherStand();
    if (Object.keys(FELDER).every((f) => jetzt[f] === vorher[f])) {
      await loescheSnapshots(await openBackupDB(), [kopie.id]).catch((e) => console.error('[backup] Cleanup failed:', e.message));
    }
  }
  return { success, blocked, errors, error };
}

/**
 * Eine gelesene Sicherungsdatei einspielen (ZipExport.jsx), umkehrbar wie restoreBackup unten.
 * Returns { success, blocked, errors, error }. Vorher nachfragen, nachher neu laden.
 */
export async function importiereSicherung(sicherung) {
  try {
    return await ersetzeMitRueckweg(sicherung);
  } catch (e) {
    console.error('[backup] Import failed:', e.message);
    return { success: false, blocked: false, errors: [], error: e.message };
  }
}

/**
 * Restore a backup by ID.
 * Returns { success, blocked, errors, error }
 *
 * Umkehrbar (28.12.2026): siehe ersetzeMitRueckweg.
 *
 * Ein Weg für alle Wiederherstellungen (Architektur-Durchsicht 29.11.2026): bis dahin
 * schrieb diese Funktion die Schlüssel einzeln, ohne validateBackupPayload, ohne
 * Rückrollen, und legte bei einem Fehler die Dokumente samt Inhalt in localStorage.
 * Jetzt: Schnappschuss lesen → in die Sicherungsform bringen → backupCrypto.restoreBackup
 * (Prüfung, ganz oder gar nicht, Schreibsperre).
 * Nachgeladen, damit der Krypto-Code nicht mit der Auto-Sicherung startet.
 *
 * IMPORTANT: This overwrites current or5_data and or5_docs.
 * Caller should confirm with user before calling, and reload afterwards.
 */
export async function restoreBackup(backupId) {
  try {
    const db = await openBackupDB();
    const tx = db.transaction(BACKUP_STORE, 'readonly');
    const store = tx.objectStore(BACKUP_STORE);

    const snapshot = await new Promise((resolve, reject) => {
      const req = store.get(backupId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(new Error('Backup not found'));
    });

    if (!snapshot) {
      return { success: false, blocked: false, errors: [], error: 'not_found' };
    }

    let sicherung;
    try {
      sicherung = snapshotAlsSicherung(snapshot);
    } catch {
      // Unlesbarer Schnappschuss: nichts anfassen.
      return { success: false, blocked: true, errors: ['Snapshot is not valid JSON'], error: null };
    }

    const ergebnis = await ersetzeMitRueckweg(sicherung, backupId);
    if (ergebnis.success) console.info('[backup] Restored:', backupId);
    return ergebnis;

  } catch (e) {
    console.error('[backup] Restore failed:', e.message);
    return { success: false, blocked: false, errors: [], error: e.message };
  }
}
