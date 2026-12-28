// Architektur-Durchsicht 29.11.2026 · zwei Fehler in der Auto-Sicherung.
//
// 1 · createBackup meldete Erfolg schon bei req.onsuccess. Bricht die Transaktion danach ab
//     (Speicher voll), war die Sicherung gemeldet und der 12-h-Zeitstempel gesetzt, aber nicht da.
// 2 · Nach einer Wiederherstellung hält die App bis zum Neuladen noch den alten Stand. Das
//     Auto-Save («beim Verlassen», also auch beim Neuladen) durfte ihn zurückschreiben.
//     Dazu: autoBackup.restoreBackup schrieb ungeprüft und ohne Rückrollen — jetzt derselbe
//     Weg wie der Datei-Import (backupCrypto.restoreBackup).
import { describe, it, expect, beforeEach, vi } from 'vitest';

// Dokument-Dateien (utils/storage.js) — gleiches Muster wie backupRestore.test.js.
const idbMap = new Map();
vi.mock('../storage.js', () => ({
  idb: {
    save: (id, dataUrl) => { idbMap.set(String(id), { file: dataUrl }); return Promise.resolve(); },
    get: (id) => Promise.resolve(idbMap.has(String(id)) ? idbMap.get(String(id)) : null),
    delete: (id) => { idbMap.delete(String(id)); return Promise.resolve(); },
    getAllKeys: () => Promise.resolve([...idbMap.keys()]),
  },
}));

// Backup-Datenbank: ein Nachbau mit der Reihenfolge eines echten Browsers —
// erst req.onsuccess (Mikroaufgabe), DANACH tx.oncomplete oder tx.onabort (Makroaufgabe).
const ablauf = [];
const backupDb = (() => {
  const snapshots = new Map();
  let naechsterAbbruch = false;
  const anfrage = (wert) => {
    const req = {};
    queueMicrotask(() => { req.result = wert(); req.onsuccess && req.onsuccess(); });
    return req;
  };
  return {
    snapshots,
    abbrechenBeimNaechstenSchreiben() { naechsterAbbruch = true; },
    objectStoreNames: { contains: () => true },
    transaction() {
      const tx = { error: null };
      const store = {
        put(snap) {
          const req = {};
          queueMicrotask(() => {
            ablauf.push('put-onsuccess');
            req.onsuccess && req.onsuccess();
            setTimeout(() => {
              if (naechsterAbbruch) {
                naechsterAbbruch = false;
                tx.error = Object.assign(new Error('Speicher voll'), { name: 'QuotaExceededError' });
                ablauf.push('tx-onabort');
                tx.onabort && tx.onabort();
              } else {
                snapshots.set(snap.id, snap);
                ablauf.push('tx-oncomplete');
                tx.oncomplete && tx.oncomplete();
              }
            }, 0);
          });
          return req;
        },
        get: (id) => anfrage(() => snapshots.get(id) || null),
        getAll: () => anfrage(() => [...snapshots.values()]),
        delete: (id) => { snapshots.delete(id); setTimeout(() => tx.oncomplete && tx.oncomplete(), 0); },
        index: () => ({ getAllKeys: () => anfrage(() => [...snapshots.keys()]) }),
      };
      tx.objectStore = () => store;
      return tx;
    },
  };
})();
vi.mock('../idbUtils.js', () => ({
  openIDB: () => Promise.resolve(backupDb),
  openIDBWithStore: () => Promise.resolve(backupDb),
}));

import { createBackup, restoreBackup, snapshotAlsSicherung } from '../autoBackup.js';
import { speichereFallsOffen } from '../autoSave.js';
import { istSchreibGesperrt, _entsperrenFuerTests } from '../schreibSperre.js';

function installLocalStorageMock() {
  const map = new Map();
  globalThis.localStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => {
      if (k === 'or5_last_backup') ablauf.push('zeitstempel');
      map.set(k, String(v));
    },
    removeItem: (k) => { map.delete(k); },
    clear: () => map.clear(),
    key: (i) => [...map.keys()][i] ?? null,
    get length() { return map.size; },
  };
  return map;
}

const VORHER = { basis: { canton: 'BS' } };
const NACHHER = { basis: { canton: 'ZH' } };

const schnappschuss = (felder = {}) => ({
  id: 'backup_1',
  createdAt: '2026-11-20T08:00:00.000Z',
  data: JSON.stringify(NACHHER),
  docs: JSON.stringify([{ id: 'd1', type: 'id', data: 'data:application/pdf;base64,AAAA' }]),
  reminders: JSON.stringify([]),
  contacts: null,
  merkliste: JSON.stringify([{ id: 'm1', text: 'nachher' }]),
  sizeBytes: 1,
  ...felder,
});

let map;
beforeEach(() => {
  map = installLocalStorageMock();
  idbMap.clear();
  backupDb.snapshots.clear();
  ablauf.length = 0;
  _entsperrenFuerTests();
  vi.spyOn(console, 'info').mockImplementation(() => {});
  vi.spyOn(console, 'warn').mockImplementation(() => {});
  vi.spyOn(console, 'error').mockImplementation(() => {});
  localStorage.setItem('or5_data', JSON.stringify(VORHER));
  localStorage.setItem('or5_docs', JSON.stringify([]));
});

