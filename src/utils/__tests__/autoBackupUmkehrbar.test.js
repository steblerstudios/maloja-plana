// Zurückholen ist umkehrbar (28.12.2026). Bis dahin ersetzte eine alte Sicherung neuere Eingaben
// ohne Rückweg in der App: die damalige Kopie or5_*_prerestore las keine Stelle zurück.
// Jetzt kommt der jetzige Stand samt Dokumenten vorher als eigener Eintrag in die Liste;
// gelingt das nicht, wird nichts ersetzt. Beim Aufräumen auf fünf bleibt die gewählte Sicherung.
import { describe, it, expect, beforeEach, vi } from 'vitest';

const dateien = new Map();
let dateienOffen = true;
let lesenScheitert = false;
vi.mock('../storage.js', () => ({
  idb: {
    save: (id, dataUrl) => { dateien.set(String(id), { file: dataUrl }); return Promise.resolve(); },
    get: (id) => (lesenScheitert
      ? Promise.reject(new Error('IDB get failed'))
      : Promise.resolve(dateien.get(String(id)) || null)),
    // Wie das Original: lässt sich die Datenbank nicht öffnen, kommt [] statt eines Fehlers.
    getAllKeys: () => Promise.resolve(dateienOffen ? [...dateien.keys()] : []),
    oeffnen: () => (dateienOffen ? Promise.resolve() : Promise.reject(new Error('IDB open failed'))),
  },
}));

// Nachbau der Sicherungs-Datenbank: Schreiben und Löschen gelten erst mit tx.oncomplete.
const eintraege = new Map();
let speicherVoll = false;
let sicherungenOffen = true;
const db = {
  objectStoreNames: { contains: () => true },
  transaction() {
    const tx = { error: null };
    const offen = [];
    let geplant = false;
    const abschliessen = () => {
      if (geplant) return;
      geplant = true;
      setTimeout(() => {
        if (tx.error) { tx.onabort && tx.onabort(); return; }
        offen.forEach((f) => f());
        tx.oncomplete && tx.oncomplete();
      }, 0);
    };
    const anfrage = (wert) => {
      const req = {};
      queueMicrotask(() => { req.result = wert(); req.onsuccess && req.onsuccess(); });
      return req;
    };
    tx.objectStore = () => ({
      put: (s) => {
        if (speicherVoll) tx.error = Object.assign(new Error('Speicher voll'), { name: 'QuotaExceededError' });
        offen.push(() => eintraege.set(s.id, s));
        abschliessen();
        return anfrage(() => s.id);
      },
      delete: (id) => { offen.push(() => eintraege.delete(id)); abschliessen(); return anfrage(() => undefined); },
      get: (id) => anfrage(() => eintraege.get(id) || null),
      getAll: () => anfrage(() => [...eintraege.values()]),
    });
    return tx;
  },
};
vi.mock('../idbUtils.js', () => ({
  openIDB: () => Promise.resolve(db),
  openIDBWithStore: () => (sicherungenOffen ? Promise.resolve(db) : Promise.reject(new Error('Backup DB open failed'))),
}));

import { createBackup, importiereSicherung, listBackups, restoreBackup, STAND_NICHT_GESICHERT } from '../autoBackup.js';
import { JETZT_SPEICHERN } from '../autoSave.js';
import { _entsperrenFuerTests } from '../schreibSperre.js';

const JETZT = { basis: { canton: 'BS' } };
const PDF = 'data:application/pdf;base64,AAAA';
const alt = (n, felder = {}) => ({
  id: 'backup_' + n,
  createdAt: `2026-08-0${n}T08:00:00.000Z`,
  data: JSON.stringify({ basis: { canton: 'ZH', notiz: 'Stand ' + n } }),
  docs: '[]', reminders: '[]', contacts: '[]', merkliste: '[]', sizeBytes: 1,
  ...felder,
});
const fuelle = (anzahl) => { for (let n = 1; n <= anzahl; n++) eintraege.set('backup_' + n, alt(n)); };
const neue = () => [...eintraege.values()].filter((s) => !/^backup_\d$/.test(s.id));
const daten = () => JSON.parse(localStorage.getItem('or5_data'));

