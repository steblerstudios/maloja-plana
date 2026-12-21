import { describe, it, expect, vi, afterEach } from 'vitest';

// Nebenbefund aus dem Plan «Pflege-Übersicht» (19.11.2026, Z. 88), behoben 21.12.2026: Der Vorsorge-Rechner
// zählte jedes Betreuungsjahr voll, auch wenn mehrere Personen dieselbe Person betreuen. AHVV Art. 52i
// (Stand 1.1.2026): «so wird die Betreuungsgutschrift zu gleichen Teilen auf alle anspruchsberechtigten
// Personen aufgeteilt». Gezeichneter Rechner; Felder über den Startwert von useState gesetzt.
let betreuungsjahre = '';
let anzahl = '';
let leerZaehler = 0;
vi.mock('react', async (original) => {
  const R = await original();
  const useState = (init) => {
    let start = init;
    if (init === '') {
      const i = leerZaehler++;
      if (i === 2) start = betreuungsjahre; // Beitragsjahre, Erziehungsjahre, Betreuungsjahre, Betreuende
      if (i === 3) start = anzahl;
    }
    return R.useState(start);
  };
  return { ...R, useState, default: { ...R.default, useState } };
});

const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');
const de = (await import('../i18n/de.js')).default;
const { VorsorgeRechner } = await import('../VorsorgeRechner.jsx');

const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
const t = (schluessel, p) => {
  const wert = String(schluessel).split('.').reduce((o, k) => (o == null ? undefined : o[k]), de);
  let text = wert && typeof wert === 'object' ? (wert.sie ?? Object.values(wert)[0]) : wert;
  if (typeof text !== 'string') return schluessel;
  if (p) for (const [k, v] of Object.entries(p)) text = text.split('{' + k + '}').join(String(v));
  return text;
};
const zeichne = () => {
  leerZaehler = 0;
  const data = {
    basis: { canton: 'BS', dateOfBirth: (new Date().getFullYear() - 40) + '-01-01', maritalStatus: 'single', household: { adults: 1, children: [] } },
    finanzen: { monthlyIncome: 3000, incomeType: 'brutto', dreizehnter: 'no' },
  };
  return renderToStaticMarkup(React.createElement(VorsorgeRechner, { palette, t, data, onNavigate: () => {}, onUpdateData: () => {} }));
};
// Die Zeile «Erziehungs-/Betreuungsgutschrift: CHF … / Jahr» als Zahl.
const gutschrift = (html) => {
  const m = html.match(new RegExp(t('vr.erziehungsgutschrift') + ':\\s*(?:CHF\\s*)?([0-9’\\u2019\'\\s]+)'));
  return m ? Number(m[1].replace(/[^0-9]/g, '')) : null;
};

afterEach(() => { betreuungsjahre = ''; anzahl = ''; });

describe('Vorsorge-Rechner: Betreuungsgutschrift bei mehreren Betreuenden', () => {
  it('ohne Betreuungsjahre: kein Feld «Betreuende Personen»', () => {
    expect(zeichne()).not.toContain(t('vr.betreuendeAnzahl'));
  });

  it('mit Betreuungsjahren: Feld erscheint', () => {
    betreuungsjahre = '4';
    expect(zeichne()).toContain(t('vr.betreuendeAnzahl'));
  });

  it('zu zweit: halbe Gutschrift gegenüber allein', () => {
    betreuungsjahre = '4';
    const allein = gutschrift(zeichne());
    anzahl = '2';
    const zuZweit = gutschrift(zeichne());
    expect(allein).toBeGreaterThan(0);
    expect(Math.abs(zuZweit - allein / 2)).toBeLessThanOrEqual(1);
  });
});
