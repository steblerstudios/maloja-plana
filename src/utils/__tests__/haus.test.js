import { describe, it, expect, beforeEach } from 'vitest';
import {
  naechsterTermin, ablaufBauen, dingBauen, ablaufErledigt, faelligJeRaum, ablaeufeImRaum,
  merkpunktZuAblauf, loadHaus, saveHaus, VORLAGEN, RAEUME, RHYTHMEN,
} from '../haus.js';

beforeEach(() => {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: (k) => { store.delete(k); },
  };
});

describe('naechsterTermin', () => {
  it('rechnet jeden Rhythmus', () => {
    expect(naechsterTermin('2026-10-26', 'woechentlich')).toBe('2026-11-02');
    expect(naechsterTermin('2026-10-26', 'monatlich')).toBe('2026-11-26');
    expect(naechsterTermin('2026-10-26', 'vierteljaehrlich')).toBe('2027-01-26');
    expect(naechsterTermin('2026-10-26', 'halbjaehrlich')).toBe('2027-04-26');
    expect(naechsterTermin('2026-10-26', 'jaehrlich')).toBe('2027-10-26');
  });

  it('Monatsende: aus dem 31. wird der letzte Tag des Zielmonats', () => {
    expect(naechsterTermin('2027-01-31', 'monatlich')).toBe('2027-02-28');
    expect(naechsterTermin('2028-01-31', 'monatlich')).toBe('2028-02-29');
    expect(naechsterTermin('2028-02-29', 'jaehrlich')).toBe('2029-02-28');
    expect(naechsterTermin('2026-12-31', 'woechentlich')).toBe('2027-01-07');
  });

  it('einmalig und Unsinn ergeben null', () => {
    expect(naechsterTermin('2026-10-26', 'einmalig')).toBeNull();
    expect(naechsterTermin('26.10.2026', 'monatlich')).toBeNull();
    expect(naechsterTermin('2026-10-26', 'stündlich')).toBeNull();
  });
});

describe('ablaufBauen / dingBauen', () => {
  it('baut einen Ablauf mit Standardwerten', () => {
    const a = ablaufBauen({ raum: 'bad', titel: '  Entkalken ', schritte: ['Essig', ' ', 'spülen'] }, '2026-10-26');
    expect(a).toMatchObject({ art: 'ablauf', raum: 'bad', titel: 'Entkalken', schritte: ['Essig', 'spülen'], rhythmus: 'jaehrlich', naechsterTag: '2026-10-26' });
  });

  it('lehnt leeren Titel und unbekannten Raum ab', () => {
    expect(ablaufBauen({ raum: 'bad', titel: '  ' })).toBeNull();
    expect(ablaufBauen({ raum: 'garage', titel: 'X' })).toBeNull();
    expect(dingBauen({ raum: 'dach', titel: 'X' })).toBeNull();
  });

  it('ein Ding trägt die Garantie nur als gültiges Datum', () => {
    expect(dingBauen({ raum: 'kueche', titel: 'Geschirrspüler', garantieBis: '2028-03-01' }).garantieBis).toBe('2028-03-01');
    expect(dingBauen({ raum: 'kueche', titel: 'Geschirrspüler', garantieBis: 'bald' })).not.toHaveProperty('garantieBis');
  });
});

describe('ablaufErledigt', () => {
  const heute = '2026-10-26';

  it('rückt vom fälligen Tag aus um den Rhythmus weiter', () => {
    const a = { id: 'a', art: 'ablauf', raum: 'bad', titel: 'X', rhythmus: 'monatlich', naechsterTag: '2026-10-20' };
    const [neu] = ablaufErledigt([a], 'a', heute);
    expect(neu).toMatchObject({ erledigtAm: heute, naechsterTag: '2026-11-20' });
  });

  it('holt einen lange verpassten Termin bis nach heute ein', () => {
    const a = { id: 'a', art: 'ablauf', raum: 'bad', titel: 'X', rhythmus: 'woechentlich', naechsterTag: '2026-09-01' };
    const [neu] = ablaufErledigt([a], 'a', heute);
    expect(neu.naechsterTag > heute).toBe(true);
    expect(neu.naechsterTag).toBe('2026-10-27');
  });

  it('frühzeitig erledigt: der nächste Termin kommt einen Rhythmus später', () => {
    const a = { id: 'a', art: 'ablauf', raum: 'bad', titel: 'X', rhythmus: 'jaehrlich', naechsterTag: '2026-12-01' };
    expect(ablaufErledigt([a], 'a', heute)[0].naechsterTag).toBe('2027-12-01');
  });

  it('einmalig bleibt erledigt stehen, andere Einträge bleiben unberührt', () => {
    const a = { id: 'a', art: 'ablauf', raum: 'bad', titel: 'X', rhythmus: 'einmalig', naechsterTag: '2026-10-20' };
    const b = { id: 'b', art: 'ding', raum: 'bad', titel: 'Y' };
    const neu = ablaufErledigt([a, b], 'a', heute);
    expect(neu[0]).toMatchObject({ erledigtAm: heute, naechsterTag: null });
    expect(neu[1]).toBe(b);
  });
});

describe('Übersicht', () => {
  const items = [
    { id: '1', art: 'ablauf', raum: 'bad', rhythmus: 'monatlich', naechsterTag: '2026-10-01' },
    { id: '2', art: 'ablauf', raum: 'bad', rhythmus: 'monatlich', naechsterTag: '2026-12-01' },
    { id: '3', art: 'ablauf', raum: 'kueche', rhythmus: 'monatlich', naechsterTag: '2026-10-26' },
    { id: '4', art: 'ablauf', raum: 'kueche', rhythmus: 'einmalig', naechsterTag: null },
    { id: '5', art: 'ding', raum: 'bad' },
  ];

  it('zählt fällige Abläufe je Raum (heute zählt mit)', () => {
    expect(faelligJeRaum(items, '2026-10-26')).toEqual({ bad: 1, kueche: 1 });
  });

  it('sortiert nach Datum, erledigte Einmalige zuletzt', () => {
    expect(ablaeufeImRaum(items, 'kueche').map((i) => i.id)).toEqual(['3', '4']);
    expect(ablaeufeImRaum(items, 'bad').map((i) => i.id)).toEqual(['1', '2']);
  });
});

describe('merkpunktZuAblauf', () => {
  it('nur jährlich wird als Wiederholung weitergegeben', () => {
    expect(merkpunktZuAblauf({ rhythmus: 'jaehrlich', naechsterTag: '2027-01-01' }, 'X')).toEqual({ text: 'X', link: 'zuhause', tag: '2027-01-01', wiederholung: 'jaehrlich' });
    expect(merkpunktZuAblauf({ rhythmus: 'monatlich', naechsterTag: '2027-01-01' }, 'X').wiederholung).toBeNull();
  });
});

describe('Speicher', () => {
  it('lädt leer, speichert und lädt zurück; kaputtes JSON gibt []', () => {
    expect(loadHaus()).toEqual([]);
    saveHaus([{ id: 'x' }]);
    expect(loadHaus()).toEqual([{ id: 'x' }]);
    localStorage.setItem('or5_haus', '{kaputt');
    expect(loadHaus()).toEqual([]);
  });
});

describe('Vorlagen', () => {
  it('jeder Raum hat Vorlagen, jeder Rhythmus ist gültig', () => {
    for (const raum of RAEUME) {
      expect(VORLAGEN[raum]?.length, raum).toBeGreaterThan(0);
      for (const v of VORLAGEN[raum]) expect(RHYTHMEN).toContain(v.rhythmus);
    }
  });
});
