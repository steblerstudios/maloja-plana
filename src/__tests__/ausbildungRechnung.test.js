// Rechnung der Treppe (Bauplan Ausbildung & Arbeit, Stebler Studios 29.11.2026: «D1 bitte», Treppe für die Dienstjahre).
// Eine Stufe je Dienstjahr, höchstens 10; die Absätze nach dem 1. und 9. Dienstjahr sind die Wechsel der gesetzlichen
// Kündigungsfrist (OR Art. 335c Abs. 1). Die Treppe rechnet nichts selbst: Jahre und Frist kommen aus dienstLage.
import { describe, it, expect } from 'vitest';
import { treppeLage, TREPPE_STUFEN, FRISTWECHSEL_NACH, stundenlohnLage, ueberStelleVersichert } from '../bereiche/ausbildung/rechnung.js';
import { dienstLage } from '../utils/arbeitsverhaeltnis.js';

const tag = (iso) => new Date(iso + 'T12:00:00');

describe('treppeLage', () => {
  it('Beispiel Maria: Stelle seit 1. April 2019, am 29. November 2026 auf Stufe 8, Frist 2 Monate, Wechsel am 1. April 2028', () => {
    const l = treppeLage('2019-04-01', tag('2026-11-29'));
    expect(l).toMatchObject({ stufe: 8, jahre: 7, fristMonate: 2, naechsterWechsel: { nachJahren: 9, iso: '2028-04-01', fristMonate: 3 } });
  });
  it('Frist und Jahre sind dieselben wie in dienstLage (eine Rechnung je Wahrheit)', () => {
    for (const [start, heute] of [['2026-06-15', '2026-11-29'], ['2024-01-31', '2026-11-29'], ['2010-03-01', '2026-11-29']]) {
      const d = dienstLage(start, tag(heute));
      const l = treppeLage(start, tag(heute));
      expect(l.jahre).toBe(d.jahre);
      expect(l.fristMonate).toBe(d.kuendigungsfristMonate);
      expect(l.inProbezeit).toBe(d.inProbezeit);
    }
  });
  it('im 1. Dienstjahr: Stufe 1, nächster Wechsel nach dem 1. Jahr auf 2 Monate', () => {
    const l = treppeLage('2026-06-15', tag('2026-11-29'));
    expect(l).toMatchObject({ stufe: 1, fristMonate: 1, naechsterWechsel: { nachJahren: 1, iso: '2027-06-15', fristMonate: 2 } });
  });
  it('ab dem 10. Dienstjahr: Stufe 10, kein Wechsel mehr; mehr als 10 Jahre bleiben auf der obersten Stufe', () => {
    expect(treppeLage('2017-01-01', tag('2026-11-29'))).toMatchObject({ stufe: 10, fristMonate: 3, naechsterWechsel: null });
    expect(treppeLage('2001-01-01', tag('2026-11-29'))).toMatchObject({ stufe: 10, jahre: 25, naechsterWechsel: null });
  });
  it('am Tag des Wechsels gilt schon die neue Frist', () => {
    expect(treppeLage('2019-04-01', tag('2028-04-01'))).toMatchObject({ stufe: 10, fristMonate: 3, naechsterWechsel: null });
    expect(treppeLage('2019-04-01', tag('2028-03-31'))).toMatchObject({ stufe: 9, fristMonate: 2 });
  });
  it('Stellenantritt am 29. Februar: der Wechsel fällt im Nicht-Schaltjahr auf den 1. März', () => {
    expect(treppeLage('2024-02-29', tag('2024-11-29')).naechsterWechsel.iso).toBe('2025-03-01');
  });
  it('ohne gültiges Datum oder mit Antritt in der Zukunft: null (kein erfundener Stand)', () => {
    expect(treppeLage('', tag('2026-11-29'))).toBeNull();
    expect(treppeLage('2026-02-30', tag('2026-11-29'))).toBeNull();
    expect(treppeLage('2027-01-01', tag('2026-11-29'))).toBeNull();
  });
  it('Konstanten: 10 Stufen, Absätze nach dem 1. und 9. Dienstjahr', () => {
    expect(TREPPE_STUFEN).toBe(10);
    expect(FRISTWECHSEL_NACH).toEqual([1, 9]);
  });
});

describe('stundenlohnLage', () => {
  it('brutto: Monatslohn ÷ Stunden im Monat (42 Std. → 182 Std.), wie das Formular', () => {
    expect(stundenlohnLage({ hoursPerWeek: 42, income: 7000 }, { incomeType: 'brutto', monthlyIncome: '7000' }, 'ZH')).toEqual({ chf: 38.46, geschaetzt: false });
  });
  it('netto: aus dem geschätzten Brutto, als Schätzung markiert', () => {
    expect(stundenlohnLage({ hoursPerWeek: 42, income: 6796 }, { incomeType: 'netto', monthlyIncome: '6200' }, 'ZH')).toEqual({ chf: 37.34, geschaetzt: true });
  });
  it('ohne Stunden oder Lohn: nichts', () => {
    expect(stundenlohnLage({ hoursPerWeek: 0, income: 7000 }, { incomeType: 'brutto', monthlyIncome: '7000' }, 'ZH')).toBeNull();
    expect(stundenlohnLage(null, {}, 'ZH')).toBeNull();
  });
});
describe('ueberStelleVersichert', () => {
  it('nur was über die Anstellung läuft, dazu eine erfasste Pensionskasse', () => {
    expect(ueberStelleVersichert({ uvg: 'employer', ktg: 'employer', bvgInsurer: 'BVK' })).toEqual(['uvg', 'ktg', 'bvg']);
    expect(ueberStelleVersichert({ uvg: 'private', ktg: 'none', bvgInsurer: '' })).toEqual([]);
    expect(ueberStelleVersichert()).toEqual([]);
  });
});
