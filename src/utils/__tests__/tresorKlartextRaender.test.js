// Tresor Phase 2b-UI, Abschnitt 2 · Klartext-Ränder (docs/design/tresor-2b-ui-plan.md).
//
// Ziel: nach activateTresor liegt der Inhalt der fünf persönlichen Stores nirgends mehr im
// Klartext — weder in localStorage noch in IndexedDB (Dok-Blobs, automatische
// Schnappschüsse) noch im Cache der geteilten Dateien. Und bei aktivem Tresor entsteht
// keine neue Klartext-Kopie. Ausschalten stellt alles wieder her.
//
// Die Durchsuchung sucht einen Testwert, nicht bestimmte Schlüssel: so fällt auch eine
// Kopie auf, an die heute niemand denkt.
import { describe, it, expect, beforeEach, vi } from 'vitest';

const TESTWERT = 'KLARTEXT-SPUR-4711';

// ── Dokument-Blobs (utils/storage.js) als In-Memory-Map ──
const idbMap = new Map();
vi.mock('../storage.js', () => ({
  idb: {
    save: (id, file) => { idbMap.set(String(id), { file }); return Promise.resolve(); },
    get: (id) => Promise.resolve(idbMap.has(String(id)) ? idbMap.get(String(id)) : null),
    delete: (id) => { idbMap.delete(String(id)); return Promise.resolve(); },
    getAllKeys: () => Promise.resolve([...idbMap.keys()]),
  },
}));

// ── Schnappschuss-Datenbank (maloja-plana-backups): kleiner Nachbau ──
// Wie ein Browser: Anfragen melden sich in einer Mikroaufgabe, die Transaktion
// schliesst danach (Makroaufgabe).
const backupDb = (() => {
  const snapshots = new Map();
  const anfrage = (wert) => {
    const req = {};
    queueMicrotask(() => { req.result = wert(); req.onsuccess && req.onsuccess(); });
    return req;
  };
  return {
    snapshots,
    objectStoreNames: { contains: () => true },
    transaction() {
      const tx = { error: null };
      const store = {
        put(snap) { snapshots.set(snap.id, structuredClone(snap)); return anfrage(() => snap.id); },
        get: (id) => anfrage(() => (snapshots.has(id) ? structuredClone(snapshots.get(id)) : null)),
        getAll: () => anfrage(() => [...snapshots.values()].map((s) => structuredClone(s))),
        delete: (id) => anfrage(() => { snapshots.delete(id); }),
        index: () => ({ getAllKeys: () => anfrage(() => [...snapshots.keys()]) }),
      };
      tx.objectStore = () => store;
      setTimeout(() => tx.oncomplete && tx.oncomplete(), 0);
      return tx;
    },
  };
})();
vi.mock('../idbUtils.js', () => ({
  openIDB: () => Promise.resolve(backupDb),
  openIDBWithStore: () => Promise.resolve(backupDb),
}));

import { activateTresor, deactivateTresor } from '../secureStore.js';
import { tresorAktiv, sitzung, sitzungBeenden } from '../tresorSitzung.js';
import { createManualBackup, restoreBackup, compareWithBackup, schnappschussOeffnen } from '../autoBackup.js';
import { migrateData } from '../dataMigration.js';
import { createPreRestoreSnapshot } from '../prerestore.js';
import { saveDocBlob, getDocBlob, hydrateDocs } from '../docBlobs.js';
import { dateienInEingang, GETEILT_CACHE } from '../teilenEmpfang.js';
import { _entsperrenFuerTests } from '../schreibSperre.js';

// ── localStorage und Cache-API (Node hat beides nicht) ──
function installLocalStorageMock() {
  const map = new Map();
  globalThis.localStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
    clear: () => map.clear(),
    key: (i) => [...map.keys()][i] ?? null,
    get length() { return map.size; },
  };
  return map;
}

function installCachesMock() {
  const alle = new Map(); // name → Map(url → Response)
  const oeffnen = (name) => {
    if (!alle.has(name)) alle.set(name, new Map());
    const eintraege = alle.get(name);
    return {
      put: async (url, antwort) => { eintraege.set(String(url), antwort); },
      keys: async () => [...eintraege.keys()].map((url) => ({ url })),
      match: async (anfrage) => {
        const a = eintraege.get(typeof anfrage === 'string' ? anfrage : anfrage.url);
        return a ? a.clone() : undefined;
      },
      delete: async (anfrage) => eintraege.delete(typeof anfrage === 'string' ? anfrage : anfrage.url),
    };
  };
  globalThis.caches = {
    open: async (name) => oeffnen(name),
    delete: async (name) => alle.delete(name),
    keys: async () => [...alle.keys()],
    _alle: alle,
  };
}

