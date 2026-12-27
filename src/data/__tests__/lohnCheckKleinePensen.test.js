import { describe, it, expect, vi } from 'vitest';
import { pruefeStundenlohn, getMindestlohn, reduzierterBoden13, stundenAufMonat } from '../lohnCheck.js';

// Die Prüfung teilte durch auf 0.1 gerundete Monatsstunden (8 Std./Woche: 34.7 statt 34.67). Bei kleinen Pensen
// las darum «unter dem Mindestlohn», wer genau das Minimum erhält (Befund swiss-precision-pruefer 27.12.2026).
const FAELLE = [['GE', 2026], ['NE', 2026], ['JU', 2026], ['BS', 2026], ['TI', 2026], ['GE', 2027], ['NE', 2027], ['BS', 2027], ['TI', 2027]];
const aufRappen = (x) => Math.ceil(x * 100 - 1e-6) / 100;

describe('Mindestlohn bei kleinen Pensen', () => {
  it('Genf 2027, 8 Std., CHF 857.31 ist genau das Minimum', () => {
    vi.setSystemTime(new Date('2027-01-15T10:00:00'));
    expect(pruefeStundenlohn(857.31, 8, 'GE', 'brutto', 'no')).toMatchObject({ status: 'ok', lohnStunde: 24.73, stundenMonat: 34.7 });
  });

  for (const [kanton, jahr] of FAELLE) {
    it(`${kanton} ${jahr}: von 2 bis 60 Std. am Minimum kein Alarm, 1 % darunter immer`, () => {
      vi.setSystemTime(new Date(jahr + '-06-15T10:00:00'));
      const satz = getMindestlohn(kanton).chfStunde;
      const wochen = kanton === 'TI' ? 4.33 : 52 / 12;
      const falsch = [];
      for (let z = 20; z <= 600; z++) {
        const h = z / 10;
        const voll = satz * h * wochen;
        const mit13 = reduzierterBoden13(satz) * h * 52 / 12;
        if (pruefeStundenlohn(aufRappen(voll), h, kanton, 'brutto', 'no').status !== 'ok') falsch.push(['voll', h]);
        if (pruefeStundenlohn(aufRappen(mit13), h, kanton, 'brutto', 'yes').status !== 'konformMit13') falsch.push(['13.', h]);
        if (pruefeStundenlohn(voll * 0.99, h, kanton, 'brutto', 'no').status !== 'unterMindestlohn') falsch.push(['voll −1 %', h]);
        if (pruefeStundenlohn(mit13 * 0.99, h, kanton, 'brutto', 'yes').status !== 'unterMindestlohn') falsch.push(['13. −1 %', h]);
      }
      expect(falsch).toEqual([]);
    });
  }

  it('die Anzeige der Monatsstunden bleibt auf eine Stelle gerundet', () => {
    expect(stundenAufMonat(8)).toBe(34.7);
  });
});
