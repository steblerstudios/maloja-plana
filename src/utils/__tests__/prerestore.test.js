// Die Kopien or5_*_prerestore entstehen seit 28.12.2026 nicht mehr; alte Reste gehen beim Start weg.
import { describe, it, expect, beforeEach } from 'vitest';
import { raeumeAlteKopienAuf } from '../prerestore.js';

const JETZT = Date.parse('2027-02-01T08:00:00.000Z');
let map;
beforeEach(() => {
  map = new Map([
    ['or5_data', '{"a":1}'], ['or5_data_premigration', '{"b":1}'],
    ...['data', 'docs', 'reminders', 'contacts', 'merkliste'].map((k) => [`or5_${k}_prerestore`, 'alt']),
  ]);
  globalThis.localStorage = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { map.set(k, String(v)); },
    removeItem: (k) => { map.delete(k); },
  };
});
const reste = () => [...map.keys()].filter((k) => k.includes('prerestore'));

describe('raeumeAlteKopienAuf', () => {
  it('entfernt alle Reste, die 30 Tage oder älter sind, und sonst nichts', () => {
    map.set('or5_prerestore_date', '2027-01-02T08:00:00.000Z');
    raeumeAlteKopienAuf(JETZT);
    expect([...map.keys()]).toEqual(['or5_data', 'or5_data_premigration']);
  });

  it('lässt jüngere liegen', () => {
    map.set('or5_prerestore_date', '2027-01-02T08:00:01.000Z');
    raeumeAlteKopienAuf(JETZT);
    expect(reste()).toHaveLength(6);
  });

  it('ohne lesbares Datum gelten sie als alt', () => {
    raeumeAlteKopienAuf(JETZT);
    expect(reste()).toEqual([]);
    map.set('or5_data_prerestore', 'alt');
    map.set('or5_prerestore_date', 'kaputt');
    raeumeAlteKopienAuf(JETZT);
    expect(reste()).toEqual([]);
  });

  it('ein gesperrter Speicher stört den Start nicht', () => {
    localStorage.getItem = () => { throw new Error('gesperrt'); };
    expect(() => raeumeAlteKopienAuf(JETZT)).not.toThrow();
  });
});
