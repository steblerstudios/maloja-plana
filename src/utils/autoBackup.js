// ─── Automatic Local Backup ─────────────────────────────────
// Creates periodic snapshots of or5_data and or5_docs in IndexedDB.
// Keeps up to 5 rolling backups (MAX_BACKUPS; at most one per 12 hours).
// Restores are manual — user must explicitly trigger.
//
// Storage: IndexedDB 'maloja-plana-backups' store.
// No network. No cloud. Fully local.
import { hydrateDocs } from './docBlobs.js';
import { openIDB, openIDBWithStore } from './idbUtils.js';
import { lesen } from './persoenlicherSpeicher.js';
import { tresorAktiv, sitzung } from './tresorSitzung.js';
// Wiederherstellen läuft über backupCrypto.restoreBackup (nachgeladen in restoreBackup unten):
// dort Prüfung, Schnappschuss vor dem Wiederherstellen (prerestore.js) und Schreibsperre.

const BACKUP_DB_NAME = 'maloja-plana-backups';
const OLD_BACKUP_DB_NAME = 'ordnung-ruhe-backups';
const BACKUP_STORE = 'snapshots';
const MAX_BACKUPS = 5;
const MIN_BACKUP_INTERVAL_MS = 12 * 60 * 60 * 1000; // 12 hours minimum between backups
const BACKUP_TIMESTAMP_KEY = 'or5_last_backup';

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
  const raw = lesen('or5_docs');
  try {
    const parsed = JSON.parse(raw || '[]');
    return JSON.stringify(await hydrateDocs(parsed));
  } catch {
    return raw;
  }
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

// ── Tresor (2b-UI, Abschnitt 2, Entscheid E2) ──────────────────
// Bei aktivem Tresor trägt ein Schnappschuss seinen Inhalt nur verschlüsselt im Feld
// `tresor` (gleiches Format wie or5_tresor, Schlüssel der Sitzung). Offen bleiben die
// Verwaltungsfelder (id, createdAt, sizeBytes, manual), damit die Liste ohne Entsperren
// lesbar ist. Gesperrt entsteht kein Schnappschuss. Krypto nur nachladen.
const INHALT = ['data', 'docs', 'reminders', 'contacts', 'merkliste'];
const GESPERRT = 'tresor_gesperrt';
const tresorModul = () => import('./secureStore.js');
const gesperrt = () => tresorAktiv() && !sitzung();

export async function schnappschussVerpacken(snapshot, s = sitzung()) {
  const { verschluesseln } = await tresorModul();
  const inhalt = {};
  const rest = { ...snapshot };
  for (const k of INHALT) { inhalt[k] = snapshot[k] ?? null; delete rest[k]; }
  return { ...rest, tresor: await verschluesseln(inhalt, s) };
}

// Gibt den Schnappschuss mit offenem Inhalt zurück (Klartext-Schnappschüsse unverändert).
// Wirft 'tresor_gesperrt' ohne Sitzung.
export async function schnappschussOeffnen(snapshot, s = sitzung()) {
  if (!snapshot || snapshot.tresor == null) return snapshot;
  if (!s) throw new Error(GESPERRT);
  const { entschluesseln } = await tresorModul();
  const inhalt = await entschluesseln(snapshot.tresor, s);
  const { tresor, ...rest } = snapshot;
  return { ...rest, ...inhalt };
}

