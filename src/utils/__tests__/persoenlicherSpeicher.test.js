// Tresor 2b-UI, Abschnitt 1 · Die Speicher-Schicht reicht ohne Tresor 1:1 an
// localStorage durch: gleiche Strings, gleiche Fehler, gleiches `storage`-Ereignis.
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  PERSOENLICHE_SCHLUESSEL, lesen, schreiben, entfernen, abonnieren,
} from '../persoenlicherSpeicher.js';
import { TRESOR_STORES } from '../secureStore.js';

// Node hat weder localStorage noch window: kleiner Ersatz wie in den übrigen Speicher-Tests.
// Die Methoden liegen auf dem Prototyp, damit sich die Sperre des Löschwegs nachstellen lässt.
class SpeicherErsatz {
  constructor() { this.m = new Map(); }
  getItem(k) { return this.m.has(k) ? this.m.get(k) : null; }
  setItem(k, v) { this.m.set(k, String(v)); }
  removeItem(k) { this.m.delete(k); }
  clear() { this.m.clear(); }
}
globalThis.localStorage = new SpeicherErsatz();
globalThis.window = new EventTarget();

// Das `storage`-Ereignis eines anderen Tabs (Node kennt StorageEvent nicht).
const sende = (key) => {
  const e = new Event('storage');
  e.key = key;
  window.dispatchEvent(e);
};

describe('persoenlicherSpeicher · Schlüssel', () => {
  it('kennt genau die fünf Tresor-Schlüssel, und secureStore nutzt dieselbe Liste', () => {
    expect([...PERSOENLICHE_SCHLUESSEL]).toEqual(
      ['or5_data', 'or5_docs', 'or5_reminders', 'or5_merkliste', 'or5_contacts'],
    );
    expect(TRESOR_STORES).toBe(PERSOENLICHE_SCHLUESSEL);
    expect(Object.isFrozen(PERSOENLICHE_SCHLUESSEL)).toBe(true);
  });

  it('weist fremde Schlüssel ab, statt sie still durchzureichen', () => {
    for (const f of [
      () => lesen('or5_theme'),
      () => schreiben('or5_lang', 'de'),
      () => entfernen('or5_data_prerestore'),
      () => abonnieren('or5_loeschsignal', () => {}),
    ]) expect(f).toThrow(/kein persönlicher Schlüssel/);
  });
});

describe('persoenlicherSpeicher · ohne Tresor wie localStorage', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it('liest null, wenn nichts da ist', () => {
    for (const k of PERSOENLICHE_SCHLUESSEL) expect(lesen(k)).toBeNull();
  });

  it('schreibt und liest denselben rohen String, sichtbar auch in localStorage', () => {
    const roh = '{"basis":{"canton":"BE"},"ü":"ä"}';
    schreiben('or5_data', roh);
    expect(lesen('or5_data')).toBe(roh);
    expect(localStorage.getItem('or5_data')).toBe(roh);
    localStorage.setItem('or5_merkliste', '[1]');
    expect(lesen('or5_merkliste')).toBe('[1]');
  });

  it('entfernt den Schlüssel', () => {
    schreiben('or5_contacts', '[]');
    entfernen('or5_contacts');
    expect(localStorage.getItem('or5_contacts')).toBeNull();
  });

  it('reicht Fehler des Speichers unverändert weiter (Aufrufer fangen sie wie bisher)', () => {
    const voll = new Error('Speicher voll');
    vi.spyOn(SpeicherErsatz.prototype, 'setItem').mockImplementation(() => { throw voll; });
    expect(() => schreiben('or5_docs', '[]')).toThrow(voll);
    vi.spyOn(SpeicherErsatz.prototype, 'getItem').mockImplementation(() => { throw new Error('gesperrt'); });
    expect(() => lesen('or5_docs')).toThrow('gesperrt');
  });

  it('schlägt setItem bei jedem Aufruf frisch nach (Sperre des Löschwegs greift)', () => {
    const proto = Object.getPrototypeOf(localStorage);
    const original = proto.setItem;
    try {
      proto.setItem = () => {};
      schreiben('or5_data', '{"neu":1}');
      expect(localStorage.getItem('or5_data')).toBeNull();
    } finally {
      proto.setItem = original;
    }
  });

  it('nimmt einen ausgetauschten localStorage zur Aufrufzeit', () => {
    const fake = { getItem: vi.fn(() => 'aus dem Ersatz'), setItem: vi.fn(), removeItem: vi.fn() };
    vi.stubGlobal('localStorage', fake);
    try {
      expect(lesen('or5_reminders')).toBe('aus dem Ersatz');
      schreiben('or5_reminders', '[]');
      entfernen('or5_reminders');
      expect(fake.setItem).toHaveBeenCalledWith('or5_reminders', '[]');
      expect(fake.removeItem).toHaveBeenCalledWith('or5_reminders');
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('persoenlicherSpeicher · abonnieren (Abgleich zwischen Tabs)', () => {
  it('meldet eine Änderung genau dieses Schlüssels aus einem anderen Tab', () => {
    const fn = vi.fn();
    const ab = abonnieren('or5_merkliste', fn);
    sende('or5_merkliste');
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn.mock.calls[0][0].key).toBe('or5_merkliste');
    ab();
  });

  it('meldet localStorage.clear() in einem anderen Tab (key null)', () => {
    const fn = vi.fn();
    const ab = abonnieren('or5_reminders', fn);
    sende(null);
    expect(fn).toHaveBeenCalledTimes(1);
    ab();
  });

  it('übergeht Änderungen an anderen Schlüsseln', () => {
    const fn = vi.fn();
    const ab = abonnieren('or5_merkliste', fn);
    sende('or5_theme');
    sende('or5_data');
    expect(fn).not.toHaveBeenCalled();
    ab();
  });

  it('hört nach der Abmeldung nichts mehr', () => {
    const fn = vi.fn();
    abonnieren('or5_data', fn)();
    sende('or5_data');
    expect(fn).not.toHaveBeenCalled();
  });

  it('meldet nicht, was dieser Tab selbst schreibt (kein Ereignis im eigenen Tab)', () => {
    const fn = vi.fn();
    const ab = abonnieren('or5_docs', fn);
    schreiben('or5_docs', '[]');
    expect(fn).not.toHaveBeenCalled();
    ab();
    localStorage.clear();
  });
});