let schreibfehler;
beforeEach(() => {
  const map = new Map();
  schreibfehler = null;
  globalThis.localStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { if (schreibfehler && schreibfehler(k, String(v))) throw new Error('Quota'); map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
  };
  delete globalThis.window;
  dateien.clear();
  eintraege.clear();
  dateienOffen = true;
  lesenScheitert = false;
  speicherVoll = false;
  sicherungenOffen = true;
  _entsperrenFuerTests();
  for (const art of ['info', 'warn', 'error']) vi.spyOn(console, art).mockImplementation(() => {});
  localStorage.setItem('or5_data', JSON.stringify(JETZT));
  localStorage.setItem('or5_docs', JSON.stringify([{ id: 'd1', type: 'id' }]));
  dateien.set('d1', { file: PDF });
});

describe('Erfolg: der jetzige Stand steht als eigener Eintrag in der Liste', () => {
  it('samt Dokumenten, zuoberst, und die gewählte Sicherung ist zurück', async () => {
    fuelle(2);
    expect((await restoreBackup('backup_1')).success).toBe(true);
    expect(daten().basis.notiz).toBe('Stand 1');
    const [kopie] = neue();
    expect(JSON.parse(kopie.data)).toEqual(JETZT);
    expect(JSON.parse(kopie.docs)).toEqual([{ id: 'd1', type: 'id', data: PDF }]);
    const liste = await listBackups();
    expect(liste).toHaveLength(3);
    expect(liste[0].id).toBe(kopie.id);
  });

  it('der Rückweg stellt den Stand genau her, auch Listen, die vorher leer waren', async () => {
    eintraege.set('backup_1', alt(1, { contacts: JSON.stringify([{ id: 'k1', name: 'Amt' }]) }));
    await restoreBackup('backup_1');
    expect(JSON.parse(localStorage.getItem('or5_contacts'))).toHaveLength(1);
    const [kopie] = neue();
    _entsperrenFuerTests();
    expect((await restoreBackup(kopie.id)).success).toBe(true);
    expect(daten()).toEqual(JETZT);
    expect(JSON.parse(localStorage.getItem('or5_docs'))).toEqual([{ id: 'd1', type: 'id' }]);
    expect(JSON.parse(localStorage.getItem('or5_contacts'))).toEqual([]);
  });

  it('nimmt eine noch nicht gespeicherte Eingabe mit (Auto-Save wartet bis zu 5 s)', async () => {
    fuelle(1);
    globalThis.window = new EventTarget();
    window.addEventListener(JETZT_SPEICHERN, () => localStorage.setItem('or5_data', JSON.stringify({ basis: { canton: 'BE' } })));
    await restoreBackup('backup_1');
    expect(JSON.parse(neue()[0].data)).toEqual({ basis: { canton: 'BE' } });
  });

  it('rührt den 12-Stunden-Takt nicht an', async () => {
    fuelle(1);
    localStorage.setItem('or5_last_backup', 'x');
    await restoreBackup('backup_1');
    expect(localStorage.getItem('or5_last_backup')).toBe('x');
  });

  it('ohne jede Angabe gibt es nichts zu sichern, das Zurückholen geht trotzdem', async () => {
    fuelle(1);
    localStorage.removeItem('or5_data');
    localStorage.setItem('or5_docs', '[]');
    expect((await restoreBackup('backup_1')).success).toBe(true);
    expect(neue()).toHaveLength(0);
  });

  it('ein unlesbarer jetziger Stand versperrt das Zurückholen nicht', async () => {
    fuelle(1);
    localStorage.setItem('or5_docs', '[{kaputt');
    expect((await restoreBackup('backup_1')).success).toBe(true);
    expect(neue()[0].docs).toBe('[{kaputt');
  });
});

