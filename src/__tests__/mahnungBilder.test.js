import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LIGHT_PALETTE, DARK_PALETTE } from '../config/constants.js';
import { createT } from '../i18n/index.js';
import { Fristenweg, Kostenbeleg, Dauerbalken } from '../components/MahnungBilder.jsx';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// Bilder im Ablauf «Mahnung» (Probe 28.12.2026): die Zahlen im Bild sind die Zahlen im geprüften Absatz.
const SPRACHEN = { de, fr, it: it_, en, rm };
const beide = (v) => (typeof v === 'string' ? [v] : [v.sie, v.du]);
const zeichne = (Bild, sprache = 'de', palette = LIGHT_PALETTE) =>
  renderToStaticMarkup(React.createElement(Bild, { palette, t: createT(SPRACHEN, sprache, 'sie') }));
const ohneVerstecktes = (html) => html.replace(/<span aria-hidden="true"[^>]*><\/span>/g, '').replace(/<[^>]+>/g, ' ');

describe('Mahnung · Bilder', () => {
  it('zeichnet in allen Sprachen, hell und dunkel, ohne Rohschlüssel', () => {
    for (const l of Object.keys(SPRACHEN)) for (const p of [LIGHT_PALETTE, DARK_PALETTE]) for (const B of [Fristenweg, Kostenbeleg, Dauerbalken]) {
      const html = zeichne(B, l, p);
      expect(html, l).toContain('<figcaption');
      expect(html, l).not.toMatch(/mahnung\.bild|undefined|\{n\}/);
    }
  });

  it('Dauerbalken: Längen im Verhältnis 5 : 10 : 20', () => {
    const html = zeichne(Dauerbalken);
    for (const [j, w] of [[5, 25], [10, 50], [20, 100]]) expect(html).toMatch(new RegExp('data-jahre="' + j + '" style="width:' + w + '%'));
  });

  it('Fristenweg: zweimal 30 Tage, die zweite Strecke zählt ab der Kündigung', () => {
    const worte = ohneVerstecktes(zeichne(Fristenweg));
    expect(worte.match(/mindestens 30 Tage/g)).toHaveLength(2);
    expect(worte.indexOf('kündigen')).toBeLessThan(worte.indexOf('ab der Kündigung'));
    expect(worte).toContain('Ende eines Monats');
  });

  it('die Zahlen im Bild stehen auch im Fachtext, in jeder Sprache', () => {
    for (const [l, d] of Object.entries(SPRACHEN)) {
      const m = d.mahnung;
      expect(m.bild.strecke1 + m.bild.strecke2, l).toMatch(/30.*30/);
      for (const x of beide(m.step4Miete)) expect(x.match(/30/g).length, l).toBe(2);
      expect(m.bild.zinsWert, l).toContain('5 %');
      for (const x of beide(m.step3Text)) expect(x, l).toContain('5 %');
      for (const x of beide(m.step2Verjaehrung)) expect(x, l).toMatch(/\b20\b|venti/); // it schreibt die Zahl aus
    }
  });

  it('nennt in jeder Sprache, was Geld kostet: AGB, Rest, 10 Jahre, kein Zins auf dem Verlustschein', () => {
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

  it('Kostenbeleg sagt ja und nein in Worten, nicht nur mit Zeichen', () => {
    const worte = ohneVerstecktes(zeichne(Kostenbeleg));
    expect(worte).toMatch(/Rechnung:\s+ja/);
    expect(worte).toContain('in der Regel nein');
  });
});
