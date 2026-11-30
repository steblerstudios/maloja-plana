// Die bewegte Kugelbahn, zerlegt für die Live-CSP (scripts/seiten/politsystem-bewegt.mjs).
// Ausgeliefert seit dem Handy-Test vom 30.11.2026 (Entscheid 05.11.2026 «Erst Handy-Test»).
// Diese Prüfung stellt sicher, dass die Zerlegung nichts übrig lässt, was `script-src 'self'`
// oder `font-src 'self'` live blockieren würde.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { kugelbahnDateien, KUGELBAHN_BASIS, KUGELBAHN_CSP } from '../../scripts/seiten/politsystem-bewegt.mjs';

const WURZEL = path.resolve(__dirname, '..', '..');
const d = kugelbahnDateien();
const html = d['index.html'];

describe('Kugelbahn, zerlegt für die Live-CSP', () => {
  it('liefert genau Seite, Farbschema und Kugelbahn', () => {
    expect(Object.keys(d).sort()).toEqual(['farbe.js', 'index.html', 'kugelbahn.js']);
  });

  it('hat kein eingebettetes Skript und keine Ereignis-Attribute mehr', () => {
    const skripte = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
    expect(skripte.map((m) => m[1].trim())).toEqual([
      `src="${KUGELBAHN_BASIS}farbe.js"`,
      `type="module" src="${KUGELBAHN_BASIS}kugelbahn.js"`,
    ]);
    for (const m of skripte) expect(m[2]).toBe('');
    expect(html).not.toMatch(/\son[a-z]+=["']/i);
  });

  it('setzt das Farbschema vor dem ersten Bild, also synchron gleich nach <body>', () => {
    expect(html).toMatch(/<body class="iso"><script src="\/politsystem\/bewegt\/farbe\.js"><\/script>/);
  });

  it('lädt Malojas eigene Schriften statt eingebetteter data:-Schriften', () => {
    expect(html).not.toContain('data:');
    const ziele = [...html.matchAll(/src:url\((\/fonts\/[^)]+)\)/g)].map((m) => m[1]);
    expect(ziele).toHaveLength(3);
    for (const z of ziele) expect(fs.existsSync(path.join(WURZEL, 'public', z))).toBe(true);
  });

  it('trägt die strenge CSP selbst und bleibt ausserhalb der Suche', () => {
    expect(html).toContain(`<meta http-equiv="Content-Security-Policy" content="${KUGELBAHN_CSP}">`);
    expect(KUGELBAHN_CSP).toContain("script-src 'self'");
    expect(KUGELBAHN_CSP).not.toContain('unsafe-eval');
    expect(html).toContain('<meta name="robots" content="noindex, follow">');
  });

  it('nennt die Lizenz des Anatomy-Kits im Kopf der Kugelbahn', () => {
    expect(d['kugelbahn.js'].startsWith('/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt')).toBe(true);
    expect(fs.existsSync(path.join(WURZEL, 'public', 'licenses', 'anatomy-LICENSE.txt'))).toBe(true);
  });

  it('führt gleich oben zurück zur Erklärseite', () => {
    expect(html).toContain('<a href="/politsystem/#abb-bahn"');
    expect(html).toContain('min-height:44px');
  });

  it('liegt ausgeliefert genau so unter public/politsystem/bewegt/, wie der Bau sie erzeugt', () => {
    for (const [datei, inhalt] of Object.entries(d)) {
      expect(fs.readFileSync(path.join(WURZEL, 'public', 'politsystem', 'bewegt', datei), 'utf8')).toBe(inhalt);
    }
  });

  it('bricht ab, wenn die Quelle sich ändert, statt still etwas Halbes zu liefern', () => {
    expect(() => kugelbahnDateien('<html><head><meta charset="utf-8"></head><body></body></html>')).toThrow(/Skript/);
  });
});
