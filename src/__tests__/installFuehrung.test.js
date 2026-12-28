// Geführte Installations-Anleitung (Rundgang Grössen/Weissraum, 28.11.2026).
// Wächter: je Schritt ein Bild, Bilder ohne Schrift und ohne eigene Farben, die Liste bleibt
// erreichbar, Tippflächen ≥ 44 px, nur iPhone und Android werden geführt.
// Geprüft wird das gerenderte Markup (kein jsdom im Projekt), dazu die Quelle der Bilder.
import { describe, it, expect, afterEach } from 'vitest';
import React from 'react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { InstallGuide, Fuehrung } from '../InstallGuide.jsx';
import { INSTALL_BILDER, InstallBild } from '../components/InstallBilder.jsx';
import { LIGHT_PALETTE, DARK_PALETTE } from '../config/constants.js';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import rm from '../i18n/rm.js';
import en from '../i18n/en.js';

const SPRACHEN = { de, fr, it: it_, rm, en };
const GEFUEHRT = ['ios', 'android'];

// t() wie in der App: Pfad auflösen, sonst den Schlüssel zurückgeben.
const tAus = (paket) => (k, vars) => {
  const v = k.split('.').reduce((o, s) => (o && o[s] !== undefined ? o[s] : undefined), paket);
  if (v === undefined) return k;
  if (typeof v === 'string' && vars) return v.replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? '');
  return v;
};

const UA = {
  ios: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  android: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36',
  macSafari: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
};
const mitGeraet = (ua, touch, fn) => {
  const alt = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.defineProperty(globalThis, 'navigator', { value: { userAgent: ua, platform: '', maxTouchPoints: touch }, configurable: true });
  try { return fn(); } finally { if (alt) Object.defineProperty(globalThis, 'navigator', alt); else delete globalThis.navigator; }
};
const seite = (t, palette = LIGHT_PALETTE) => renderToStaticMarkup(React.createElement(InstallGuide, {
  palette, t, onNavigate: () => {}, onPromptWeg: () => {},
}));

describe('Installations-Führung · Bilder', () => {
  it('je geführtem Gerät genau ein Bild pro Textschritt, in allen fünf Sprachen', () => {
    for (const [sprache, paket] of Object.entries(SPRACHEN)) {
      for (const g of GEFUEHRT) {
        expect(INSTALL_BILDER[g].length, `${sprache}/${g}`).toBe(paket.install.schritte[g].length);
      }
    }
  });

  it('die neuen Texte gibt es in allen fünf Sprachen', () => {
    for (const [sprache, paket] of Object.entries(SPRACHEN)) {
      for (const k of ['alsFuehrung', 'alsListe', 'vonVorn', 'bildHinweis']) {
        expect(typeof paket.install.fuehrung[k], `${sprache}.${k}`).toBe('string');
      }
    }
  });

  it('jedes Bild ist Schmuck: aria-hidden, ohne Schrift, mit einer markierten Stelle, je Schritt verschieden', () => {
    for (const g of GEFUEHRT) {
      const bilder = INSTALL_BILDER[g].map((_, i) =>
        renderToStaticMarkup(React.createElement(InstallBild, { kennung: g, schritt: i, palette: LIGHT_PALETTE })));
      for (const html of bilder) {
        expect(html).toMatch(/^<svg[^>]*aria-hidden="true"/);
        expect(html).not.toMatch(/<text\b/);
        expect(html).toContain('stroke="' + LIGHT_PALETTE.sand + '"');
      }
      expect(new Set(bilder).size, g).toBe(bilder.length);
    }
  });

  it('Farben nur aus der Palette (Dunkelmodus): keine Farbwerte in der Quelle, kein «undefined» im Bild', () => {
    const quelle = readFileSync(resolve(__dirname, '../components/InstallBilder.jsx'), 'utf8');
    expect(quelle).not.toMatch(/#[0-9a-fA-F]{3,8}\b|rgba?\(/);
    for (const palette of [LIGHT_PALETTE, DARK_PALETTE]) {
      for (const g of GEFUEHRT) {
        INSTALL_BILDER[g].forEach((_, i) => {
          const html = renderToStaticMarkup(React.createElement(InstallBild, { kennung: g, schritt: i, palette }));
          expect(html, `${g}/${i}`).not.toContain('undefined');
        });
      }
    }
  });
});

describe('Installations-Führung · Bedienung', () => {
  afterEach(() => { delete globalThis.localStorage; });

  it('erster Schritt: Text, «Schritt 1 von 4», «Weiter» ≥ 44 px, noch kein «Zurück»', () => {
    const t = tAus(de);
    const html = renderToStaticMarkup(React.createElement(Fuehrung, {
      kennung: 'ios', schritte: de.install.schritte.ios, t, palette: LIGHT_PALETTE,
    }));
    expect(html).toContain(de.install.schritte.ios[0]);
    expect(html).toContain('Schritt 1 von 4');
    expect(html).toContain('aria-live="polite"');
    const knoepfe = html.match(/<button[^>]*>[^<]*<\/button>/g) || [];
    expect(knoepfe.map((b) => b.replace(/<[^>]+>/g, ''))).toEqual(['Weiter']);
    for (const b of knoepfe) expect(Number(b.match(/min-height:\s*(\d+)px/)[1])).toBeGreaterThanOrEqual(44);
  });

  it('iPhone: die Seite führt, die Liste ist einen Knopf entfernt (≥ 44 px)', () => {
    mitGeraet(UA.ios, 5, () => {
      for (const paket of [de, fr]) {
        const html = seite(tAus(paket));
        expect(html).toContain('data-testid="install-fuehrung"');
        const umschalter = html.match(new RegExp('<button[^>]*>' + paket.install.fuehrung.alsListe.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '</button>'));
        expect(umschalter, 'Knopf «Alle Schritte als Liste»').not.toBeNull();
        expect(umschalter[0]).toMatch(/min-height:\s*44px/);
      }
    });
  });

  it('Android führt ebenfalls; Mac/Safari bleibt beim Text', () => {
    mitGeraet(UA.android, 5, () => expect(seite(tAus(de))).toContain('install-fuehrung'));
    mitGeraet(UA.macSafari, 0, () => {
      const html = seite(tAus(de));
      expect(html).not.toContain('install-fuehrung');
      expect(html).toContain(de.install.schritte.macSafari[1]);
    });
  });

  it('im Dunkelmodus rendert die Führung ohne fehlende Farbe', () => {
    mitGeraet(UA.ios, 5, () => expect(seite(tAus(de), DARK_PALETTE)).not.toContain('undefined'));
  });
});
