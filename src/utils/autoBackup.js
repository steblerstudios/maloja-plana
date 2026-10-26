// ─── Automatic Local Backup ─────────────────────────────────
// Creates periodic snapshots of or5_data and or5_docs in IndexedDB.
// Keeps up to 5 rolling backups (MAX_BACKUPS; at most one per 12 hours).
// Restores are manual — user must explicitly trigger.
//
// Storage: IndexedDB 'maloja-plana-backups' store.
// No network. No cloud. Fully local.
import { hydrateDocs, saveDocBlob, splitDocsForMigration } from './docBlobs.js';
import { openIDB, openIDBWithStore } from './idbUtils.js';
import { createPreRestoreSnapshot } from './prerestore.js';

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
  const raw = localStorage.getItem('or5_docs');
  try {
    const parsed = JSON.parse(raw || '[]');
    return JSON.stringify(await hydrateDocs(parsed));
  } catch {
    return raw;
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

  try {
    const data = localStorage.getItem('or5_data');
    const reminders = localStorage.getItem('or5_reminders');
    const contacts = localStorage.getItem('or5_contacts');
    const merkliste = localStorage.getItem('or5_merkliste');
    const haus = localStorage.getItem('or5_haus');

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
      haus,       // raw JSON string («Mein Zuhause»)
      sizeBytes: (data?.length || 0) + (docs?.length || 0) + (reminders?.length || 0) + (contacts?.length || 0) + (merkliste?.length || 0) + (haus?.length || 0),
    };

    const db = await openBackupDB();
    const tx = db.transaction(BACKUP_STORE, 'readwrite');
    const store = tx.objectStore(BACKUP_STORE);

    await new Promise((resolve, reject) => {
      const req = store.put(snapshot);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(new Error('Backup write failed'));
    });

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
 * Returns array of { id, createdAt, sizeBytes } sorted newest first.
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
    return [];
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

    if (!snapshot || !snapshot.data) return { added: [], removed: [], changed: [] };

    const oldData = JSON.parse(snapshot.data);
    const currentRaw = localStorage.getItem('or5_data');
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
  try {
    const data = localStorage.getItem('or5_data');
    const reminders = localStorage.getItem('or5_reminders');
    const contacts = localStorage.getItem('or5_contacts');
    const merkliste = localStorage.getItem('or5_merkliste');
    const haus = localStorage.getItem('or5_haus');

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
      haus,
      sizeBytes: (data?.length || 0) + (docs?.length || 0) + (reminders?.length || 0) + (contacts?.length || 0) + (merkliste?.length || 0) + (haus?.length || 0),
      manual: true,
    };

    const db = await openBackupDB();
    const tx = db.transaction(BACKUP_STORE, 'readwrite');
    const store = tx.objectStore(BACKUP_STORE);

    await new Promise((resolve, reject) => {
      const req = store.put(snapshot);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(new Error('Manual backup write failed'));
    });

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
 * Restore a backup by ID.
 * Writes snapshot data back to localStorage keys.
 * Returns { success, error }
 *
 * IMPORTANT: This overwrites current or5_data and or5_docs.
 * Caller should confirm with user before calling.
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
      return { success: false, error: 'not_found' };
    }

    // Safety: vollständiger Schnappschuss vor dem Wiederherstellen (K61). Scheitert
    // er (z. B. Speicher voll), wird nichts überschrieben.
    try {
      createPreRestoreSnapshot();
    } catch (e) {
      return { success: false, error: (e && e.message) || String(e) };
    }

    // Restore
    if (snapshot.data) localStorage.setItem('or5_data', snapshot.data);
    if (snapshot.docs) {
      // Snapshot-Blobs zurück nach IndexedDB, or5_docs nur Metadaten.
      try {
        const { metaDocs, blobs } = splitDocsForMigration(JSON.parse(snapshot.docs));
        for (const [id, dataUrl] of Object.entries(blobs)) {
          await saveDocBlob(id, dataUrl);
        }
        localStorage.setItem('or5_docs', JSON.stringify(metaDocs));
      } catch {
        localStorage.setItem('or5_docs', snapshot.docs);
      }
    }
    if (snapshot.reminders) localStorage.setItem('or5_reminders', snapshot.reminders);
    // Rückwärtskompatibel: ältere Snapshots ohne diese Felder lassen die
    // aktuellen Werte unangetastet (kein Überschreiben mit leer).
    if (snapshot.contacts) localStorage.setItem('or5_contacts', snapshot.contacts);
    if (snapshot.merkliste) localStorage.setItem('or5_merkliste', snapshot.merkliste);
    if (snapshot.haus) localStorage.setItem('or5_haus', snapshot.haus);

    console.info('[backup] Restored:', backupId);
    return { success: true, error: null };

  } catch (e) {
    console.error('[backup] Restore failed:', e.message);
    return { success: false, error: e.message };
  }
}