describe('Der jetzige Stand lässt sich nicht sichern: nichts wird ersetzt', () => {
  const unberuehrt = (r) => {
    expect(r).toMatchObject({ success: false, error: STAND_NICHT_GESICHERT });
    expect(daten()).toEqual(JETZT);
    expect(localStorage.getItem('or5_data_prerestore')).toBeNull();
    expect([...eintraege.keys()]).toEqual(['backup_1', 'backup_2', 'backup_3', 'backup_4', 'backup_5']);
  };

  it('Speicher voll', async () => {
    fuelle(5);
    speicherVoll = true;
    unberuehrt(await restoreBackup('backup_1'));
  });

  it('eine Dokument-Datei lässt sich nicht lesen', async () => {
    fuelle(5);
    lesenScheitert = true;
    unberuehrt(await restoreBackup('backup_1'));
  });

  it('die Datenbank der Dokumente lässt sich nicht öffnen (kein Eintrag ohne Dateien)', async () => {
    fuelle(5);
    dateienOffen = false;
    unberuehrt(await restoreBackup('backup_1'));
  });
});

describe('Fünf Einträge sind schon da', () => {
  it('die älteste ist gewählt: sie bleibt, die zweitälteste geht', async () => {
    fuelle(5);
    expect((await restoreBackup('backup_1')).success).toBe(true);
    expect(eintraege.size).toBe(5);
    expect(eintraege.has('backup_1')).toBe(true);
    expect(eintraege.has('backup_2')).toBe(false);
    expect(neue()).toHaveLength(1);
  });

  it('eine andere ist gewählt: die älteste geht', async () => {
    fuelle(5);
    await restoreBackup('backup_4');
    expect(eintraege.has('backup_1')).toBe(false);
    expect(eintraege.has('backup_4')).toBe(true);
    expect(eintraege.size).toBe(5);
  });

  it('mehrere der Reihe nach ansehen verdrängt den Ausgangsstand nicht: doppelte gehen zuerst', async () => {
    fuelle(5);
    const start = Date.now();
    for (let i = 1; i <= 12; i++) {
      vi.setSystemTime(start + i * 60000); // jede Kopie bekommt ihren eigenen Zeitpunkt
      const ziel = (await listBackups()).at(-1).id;
      expect((await restoreBackup(ziel)).success).toBe(true);
      _entsperrenFuerTests();
    }
    expect(eintraege.size).toBe(5);
    expect([...eintraege.values()].some((s) => s.data === JSON.stringify(JETZT))).toBe(true);
  });

  it('das Zurückholen scheitert danach: die Liste ist wie vorher', async () => {
    fuelle(5);
    schreibfehler = (k, v) => k === 'or5_data' && v.includes('Stand 1');
    const r = await restoreBackup('backup_1');
    expect(r.success).toBe(false);
    expect(daten()).toEqual(JETZT);
    expect([...eintraege.keys()].sort()).toEqual(['backup_1', 'backup_2', 'backup_3', 'backup_4', 'backup_5']);
  });

  it('die gewöhnliche Sicherung räumt weiter die älteste weg', async () => {
    fuelle(5);
    expect((await createBackup()).success).toBe(true);
    expect(eintraege.size).toBe(5);
    expect(eintraege.has('backup_1')).toBe(false);
  });
});

