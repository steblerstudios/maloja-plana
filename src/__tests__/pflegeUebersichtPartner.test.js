import { describe, it, expect, vi, afterEach } from 'vitest';

// «Was zusammenkommt» im Pflege-Ablauf: betreut die Ehepartnerin oder der Ehepartner mit, bleibt auf dem eigenen
// Konto 1 ÷ Anzahl (AHVV 52i, AHVG 29septies Abs. 6; Fachprüfung 21.12.2026). Gezeichnet mit Startwerten.
let start = null; // { verheiratet, anzahl, partner }
let falseZaehler = 0;
vi.mock('react', async (original) => {
  const R = await original();
  const useState = (init) => {
    let s = init;
    if (start) {
      if (init === 1) s = start.anzahl;
      if (init === false) s = falseZaehler++ === 0 ? start.verheiratet : start.partner;
    }
    return R.useState(s);
  };
  return { ...R, useState, default: { ...R.default, useState } };
});

const React = (await import('react')).default;
const { renderToStaticMarkup } = await import('react-dom/server');
const de = (await import('../i18n/de.js')).default;
const { PflegeUebersicht } = await import('../PflegeUebersicht.jsx');
const { berechneHilflosenentschaedigung } = await import('../data/hilflosenentschaedigung.js');

const palette = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? '#777777' : undefined) });
const t = (k, p) => {
  let w = String(k).split('.').reduce((o, x) => (o == null ? undefined : o[x]), de);
  if (w && typeof w === 'object') w = w.sie;
  if (typeof w !== 'string') return k;
  for (const [a, b] of Object.entries(p || {})) w = w.split('{' + a + '}').join(String(b));
  return w;
};
const esc = (x) => String(x).replace(/&/g, '&amp;').replace(/'/g, '&#x27;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const he = { ...berechneHilflosenentschaedigung({ stichtag: 2026, traeger: 'iv', grad: 'mittel' }), person: 'iv' };
const zeichne = (st) => { start = st; falseZaehler = 0; return renderToStaticMarkup(React.createElement(PflegeUebersicht, { palette, t, lohn: null, he })); };

afterEach(() => { start = null; });

describe('Pflege-Übersicht: Ehepartner betreut mit', () => {
  it('ledig oder allein: keine Frage', () => {
    expect(zeichne({ verheiratet: false, anzahl: 2, partner: false })).not.toContain(esc(t('pflege.uebersicht.fragePartner')));
    expect(zeichne({ verheiratet: true, anzahl: 1, partner: false })).not.toContain(esc(t('pflege.uebersicht.fragePartner')));
  });
  it('verheiratet und zu zweit: Frage erscheint; mit Ja steht der Satz dazu', () => {
    const ohne = zeichne({ verheiratet: true, anzahl: 2, partner: false });
    expect(ohne).toContain(esc(t('pflege.uebersicht.fragePartner')));
    expect(ohne).not.toContain(esc(t('pflege.uebersicht.partnerSub')));
    const mit = zeichne({ verheiratet: true, anzahl: 2, partner: true });
    expect(mit).toContain(esc(t('pflege.uebersicht.partnerSub')));
  });
});