// Durchsucht jeden Ort, an dem Maloja Daten ablegt, nach dem Testwert.
// Gibt die Fundstellen zurück (leer = sauber).
async function fundstellen() {
  const funde = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (String(localStorage.getItem(k)).includes(TESTWERT)) funde.push('localStorage:' + k);
  }
  for (const [id, rec] of idbMap) {
    if (JSON.stringify(rec).includes(TESTWERT)) funde.push('idb-dokumente:' + id);
  }
  for (const [id, snap] of backupDb.snapshots) {
    if (JSON.stringify(snap).includes(TESTWERT)) funde.push('idb-schnappschuss:' + id);
  }
  for (const [name, eintraege] of globalThis.caches._alle) {
    for (const [url, antwort] of eintraege) {
      if ((await antwort.clone().text()).includes(TESTWERT)) funde.push('cache:' + name + ':' + url);
    }
  }
  return funde;
}

const PW = 'ein ganzer langer Merksatz';
const OK = { backupConfirmed: true };
const DATEN = { _version: 5, basis: { canton: 'BS', notiz: TESTWERT } };
const BLOB = 'data:text/plain;base64,' + TESTWERT;

// Füllt alle bekannten Klartext-Orte mit dem Testwert.
async function alleOrteFuellen() {
  localStorage.setItem('or5_data', JSON.stringify(DATEN));
  localStorage.setItem('or5_docs', JSON.stringify([{ id: 'd1', type: 'id' }]));
  localStorage.setItem('or5_reminders', JSON.stringify([{ id: 'r1', text: TESTWERT }]));
  localStorage.setItem('or5_merkliste', JSON.stringify([{ id: 'm1', text: TESTWERT }]));
  localStorage.setItem('or5_contacts', JSON.stringify([{ id: 'c1', name: TESTWERT }]));
  await saveDocBlob('d1', BLOB);
  await saveDocBlob('w1', BLOB); // Waise: Datei ohne Eintrag in or5_docs
  createPreRestoreSnapshot(); // or5_*_prerestore
  migrateData({ basis: { notiz: TESTWERT } }); // or5_data_premigration (Version 0)
  const sicherung = await createManualBackup(); // Schnappschuss in IndexedDB
  expect(sicherung.success).toBe(true);
  await dateienInEingang([new Blob([TESTWERT], { type: 'text/plain' })]); // geteilte Datei
}