// Import einer Sicherungsdatei: derselbe Rückweg (28.12.2026).
describe('Import einer Sicherungsdatei', () => {
  const datei = (felder = {}) => ({
    created: '2026-06-01T08:00:00.000Z', version: '5.1',
    data: { basis: { canton: 'GE' } },
    docs: [{ id: 'd9', type: 'id', data: PDF }],
    reminders: [], contacts: [{ id: 'k1', name: 'Amt' }], merkliste: [],
    ...felder,
  });

  // Steht zuerst: die geöffnete Datenbank bleibt danach im Modul gemerkt.
  describe('die Liste lässt sich nicht öffnen', () => {
    const frisch = async () => { vi.resetModules(); return import('../autoBackup.js'); };

    it('mit Angaben auf dem Gerät: nichts wird ersetzt', async () => {
      const m = await frisch();
      sicherungenOffen = false;
      expect(await m.importiereSicherung(datei())).toMatchObject({ success: false, error: STAND_NICHT_GESICHERT });
      expect(daten()).toEqual(JETZT);
    });

    it('auf einem leeren Gerät gibt es nichts zu verlieren: der Import geht', async () => {
      const m = await frisch();
      sicherungenOffen = false;
      localStorage.removeItem('or5_data');
      localStorage.removeItem('or5_docs');
      expect((await m.importiereSicherung(datei())).success).toBe(true);
      expect(daten().basis.canton).toBe('GE');
    });
  });

  it('Erfolg: der bisherige Stand steht samt Dokumenten zuoberst in der Liste und lässt sich zurückholen', async () => {
    fuelle(2);
    expect((await importiereSicherung(datei())).success).toBe(true);
    expect(daten().basis.canton).toBe('GE');
    const [kopie] = neue();
    expect(JSON.parse(kopie.data)).toEqual(JETZT);
    expect(JSON.parse(kopie.docs)).toEqual([{ id: 'd1', type: 'id', data: PDF }]);
    expect((await listBackups())[0].id).toBe(kopie.id);

    _entsperrenFuerTests();
    expect((await restoreBackup(kopie.id)).success).toBe(true);
    expect(daten()).toEqual(JETZT);
    expect(JSON.parse(localStorage.getItem('or5_docs'))).toEqual([{ id: 'd1', type: 'id' }]);
    expect(JSON.parse(localStorage.getItem('or5_contacts'))).toEqual([]);
  });

  it('nimmt eine noch nicht gespeicherte Eingabe mit', async () => {
    globalThis.window = new EventTarget();
    window.addEventListener(JETZT_SPEICHERN, () => localStorage.setItem('or5_data', JSON.stringify({ basis: { canton: 'BE' } })));
    await importiereSicherung(datei());
    expect(JSON.parse(neue()[0].data)).toEqual({ basis: { canton: 'BE' } });
  });

  it('Speicher voll: nichts wird ersetzt, die Liste ist wie vorher', async () => {
    fuelle(5);
    speicherVoll = true;
    expect(await importiereSicherung(datei())).toMatchObject({ success: false, error: STAND_NICHT_GESICHERT });
    expect(daten()).toEqual(JETZT);
    expect(dateien.has('d9')).toBe(false);
    expect([...eintraege.keys()]).toEqual(['backup_1', 'backup_2', 'backup_3', 'backup_4', 'backup_5']);
  });

  it('fünf Einträge sind schon da: der älteste geht, der bisherige Stand bleibt', async () => {
    fuelle(5);
    expect((await importiereSicherung(datei())).success).toBe(true);
    expect(eintraege.size).toBe(5);
    expect(eintraege.has('backup_1')).toBe(false);
    expect(JSON.parse(neue()[0].data)).toEqual(JETZT);
  });

  it('passt der Aufbau nicht, bleibt keine Kopie zurück', async () => {
    fuelle(5);
    const r = await importiereSicherung(datei({ data: 'kaputt' }));
    expect(r).toMatchObject({ success: false, blocked: true });
    expect(r.errors.length).toBeGreaterThan(0);
    expect(daten()).toEqual(JETZT);
    expect(eintraege.size).toBe(5);
    expect(neue()).toHaveLength(0);
  });

  it('scheitert das Schreiben danach, ist alles wie vorher', async () => {
    fuelle(5);
    schreibfehler = (k, v) => k === 'or5_data' && v.includes('GE');
    expect((await importiereSicherung(datei())).success).toBe(false);
    expect(daten()).toEqual(JETZT);
    expect([...eintraege.keys()].sort()).toEqual(['backup_1', 'backup_2', 'backup_3', 'backup_4', 'backup_5']);
  });
});