describe('createBackup — Erfolg erst, wenn die Transaktion festgeschrieben ist', () => {
  it('setzt den Zeitstempel erst nach tx.oncomplete, nicht schon bei req.onsuccess', async () => {
    const r = await createBackup();
    expect(r.success).toBe(true);
    expect(ablauf).toEqual(['put-onsuccess', 'tx-oncomplete', 'zeitstempel']);
    expect(backupDb.snapshots.has(r.id)).toBe(true);
  });

  it('bricht die Transaktion nach req.onsuccess ab, meldet es keinen Erfolg und setzt keinen Zeitstempel', async () => {
    backupDb.abbrechenBeimNaechstenSchreiben();
    const r = await createBackup();
    expect(r.success).toBe(false);
    expect(r.error).toBe('Speicher voll');
    expect(map.has('or5_last_backup')).toBe(false);
    expect(backupDb.snapshots.size).toBe(0);
  });
});

describe('restoreBackup (Auto-Sicherung) — derselbe geprüfte Weg wie der Datei-Import', () => {
  it('stellt wieder her: Angaben, Datei nach IndexedDB, nur Metadaten in or5_docs, keine Kopie in localStorage', async () => {
    backupDb.snapshots.set('backup_1', schnappschuss());
    const r = await restoreBackup('backup_1');
    expect(r.success).toBe(true);
    expect(JSON.parse(localStorage.getItem('or5_data'))).toEqual(NACHHER);
    expect([...map.keys()].filter((k) => k.includes('prerestore'))).toEqual([]);
    expect(idbMap.get('d1')).toEqual({ file: 'data:application/pdf;base64,AAAA' });
    expect(JSON.parse(localStorage.getItem('or5_docs'))[0].data).toBeUndefined();
  });

  it('lässt Felder, die ein älterer Schnappschuss nicht kennt, unangetastet', async () => {
    localStorage.setItem('or5_contacts', JSON.stringify([{ id: 'k0', name: 'bleibt' }]));
    backupDb.snapshots.set('backup_1', schnappschuss({ contacts: null }));
    expect((await restoreBackup('backup_1')).success).toBe(true);
    expect(JSON.parse(localStorage.getItem('or5_contacts'))).toEqual([{ id: 'k0', name: 'bleibt' }]);
  });

  it('weist einen ungültigen Schnappschuss ab und schreibt nichts', async () => {
    backupDb.snapshots.set('backup_1', schnappschuss({ docs: JSON.stringify({ kein: 'array' }) }));
    const r = await restoreBackup('backup_1');
    expect(r.success).toBe(false);
    expect(r.blocked).toBe(true);
    expect(JSON.parse(localStorage.getItem('or5_data'))).toEqual(VORHER);
    expect(map.has('or5_data_prerestore')).toBe(false);
  });

  it('weist kaputtes JSON ab und schreibt nichts (früher: Dokumente samt Inhalt in localStorage)', async () => {
    backupDb.snapshots.set('backup_1', schnappschuss({ docs: '[{kaputt' }));
    const r = await restoreBackup('backup_1');
    expect(r.success).toBe(false);
    expect(r.blocked).toBe(true);
    expect(JSON.parse(localStorage.getItem('or5_data'))).toEqual(VORHER);
    expect(localStorage.getItem('or5_docs')).toBe('[]');
  });

  it('meldet einen fehlenden Schnappschuss', async () => {
    const r = await restoreBackup('gibt_es_nicht');
    expect(r).toMatchObject({ success: false, error: 'not_found' });
  });

  it('snapshotAlsSicherung: null wird zu «fehlt», nicht zu «leer»', () => {
    const s = snapshotAlsSicherung(schnappschuss({ contacts: null, merkliste: undefined }));
    expect(s.contacts).toBeUndefined();
    expect(s.merkliste).toBeUndefined();
    expect(s.data).toEqual(NACHHER);
  });
});

describe('Schreibsperre nach dem Wiederherstellen — der alte Stand kommt nicht zurück', () => {
  it('nach gelungener Wiederherstellung schreibt das Auto-Save den alten Stand nicht mehr', async () => {
    backupDb.snapshots.set('backup_1', schnappschuss());
    expect((await restoreBackup('backup_1')).success).toBe(true);
    expect(istSchreibGesperrt()).toBe(true);

    // Die App hält noch den alten Stand mit einer ungespeicherten Eingabe — wie beim
    // «pagehide» während der 1,5 s bis zum Neuladen.
    const alterStand = { basis: { canton: 'BS', name: 'gerade getippt' } };
    const zuletzt = { data: VORHER, docs: [] };
    const r = speichereFallsOffen({ storage: localStorage, data: alterStand, documents: [], zuletzt, fremdGeaendert: false });
    expect(r.status).toBe('gesperrt');
    expect(JSON.parse(localStorage.getItem('or5_data'))).toEqual(NACHHER);
  });

  it('nach abgewiesener Wiederherstellung bleibt das Speichern frei', async () => {
    backupDb.snapshots.set('backup_1', schnappschuss({ docs: '[{kaputt' }));
    await restoreBackup('backup_1');
    expect(istSchreibGesperrt()).toBe(false);
    const zuletzt = { data: VORHER, docs: [] };
    const r = speichereFallsOffen({ storage: localStorage, data: { basis: { canton: 'BE' } }, documents: [], zuletzt, fremdGeaendert: false });
    expect(r.status).toBe('gespeichert');
  });
});
