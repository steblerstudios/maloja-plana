import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LIGHT_PALETTE, DARK_PALETTE } from '../config/constants.js';
import { createT } from '../i18n/index.js';
import { Fristenweg, Beleg, Dauerbalken } from '../components/AblaufBilder.jsx';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// Bilder in den Abläufen (Bildsprache, 28.12.2026): jedes Bild so, wie der Ablauf es aufruft.
const SRC = path.resolve(__dirname, '..');
const SPRACHEN = { de, fr, it: it_, en, rm };
const BAUTEIL = { Fristenweg, Beleg, Dauerbalken };
const beide = (v) => (typeof v === 'string' ? [v] : [v.sie, v.du]);
const AUFRUFE = fs.readdirSync(SRC).filter((f) => f.endsWith('.jsx')).flatMap((f) =>
  [...fs.readFileSync(path.join(SRC, f), 'utf8').matchAll(/createElement\((Fristenweg|Beleg|Dauerbalken), \{ palette, t, (ns: .*?) \}\)/g)]
    .map((m) => ({ datei: f, bild: m[1], props: new Function('return { ' + m[2] + ' }')() })));
const zeichne = (bild, props, sprache = 'de', palette = LIGHT_PALETTE) =>
  renderToStaticMarkup(React.createElement(BAUTEIL[bild], { palette, t: createT(SPRACHEN, sprache, 'sie'), ...props }));
const worte = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const finde = (bild, ns) => AUFRUFE.find((a) => a.bild === bild && a.props.ns === ns).props;

describe('Bilder in den Abläufen', () => {
  it('findet alle Aufrufe', () => { expect(AUFRUFE).toHaveLength(10); });

  for (const { datei, bild, props } of AUFRUFE) {
    it(datei + ' · ' + bild + ': alle Sprachen, hell und dunkel, ohne Rohschlüssel', () => {
      for (const l of Object.keys(SPRACHEN)) for (const p of [LIGHT_PALETTE, DARK_PALETTE]) {
        const html = zeichne(bild, props, l, p);
        expect(html, l).toContain('<figcaption');
        expect(html, l).toContain('role="list"');
        expect(html, l).not.toMatch(/\.bild|undefined|\{n\}|ablauf\.trenner/);
      }
    });
  }

  it('Fristenweg steht nur bei Fristenketten: mindestens zwei Strecken mit einer Zahl', () => {
    for (const { bild, props } of AUFRUFE.filter((a) => a.bild === 'Fristenweg')) {
      for (const [l, d] of Object.entries(SPRACHEN)) {
        const strecken = Array.from({ length: (props.halte || 3) - 1 }, (_, i) => d[props.ns].bild['strecke' + (i + 1)]);
        expect(strecken.filter((x) => /\d/.test(x)).length, bild + ' ' + props.ns + ' ' + l).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('jede Zahl im Bild ist in allen Sprachen dieselbe', () => {
    const zahlen = (o) => Object.entries(o).filter(([k]) => /^(strecke|halt|.*Wert|.*Text)/.test(k)).map(([k, v]) => k + ':' + (beide(v)[0].match(/\d+/g) || []).join(',')).sort();
    for (const ns of new Set(AUFRUFE.map((a) => a.props.ns))) for (const [l, d] of Object.entries(SPRACHEN)) {
      expect(Object.keys(d[ns].bild).sort(), ns + ' ' + l).toEqual(Object.keys(de[ns].bild).sort());
      expect(zahlen(d[ns].bild), ns + ' ' + l).toEqual(zahlen(de[ns].bild));
    }
  });

  it('Dauerbalken: Längen im Verhältnis zur längsten', () => {
    const html = zeichne('Dauerbalken', finde('Dauerbalken', 'mahnung'));
    for (const [j, w] of [[5, 25], [10, 50], [20, 100]]) expect(html).toContain('data-dauer="' + j + '" style="width:' + w + '%');
    expect(zeichne('Dauerbalken', finde('Dauerbalken', 'kind'))).toContain('data-dauer="2" style="width:14.3%');
  });

  it('Mahnung: die zweite Mietfrist zählt ab der Kündigung', () => {
    const w = worte(zeichne('Fristenweg', finde('Fristenweg', 'mahnung')));
    expect(w.match(/mindestens 30 Tage/g)).toHaveLength(2);
    expect(w).toContain('ab der Kündigung mindestens 30 Tage');
  });

  it('Mahnung nennt in jeder Sprache, was Geld kostet: AGB, Rest, 10 Jahre, kein Zins auf dem Verlustschein', () => {
    // Fachprüfung 28.12.2026 (B1, S3, S4): diese Kerne dürfen nicht nur unter «Mehr dazu» stehen.
    const rest = /Rest offen|solde reste ouvert|resta aperto un saldo|balance remains open|resta in rest avert/;
    const bedingungen = /Vertragsbedingungen|conditions contractuelles|condizioni contrattuali|contract terms|cundiziuns dal contract/;
    const keinZins = /kein Zins|pas d’intérêt|nessun interesse|no interest|nagin tschains/;
    for (const [l, d] of Object.entries(SPRACHEN)) {
      const b = d.mahnung.bild;
      for (const x of beide(b.belegAchtung)) expect(x, l).toMatch(rest);
      expect(b.gebuehrText, l).toMatch(bedingungen);
      expect(b.zinsText, l).toMatch(keinZins);
      expect(b.dauerAchtung, l).toContain('10');
    }
  });

  it('Beleg sagt die Antwort in Worten, nicht nur mit dem Zeichen', () => {
    const w = worte(zeichne('Beleg', finde('Beleg', 'mahnung')));
    expect(w).toMatch(/Rechnung: ja/);
    expect(w).toContain('in der Regel nein');
  });
});
