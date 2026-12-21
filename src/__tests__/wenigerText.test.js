import { describe, it, expect } from 'vitest';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { LIGHT_PALETTE } from '../config/constants.js';
import { verweiseTrennen, RechtsText, Vertiefung, istInfoSchritt, AblaufStep } from '../AblaufSchale.jsx';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// Pilot «weniger Text» (21.12.2026, Ablauf «Die Miete steigt»): Gesetzesverweise wandern aus dem
// Satz in eine §-Marke, vertiefende Absätze hinter «Mehr dazu». Der Text selbst bleibt unverändert.

const t = (k, p) => (k === 'ablauf.mehrDazu' ? 'Mehr dazu (' + p.n + ')' : k === 'ablauf.wenigerDazu' ? 'Weniger anzeigen' : 'Rechtsgrundlage');
const sie = (v) => (typeof v === 'string' ? v : v.sie);

describe('verweiseTrennen', () => {
  it('erkennt Verweise in allen fünf Sprachen', () => {
    for (const [name, d] of [['de', de], ['fr', fr], ['it', it_], ['en', en], ['rm', rm]]) {
      const teile = verweiseTrennen(sie(d.mieteSteigt.step1Text));
      expect(teile.filter((x) => x.verweis).length, name).toBe(2);
      expect(teile.map((x) => x.text || '').join(''), name).not.toMatch(/\(/);
    }
  });

  it('nimmt Folgeverweise und Gerichtsentscheide mit, aber keine gewöhnlichen Klammern', () => {
    const teile = verweiseTrennen('Erst (Bst. d), dann (Bundesgericht, BGE 136 III 431), aber (ohne Küche) bleibt.');
    expect(teile.filter((x) => x.verweis).map((x) => x.verweis)).toEqual(['Bst. d', 'Bundesgericht, BGE 136 III 431']);
    expect(teile.map((x) => x.text || '').join('')).toContain('(ohne Küche)');
  });

  it('verliert kein Zeichen: Text + Verweise ergeben den Satz', () => {
    const satz = sie(de.mieteSteigt.step4Schutz);
    const wieder = verweiseTrennen(satz).map((x) => (x.verweis ? ' (' + x.verweis + ')' : x.text)).join('');
    expect(wieder.replace(/\s+/g, ' ')).toBe(satz.replace(/\s+/g, ' '));
  });

  it('lässt Sätze ohne Verweis unverändert', () => {
    expect(verweiseTrennen('Ganz ohne.')).toEqual([{ text: 'Ganz ohne.' }]);
  });
});

describe('RechtsText', () => {
  it('setzt eine §-Marke mit Klartext-Namen für Screenreader', () => {
    const html = renderToStaticMarkup(React.createElement(RechtsText, { palette: LIGHT_PALETTE, t }, 'Fechten Sie an (OR Art. 270b Abs. 1).'));
    expect(html).toContain('aria-label="Rechtsgrundlage: OR Art. 270b Abs. 1"');
    expect(html).toContain('>§</button>');
    expect(html).toContain('hidden=""');
    expect(html).toContain('(OR Art. 270b Abs. 1)'); // für den Druck vorhanden, nur verborgen
  });
});

describe('Vertiefung', () => {
  it('ist zu, zählt die Absätze und bleibt für den Druck im DOM', () => {
    const html = renderToStaticMarkup(React.createElement(Vertiefung, { palette: LIGHT_PALETTE, t },
      React.createElement('p', { key: 1 }, 'Eins'), React.createElement('p', { key: 2 }, 'Zwei')));
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('Mehr dazu (2)');
    expect(html).toContain('mp-belege-liste');
    expect(html).toContain('Zwei');
  });

  it('macht einen reinen Info-Schritt nicht zur Aufgabe', () => {
    const schritt = React.createElement(AblaufStep, { title: 'x' },
      React.createElement('p', null, React.createElement(RechtsText, { t }, 'Satz (OR Art. 1).')),
      React.createElement(Vertiefung, { t }, React.createElement('p', null, 'Mehr')));
    expect(istInfoSchritt(schritt)).toBe(true);
  });
});
