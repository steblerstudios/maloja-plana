// Datum der Feiertage (Kalenderblätter, Stebler Studios 29.11.2026). Gegenprobe an bekannten Jahren.
import { describe, it, expect } from 'vitest';
import { osterSonntag, feiertagDatum } from '../bereiche/ausbildung/rechnung.js';
import { FEIERTAG_SCHLUESSEL } from '../data/feiertage.js';

describe('feiertagDatum', () => {
  it('Ostern: 2024 31. März, 2025 20. April, 2026 5. April, 2027 28. März', () => {
    expect(['2024', '2025', '2026', '2027'].map((y) => osterSonntag(Number(y)))).toEqual(['2024-03-31', '2025-04-20', '2026-04-05', '2027-03-28']);
  });
  it('2026: Karfreitag 3.4., Ostermontag 6.4., Auffahrt 14.5., Pfingstmontag 25.5., Fronleichnam 4.6.', () => {
    expect(['karfreitag', 'ostermontag', 'auffahrt', 'pfingstmontag', 'fronleichnam'].map((k) => feiertagDatum(k, 2026)))
      .toEqual(['2026-04-03', '2026-04-06', '2026-05-14', '2026-05-25', '2026-06-04']);
  });
  it('2026: Bettagsmontag 21.9. (Bettag 20.9.), Jeûne genevois 10.9.', () => {
    expect(feiertagDatum('bettagsmontag', 2026)).toBe('2026-09-21');
    expect(feiertagDatum('jeuneGenevois', 2026)).toBe('2026-09-10');
    expect(feiertagDatum('bettagsmontag', 2025)).toBe('2025-09-22');
    expect(feiertagDatum('jeuneGenevois', 2025)).toBe('2025-09-11');
  });
  it('feste Tage', () => {
    expect(feiertagDatum('bundesfeier', 2026)).toBe('2026-08-01');
    expect(feiertagDatum('stephan', 2026)).toBe('2026-12-26');
  });
  it('jeder Feiertag hat ein Datum, ausser der Näfelser Fahrt (Sonderregel nicht geprüft)', () => {
    for (const k of new Set(Object.values(FEIERTAG_SCHLUESSEL))) {
      if (k === 'naefelserFahrt') expect(feiertagDatum(k, 2026)).toBeNull();
      else expect(feiertagDatum(k, 2026), k).toMatch(/^2026-\d\d-\d\d$/);
    }
  });
});