// Geht alle Schnappschüsse durch: `fn(snap)` gibt den neuen zurück, denselben
// (unverändert) oder null (entfernen). Für secureStore beim Ein- und Ausschalten.
export async function schnappschuesseUmschreiben(fn) {
  const db = await openBackupDB();
  const alle = await new Promise((resolve, reject) => {
    const req = db.transaction(BACKUP_STORE, 'readonly').objectStore(BACKUP_STORE).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(new Error('Failed to read backups'));
  });
  for (const snap of alle) {
    const neu = await fn(snap);
    if (neu === snap) continue;
    if (neu === null) {
      await new Promise((resolve, reject) => {
        const tx = db.transaction(BACKUP_STORE, 'readwrite');
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error || new Error('Backup delete failed'));
        tx.onerror = () => reject(tx.error || new Error('Backup delete failed'));
        tx.objectStore(BACKUP_STORE).delete(snap.id);
      });
    } else {
      await schreibeSnapshot(db, neu, 'Backup rewrite failed');
    }
  }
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
  if (!shouldBackup()) {
    return { success: false, id: null, error: 'too_soon' };
  }
  if (gesperrt()) {
    return { success: false, id: null, error: GESPERRT };
  }

  try {
    const data = lesen('or5_data');
    const reminders = lesen('or5_reminders');
    const contacts = lesen('or5_contacts');
    const merkliste = lesen('or5_merkliste');

    // Don't backup empty data
    if (!data || data === '{}') {
      return { success: false, id: null, error: 'empty_data' };
    }

    const docs = await hydratedDocsString();

    const snapshot = {
      id: 'backup_' + Date.now(),
      createdAt: new Date().toISOString(),
      data,       // raw JSON string — avoids double-serialization
      docs,       // raw JSON string
      reminders,  // raw JSON string
      contacts,   // raw JSON string (Notfall-Kontakte)
      merkliste,  // raw JSON string (Merkliste / To-Dos)
      sizeBytes: (data?.length || 0) + (docs?.length || 0) + (reminders?.length || 0) + (contacts?.length || 0) + (merkliste?.length || 0),
    };

    const db = await openBackupDB();
    // Bei aktivem Tresor nur verschlüsselt ablegen (E2).
    const abgelegt = tresorAktiv() ? await schnappschussVerpacken(snapshot) : snapshot;
    await schreibeSnapshot(db, abgelegt, 'Backup write failed');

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
 */
async function pruneOldBackups(db) {
  try {
    const tx = db.transaction(BACKUP_STORE, 'readwrite');
    const store = tx.objectStore(BACKUP_STORE);
    const index = store.index('createdAt');

    const allKeys = await new Promise((resolve, reject) => {
      const req = index.getAllKeys();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(new Error('Failed to list backups'));
    });

    if (allKeys.length > MAX_BACKUPS) {
      // getAllKeys from the index returns keys sorted by createdAt.
      // We need the actual snapshot IDs to delete. Re-query the store.
      const tx2 = db.transaction(BACKUP_STORE, 'readwrite');
      const store2 = tx2.objectStore(BACKUP_STORE);

      const allSnapshots = await new Promise((resolve, reject) => {
        const req = store2.getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(new Error('Failed to read backups'));
      });

      // Sort by createdAt descending, remove oldest
      allSnapshots.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      const toDelete = allSnapshots.slice(MAX_BACKUPS);

      const tx3 = db.transaction(BACKUP_STORE, 'readwrite');
      const store3 = tx3.objectStore(BACKUP_STORE);
      for (const old of toDelete) {
        store3.delete(old.id);
      }
    }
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
 * Compare current data with a backup snapshot.
 * Returns { added: [...], removed: [...], changed: [...] }
 * where each entry is { chapter, field, oldValue, newValue }.
 */
export async function compareWithBackup(backupId) {
  try {
    const db = await openBackupDB();
    const tx = db.transaction(BACKUP_STORE, 'readonly');
    const store = tx.objectStore(BACKUP_STORE);

    const snapshot = await new Promise((resolve, reject) => {
      const req = store.get(backupId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(new Error('Backup not found'));
    });

    // Verschlüsselt (Tresor): mit dem Laufzeit-Schlüssel öffnen; gesperrt → catch unten.
    const offen = await schnappschussOeffnen(snapshot);
    if (!offen || !offen.data) return { added: [], removed: [], changed: [] };

    const oldData = JSON.parse(offen.data);
    const currentRaw = lesen('or5_data');
    const currentData = currentRaw ? JSON.parse(currentRaw) : {};

    const added = [];
    const removed = [];
    const changed = [];

    const allChapters = new Set([...Object.keys(oldData), ...Object.keys(currentData)]);
    for (const chapter of allChapters) {
      if (chapter === '_version' || chapter === '_meta') continue;
      const oldChapter = oldData[chapter] || {};
      const newChapter = currentData[chapter] || {};
      const allFields = new Set([...Object.keys(oldChapter), ...Object.keys(newChapter)]);
      for (const field of allFields) {
        const oldVal = oldChapter[field];
        const newVal = newChapter[field];
        if (oldVal === undefined && newVal !== undefined && newVal !== '') {
          added.push({ chapter, field, newValue: newVal });
        } else if (newVal === undefined && oldVal !== undefined && oldVal !== '') {
          removed.push({ chapter, field, oldValue: oldVal });
        } else if (JSON.stringify(oldVal) !== JSON.stringify(newVal) && (oldVal || newVal)) {
          changed.push({ chapter, field, oldValue: oldVal, newValue: newVal });
        }
      }
    }

    return { added, removed, changed };
  } catch (e) {
    console.error('[backup] Compare failed:', e.message);
    return { added: [], removed: [], changed: [] };
  }
}

/**
 * Force-create a backup regardless of time interval.
 * Returns same shape as createBackup().
 */
export async function createManualBackup() {
  if (gesperrt()) {
    return { success: false, id: null, error: GESPERRT };
  }
  try {
    const data = lesen('or5_data');
    const reminders = lesen('or5_reminders');
    const contacts = lesen('or5_contacts');
    const merkliste = lesen('or5_merkliste');

    if (!data || data === '{}') {
      return { success: false, id: null, error: 'empty_data' };
    }

    const docs = await hydratedDocsString();

    const snapshot = {
      id: 'manual_' + Date.now(),
      createdAt: new Date().toISOString(),
      data,
      docs,
      reminders,
      contacts,
      merkliste,
      sizeBytes: (data?.length || 0) + (docs?.length || 0) + (reminders?.length || 0) + (contacts?.length || 0) + (merkliste?.length || 0),
      manual: true,
    };

    const db = await openBackupDB();
    // Bei aktivem Tresor nur verschlüsselt ablegen (E2).
    const abgelegt = tresorAktiv() ? await schnappschussVerpacken(snapshot) : snapshot;
    await schreibeSnapshot(db, abgelegt, 'Manual backup write failed');

    localStorage.setItem(BACKUP_TIMESTAMP_KEY, snapshot.createdAt);
    await pruneOldBackups(db);

    console.info('[backup] Manual snapshot created:', snapshot.id);
    return { success: true, id: snapshot.id, error: null };
  } catch (e) {
    console.error('[backup] Manual backup failed:', e.message);
    return { success: false, id: null, error: e.message };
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

/**
 * Restore a backup by ID.
 * Returns { success, blocked, errors, error }
 *
 * Ein Weg für alle Wiederherstellungen (Architektur-Durchsicht 29.11.2026): bis dahin
 * schrieb diese Funktion die Schlüssel einzeln, ohne validateBackupPayload, ohne
 * Rückrollen, und legte bei einem Fehler die Dokumente samt Inhalt in localStorage.
 * Jetzt: Schnappschuss lesen → in die Sicherungsform bringen → backupCrypto.restoreBackup
 * (Prüfung, Schnappschuss vor dem Wiederherstellen, ganz oder gar nicht, Schreibsperre).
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
    // Verschlüsselter Schnappschuss (Tresor): ohne Sitzung nichts anfassen.
    if (snapshot.tresor != null && !sitzung()) {
      return { success: false, blocked: false, errors: [], error: GESPERRT };
    }

    let sicherung;
    try {
      sicherung = snapshotAlsSicherung(await schnappschussOeffnen(snapshot));
    } catch {
      // Unlesbarer Schnappschuss: nichts anfassen.
      return { success: false, blocked: true, errors: ['Snapshot is not valid JSON'], error: null };
    }

    const { restoreBackup: geprueftWiederherstellen } = await import('./backupCrypto.js');
    const result = await geprueftWiederherstellen(sicherung);
    if (result.success) console.info('[backup] Restored:', backupId);
    return { success: result.success, blocked: result.blocked, errors: result.errors, error: result.error };

  } catch (e) {
    console.error('[backup] Restore failed:', e.message);
    return { success: false, blocked: false, errors: [], error: e.message };
  }
}
