import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LohnEinordnung } from '../../components/LohnEinordnung.jsx';
import { LIGHT_PALETTE } from '../../config/constants.js';
import { pruefeStundenlohn, pruefeLohn, alleMindestlohnKantone } from '../lohnCheck.js';
import { lohnBandState, mindestlohnBoden } from '../lohnEinordnung.js';
import { stundenlohnRechnen } from '../../utils/stundenlohn.js';

// Tessin rechnet den Monatslohn mit 4.33 Wochen um, bei 13 Monatslöhnen mit der Jahresformel (52 Wochen):
// FAQ des USML vom 12.10.2026, Frage 6. Mit 52/12 las, wer genau das amtliche Minimum erhält, fälschlich
// «scheint unter dem Mindestlohn» (Karte maloja, 27.12.2026).
const im = (jahr) => vi.setSystemTime(new Date(jahr + '-01-15T10:00:00'));

describe('Tessin: Monatslohn nach der Formel des Kantons', () => {
  it('genau das amtliche Minimum (42 Std., 20.50 × 4.33 × 42 = 3728.13) ist keine Unterschreitung', () => {
    im(2027);
    for (const d of ['no', 'yes', undefined]) {
      expect(pruefeStundenlohn(3728.13, 42, 'TI', 'brutto', d).status).toBe('ok');
    }
    expect(pruefeStundenlohn(3728.13, 42, 'TI', 'brutto', 'no').lohnStunde).toBe(20.5);
  });

  it('Rechenbeispiel der FAQ: 4000 bei 40 Std. = 23.09 pro Stunde', () => {
    im(2027);
    expect(pruefeStundenlohn(4000, 40, 'TI', 'brutto', 'no').lohnStunde).toBe(23.09);
  });

  it('einige Franken darunter bleibt eine Unterschreitung, Fehlbetrag nach derselben Formel', () => {
    im(2027);
    const r = pruefeStundenlohn(3700, 42, 'TI', 'brutto', 'no');
    expect(r).toMatchObject({ status: 'unterMindestlohn', mindestMonat: 3728, differenzMonat: 28 });
  });

  it('mit 13. gilt die Jahresformel: 13 × 3444 / 52 / 42 = 20.50 ist konform, 3441 nicht', () => {
    im(2027);
    expect(pruefeStundenlohn(3444, 42, 'TI', 'brutto', 'yes').status).toBe('konformMit13');
    // 13 × 3441 / 52 / 42 = 20.48: mit 4.33 statt 52/12 läse sich das fälschlich als konform.
    const r = pruefeStundenlohn(3441, 42, 'TI', 'brutto', 'yes');
    expect(r.status).toBe('unterMindestlohn');
    expect(r.lohnStunde).toBeLessThan(r.reduzierterBoden);
  });

  it('kleine Pensen mit 13.: genau das Minimum der Jahresformel ist kein Alarm (keine gerundeten Monatsstunden)', () => {
    im(2027);
    // 13 × 656 / 52 / 8 = 20.50 · 13 × 1148 / 52 / 14 = 20.50
    for (const [lohn, std] of [[656, 8], [1148, 14]]) {
      expect(pruefeStundenlohn(lohn, std, 'TI', 'brutto', 'yes').status, std + ' Std.').toBe('konformMit13');
      expect(pruefeStundenlohn(lohn, std, 'TI', 'brutto').status, std + ' Std.').toBe('dreizehnterUnklar');
    }
  });

  it('Barometer: am Minimum liegt der Balken nicht links der Marke, der Text nennt 3728', () => {
    im(2027);
    const s = lohnBandState({ income: 3728.13, canton: 'TI', hoursPerWeek: 42, incomeType: 'brutto', dreizehnter: 'no' });
    expect(s.mlBreached).toBe(false);
    expect(s.incomeFTE).toBeGreaterThanOrEqual(s.mindestlohn.monat);
    expect(mindestlohnBoden('TI').monatVollzeit).toBe(3728);
    expect(alleMindestlohnKantone().find((k) => k.kanton === 'TI').monatBrutto).toBe(3728);
    expect(pruefeLohn(3728.13, 'TI').status).toBe('ok');
  });

  it('Stundenlohn-Rechner: der eingegebene Stundenlohn wird nicht über den Monat verschoben', () => {
    im(2027);
    const befund = (betrag, dreizehnter) => stundenlohnRechnen({ betrag, ferienForm: 'bezahlt', kanton: 'TI', wochenstunden: '42', dreizehnter }).befunde.bezahlt;
    expect(befund('20.49', 'nein')).toMatchObject({ status: 'unterMindestlohn', lohnStunde: 20.49 });
    expect(befund('20.50', 'nein').status).toBe('ok');
    expect(befund('18.92', 'ja').status).toBe('konformMit13');
    expect(befund('18.91', 'ja').status).toBe('unterMindestlohn');
  });

  it('andere Kantone rechnen weiter mit 52 / 12', () => {
    im(2027);
    for (const [k, satz] of [['GE', 24.73], ['NE', 21.52], ['BS', 22.5]]) {
      expect(pruefeStundenlohn(satz * 182, 42, k, 'brutto', 'no').status).toBe('ok');
      const r = pruefeStundenlohn(satz * 4.33 * 42, 42, k, 'brutto', 'no');
      expect(r).toMatchObject({ status: 'unterMindestlohn', stundenMonat: 182, mindestMonat: Math.round(satz * 182) });
    }
  });

  it('Barometer-Text: «liegt darunter» direkt nach dem Mindestlohn, der Branchensatz erst danach', () => {
    im(2027);
    const data = { basis: { canton: 'TI', birthDate: '1985-05-05' }, finanzen: { monthlyIncome: '3500', incomeType: 'brutto', dreizehnter: 'no' }, ausbildung: { workHoursPerWeek: '42' } };
    const html = renderToStaticMarkup(React.createElement(LohnEinordnung, { palette: LIGHT_PALETTE, t: (k) => '[' + k + ']', data }));
    const text = html.slice(html.indexOf('[lohnEinordnung.mindestlohnLine]'));
    expect(text).toMatch(/^\[lohnEinordnung\.mindestlohnLine\] \[lohnEinordnung\.mindestlohnBreachedLine\] \[lohnEinordnung\.mindestlohnBranche\] \[lohnCheck\.ausnahmen\]/);
  });
});
