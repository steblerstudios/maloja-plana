import { describe, it, expect } from 'vitest';
import { getMietzinsbeitraege, mietzinsIncomeLimit, mietzinsErgebnis, MIETZINS_OVERVIEW_URL } from '../mietzinsbeitraege.js';
import { ERGEBNIS_ART } from '../ergebnisArt.js';

describe('mietzinsbeitraege', () => {
  it('returns confirmed programs as "has" with a link', () => {
    for (const c of ['BS', 'BL', 'GE', 'ZG']) {
      const r = getMietzinsbeitraege(c);
      expect(r.state).toBe('has');
      expect(r.url).toMatch(/^https:\/\//);
      expect(r.canton).toBe(c);
    }
  });

  it('falls back to "check" (never a false "none") for unconfirmed cantons', () => {
    for (const c of ['ZH', 'BE', 'SO', 'AR', 'VS', 'JU']) {
      const r = getMietzinsbeitraege(c);
      expect(r.state).toBe('check');
      expect(r.url).toBe(MIETZINS_OVERVIEW_URL);
    }
  });

  it('handles unknown input as "check"', () => {
    expect(getMietzinsbeitraege('').state).toBe('check');
    expect(getMietzinsbeitraege(undefined).state).toBe('check');
  });

  it('carries researched program parameters (group + residency)', () => {
    expect(getMietzinsbeitraege('BL').group).toBe('families'); // BL: nur Haushalte mit Kind
    expect(getMietzinsbeitraege('BS').group).toBe('all');      // BS: seit 2025 auch ohne Kinder
    expect(getMietzinsbeitraege('ZG').residencyYears).toBe(3);
    expect(getMietzinsbeitraege('GE').incomeLimit).toBeNull(); // GE: mietabhängiges barème
  });

  it('applies household surcharges to the income limit (ZG)', () => {
    const zg = getMietzinsbeitraege('ZG');
    expect(mietzinsIncomeLimit(zg, 1, 0)).toBe(60000);                 // Basis
    expect(mietzinsIncomeLimit(zg, 3, 1)).toBe(60000 + 2500);          // +1 Kind
    expect(mietzinsIncomeLimit(zg, 3, 0)).toBe(60000 + 20000);         // 3. erwachsene Person
    expect(mietzinsIncomeLimit(getMietzinsbeitraege('GE'))).toBeNull(); // kein barème → null
  });

  // 25.09.2026, Fachprüfung: BL hat nach § 6 MBG (SGS 844) keine feste Grenze — sie wird je Haushalt
  // berechnet und von der Gemeinde festgesetzt (§ 10). Kein Grenzvergleich, Orientierung.
  it('BL: keine feste Einkommensgrenze, sondern Gemeinde', () => {
    const bl = getMietzinsbeitraege('BL');
    expect(bl.incomeLimit).toBeNull();
    expect(bl.limitArt).toBe('gemeinde');
    expect(mietzinsIncomeLimit(bl, 3, 1)).toBeNull();
    expect(mietzinsErgebnis({ info: bl, assessmentKey: 'municipalLimit', annualIncome: 30000 }).art).toBe(ERGEBNIS_ART.ORIENTIERUNG);
  });

  it('ZG misst das steuerbare Einkommen', () => {
    expect(getMietzinsbeitraege('ZG').einkommensBasis).toBe('steuerbar');
  });
});

// ZG-Vermögensgrenze (Merkblatt Mietzinsbeiträge Sept. 2025): 144 000, +16 900 je minderjähriges Kind,
// +40 000 je volljährige Person ab der dritten (fehlte bis 29.11.2026).
import { mietzinsVermoegensgrenze, getMietzinsbeitraege as zgProgramm } from '../mietzinsbeitraege.js';
describe('ZG: Vermögensgrenze je Haushalt', () => {
  const zg = zgProgramm('ZG');
  it('eine oder zwei erwachsene Personen ohne Kind: 144 000', () => {
    expect(mietzinsVermoegensgrenze(zg, 1, 0, [])).toBe(144000);
    expect(mietzinsVermoegensgrenze(zg, 2, 0, [])).toBe(144000);
  });
  it('zwei Kinder: +2 × 16 900', () => {
    expect(mietzinsVermoegensgrenze(zg, 4, 2, [{ age: 5 }, { age: 9 }])).toBe(177800);
  });
  it('drei Erwachsene: +40 000; ein volljähriges Kind zählt als erwachsene Person', () => {
    expect(mietzinsVermoegensgrenze(zg, 3, 0, [])).toBe(184000);
    expect(mietzinsVermoegensgrenze(zg, 3, 1, [{ age: 19 }])).toBe(184000);
    expect(mietzinsVermoegensgrenze(zg, 4, 2, [{ age: 19 }, { age: 10 }])).toBe(144000 + 16900 + 40000);
  });
  it('Kind mit Geburtsdatum: das Alter kommt aus birthDate, nicht aus dem gesperrten age 0', () => {
    // feste Testuhr 22.10.2026: geboren 2006 → volljährig; geboren 2015 → minderjährig
    expect(mietzinsVermoegensgrenze(zg, 2, 1, [{ age: 0, birthDate: '2006-03-01' }])).toBe(144000);
    expect(mietzinsVermoegensgrenze(zg, 2, 1, [{ age: 0, birthDate: '2015-03-01' }])).toBe(160900);
    expect(mietzinsIncomeLimit(zg, 2, 1, [{ age: 0, birthDate: '2006-03-01' }])).toBe(60000);
  });
  it('ohne Programmgrenze: null', () => {
    expect(mietzinsVermoegensgrenze(zgProgramm('GE'), 2, 0, [])).toBeNull();
  });
});