describe('Tresor · Klartext-Ränder (Abschnitt 2)', { timeout: 30_000 }, () => {
  beforeEach(() => {
    installLocalStorageMock();
    installCachesMock();
    idbMap.clear();
    backupDb.snapshots.clear();
    sitzungBeenden();
    _entsperrenFuerTests();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  it('Gegenprobe: vor dem Einschalten findet die Durchsuchung den Testwert an jedem Ort', async () => {
    await alleOrteFuellen();
    const funde = await fundstellen();
    expect(funde).toEqual(expect.arrayContaining([
      'localStorage:or5_data',
      'localStorage:or5_data_prerestore',
      'localStorage:or5_data_premigration',
      'idb-dokumente:d1',
      'idb-dokumente:w1',
    ]));
    expect(funde.some((f) => f.startsWith('idb-schnappschuss:'))).toBe(true);
    expect(funde.some((f) => f.startsWith('cache:' + GETEILT_CACHE))).toBe(true);
  });

  it('nach activateTresor liegt der Testwert nirgends mehr im Klartext', async () => {
    await alleOrteFuellen();
    await activateTresor(PW, OK);
    expect(await fundstellen()).toEqual([]);
    // Der Schnappschuss ist nicht weg, sondern verschlüsselt (E2): Rückfallpunkt bleibt.
    expect(backupDb.snapshots.size).toBe(1);
  });

  it('Einschalten setzt die Sitzung, der Schlüssel liegt nur im Arbeitsspeicher', async () => {
    await alleOrteFuellen();
    await activateTresor(PW, OK);
    expect(tresorAktiv()).toBe(true);
    expect(sitzung()?.key).toBeTruthy();
  });

  describe('bei aktivem Tresor entsteht keine neue Klartext-Kopie', () => {
    beforeEach(async () => {
      await alleOrteFuellen();
      await activateTresor(PW, OK);
    });

    it('Dok-Blob wird verschlüsselt gespeichert und entschlüsselt gelesen', async () => {
      await saveDocBlob('d2', BLOB);
      expect(await fundstellen()).toEqual([]);
      expect(await getDocBlob('d2')).toBe(BLOB);
      const [doc] = await hydrateDocs([{ id: 'd2' }]);
      expect(doc.data).toBe(BLOB);
    });

    it('Datenumzug legt keine or5_data_premigration an', () => {
      const r = migrateData({ basis: { notiz: TESTWERT } });
      expect(r.migrated).toBe(true);
      expect(localStorage.getItem('or5_data_premigration')).toBeNull();
    });

    it('Vor-Wiederherstellen-Kopie wird nicht in localStorage geschrieben', async () => {
      // Abschnitt 3 liefert die Stores aus dem Arbeitsspeicher; hier gespielt über
      // localStorage, damit die Schicht etwas zu lesen hat.
      localStorage.setItem('or5_data', JSON.stringify(DATEN));
      createPreRestoreSnapshot();
      localStorage.removeItem('or5_data');
      expect(localStorage.getItem('or5_data_prerestore')).toBeNull();
      expect(localStorage.getItem('or5_prerestore_date')).toBeNull();
      expect(await fundstellen()).toEqual([]);
    });

    it('neuer Schnappschuss wird verschlüsselt angelegt und lässt sich öffnen', async () => {
      await saveDocBlob('d5', BLOB); // verschlüsselt in IndexedDB
      localStorage.setItem('or5_data', JSON.stringify(DATEN));
      localStorage.setItem('or5_docs', JSON.stringify([{ id: 'd5', type: 'id' }]));
      const r = await createManualBackup();
      localStorage.removeItem('or5_data');
      localStorage.removeItem('or5_docs');
      expect(r.success).toBe(true);
      expect(await fundstellen()).toEqual([]);

      const roh = backupDb.snapshots.get(r.id);
      expect(roh.tresor).toEqual(expect.any(String));
      expect(roh.data).toBeUndefined();

      const offen = await schnappschussOeffnen(roh);
      expect(JSON.parse(offen.data)).toEqual(DATEN);
      expect(JSON.parse(offen.docs)[0].data).toBe(BLOB); // Datei mit hydriert
      expect(offen.id).toBe(r.id);

      // Vergleichen arbeitet mit dem entschlüsselten Stand.
      const diff = await compareWithBackup(r.id);
      expect(diff.removed.some((e) => e.field === 'notiz')).toBe(true);
    });
  });

  describe('gesperrt (Tresor aktiv, keine Sitzung)', () => {
    beforeEach(async () => {
      await alleOrteFuellen();
      await activateTresor(PW, OK);
      sitzungBeenden();
    });

    it('Dok-Blob speichern verweigert statt Klartext zu schreiben', async () => {
      await expect(saveDocBlob('d3', BLOB)).rejects.toThrow(/gesperrt/i);
      expect(idbMap.has('d3')).toBe(false);
    });

    it('verschlüsselter Dok-Blob liest sich als fehlend, nicht als Chiffrat', async () => {
      const ids = [...idbMap.keys()];
      for (const id of ids) expect(await getDocBlob(id)).toBeNull();
    });

    it('Schnappschuss wird nicht angelegt', async () => {
      localStorage.setItem('or5_data', JSON.stringify(DATEN));
      const r = await createManualBackup();
      localStorage.removeItem('or5_data');
      expect(r).toMatchObject({ success: false, error: 'tresor_gesperrt' });
      expect(backupDb.snapshots.size).toBe(1);
    });

    it('verschlüsselter Schnappschuss lässt sich ohne Sitzung nicht zurückspielen', async () => {
      const [id] = backupDb.snapshots.keys();
      const r = await restoreBackup(id);
      expect(r).toMatchObject({ success: false, error: 'tresor_gesperrt' });
      expect(await fundstellen()).toEqual([]);
    });
  });

  it('Ausschalten stellt Stores, Dok-Blobs und Schnappschüsse wieder her', async () => {
    await alleOrteFuellen();
    const [snapId] = backupDb.snapshots.keys();
    await activateTresor(PW, OK);
    await saveDocBlob('d2', BLOB); // während der Tresor-Zeit neu dazugekommen

    await deactivateTresor(PW);

    expect(tresorAktiv()).toBe(false);
    expect(sitzung()).toBeNull();
    expect(JSON.parse(localStorage.getItem('or5_data'))).toEqual(DATEN);
    expect(idbMap.get('d1').file).toBe(BLOB);
    expect(idbMap.get('d2').file).toBe(BLOB); // auch der verschlüsselt gespeicherte
    expect(idbMap.get('w1').file).toBe(BLOB); // und die Waise, die beim Einschalten verschlüsselt wurde
    const snap = backupDb.snapshots.get(snapId);
    expect(snap.tresor).toBeUndefined();
    expect(JSON.parse(snap.data)).toEqual(DATEN);

    // … und lässt sich wie vorher zurückspielen.
    localStorage.setItem('or5_data', JSON.stringify({ _version: 5, basis: { canton: 'ZH' } }));
    const r = await restoreBackup(snapId);
    expect(r).toMatchObject({ success: true, errors: [] });
    expect(JSON.parse(localStorage.getItem('or5_data'))).toEqual(DATEN);
  });

  it('ohne Tresor ändert sich nichts: Klartext-Schnappschuss, Kopien wie bisher', async () => {
    await alleOrteFuellen();
    const [snap] = backupDb.snapshots.values();
    expect(snap.tresor).toBeUndefined();
    expect(JSON.parse(snap.data)).toEqual(DATEN);
    expect(idbMap.get('d1').file).toBe(BLOB);
    expect(localStorage.getItem('or5_data_premigration')).toContain(TESTWERT);
  });
});
