// Die Kugelbahn zum Ausprobieren unter /politsystem/bewegt/ (scripts/seiten/politsystem-bewegt.mjs).
// Handy-Test bestanden 30.11.2026; Entscheid 30.11.2026 «Nur die Figuren, im Rahmen», «Eigener Abschnitt»
// auf der Startseite. Geprüft wird: keine Skripte, die die Live-CSP blockiert, nur die Figuren (kein
// zweiter Text), Malojas Rahmen und Farben, und die Wege dorthin.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { kugelbahnTeile, KAPITEL } from '../../scripts/seiten/politsystem-bewegt.mjs';

const WURZEL = path.resolve(__dirname, '..', '..');
const lies = (...p) => fs.readFileSync(path.join(WURZEL, ...p), 'utf8');
const t = kugelbahnTeile();
const seite = lies('public', 'politsystem', 'bewegt', 'index.html');
const ohneSvg = seite.replace(/<svg[\s\S]*?<\/svg>/g, '');

describe('Kugelbahn: Teile aus der Werkstatt', () => {
  it('nimmt genau die sechs Kapitel mit Figur, ohne «Was Sie selbst tun können» und ohne Quellenliste', () => {
    expect(KAPITEL.map(([id]) => id)).toEqual(['ebenen', 'weg', 'uhrwerk', 'mehr', 'nationalrat', 'staenderat']);
    for (const [id] of KAPITEL) expect(t.inhalt).toContain(`<section id="${id}"`);
    expect(t.inhalt).not.toContain('id="selbst"');
    expect(t.inhalt).not.toContain('class="kapitel quellen');
    expect(t.inhalt).not.toContain('class="zeile"');
  });

  it('wiederholt den Fliesstext nicht — höchstens ein Erklärsatz je Figur', () => {
    for (const [id] of KAPITEL) {
      const kap = t.inhalt.match(new RegExp(`<section id="${id}"[\\s\\S]*?</section>`))[0];
      const frei = [...kap.matchAll(/<p>([\s\S]*?)<\/p>/g)];
      expect(frei.length, id).toBeLessThanOrEqual(1);
    }
  });

  it('verweist je Figur auf die Frage mit Quellen auf /politsystem/', () => {
    const ids = [...lies('public', 'politsystem', 'index.html').matchAll(/<h2 id="([\w-]+)"/g)].map((m) => m[1]);
    for (const [, nach] of KAPITEL) {
      expect(t.inhalt).toContain(`href="/politsystem/#${nach}"`);
      expect(ids, nach).toContain(nach);
    }
  });

  it('nutzt Malojas Farben statt der Werkstatt-Palette', () => {
    expect(t.stil).not.toMatch(/var\(--kb-(bg|text|leise|flaeche|sage|sage-text|linie)\)/);
    expect(t.stil).toContain('var(--heidel-text)');
    expect(t.stil).not.toMatch(/@font-face/);
  });

  it('nennt die Lizenz des Anatomy-Kits im Kopf der Kugelbahn', () => {
    expect(t['kugelbahn.js'].startsWith('/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt')).toBe(true);
    expect(fs.existsSync(path.join(WURZEL, 'public', 'licenses', 'anatomy-LICENSE.txt'))).toBe(true);
  });

  it('bricht ab, wenn die Quelle sich ändert, statt still etwas Halbes zu liefern', () => {
    expect(() => kugelbahnTeile('<html><head><meta charset="utf-8"></head><body></body></html>')).toThrow(/Skript/);
  });
});

describe('Kugelbahn: die ausgelieferte Seite', () => {
  it('liegt mit ihren Skripten unter public/politsystem/bewegt/, genau wie der Bau sie erzeugt', () => {
    expect(lies('public', 'politsystem', 'bewegt', 'farbe.js')).toBe(t['farbe.js']);
    expect(lies('public', 'politsystem', 'bewegt', 'kugelbahn.js')).toBe(t['kugelbahn.js']);
  });

  it('lädt Skripte nur als Dateien von der eigenen Adresse, ohne Ereignis-Attribute', () => {
    const skripte = [...seite.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
    expect(skripte.map((m) => m[1].trim())).toEqual([
      'src="/politsystem/bewegt/farbe.js"',
      'type="module" src="/politsystem/bewegt/kugelbahn.js"',
    ]);
    for (const m of skripte) expect(m[2]).toBe('');
    expect(ohneSvg).not.toMatch(/\son[a-z]+=["']/i);
    expect(seite).toContain("script-src 'self'");
    expect(seite).not.toContain('unsafe-eval');
    expect(seite).toContain('<meta name="robots" content="noindex, follow">');
  });

  it('steht in Malojas Rahmen: Marke, Brotkrume, Rückweg, Fusszeile mit Rechtlichem', () => {
    expect(ohneSvg).toMatch(/<a class="marke" href="\/">/);
    expect(ohneSvg).toMatch(/<nav class="krume"[\s\S]*?href="\/politsystem\/">Politik erklärt<\/a> › Die Kugelbahn/);
    expect(ohneSvg).toContain('<a href="/politsystem/#abb-bahn">Zurück zu «Wie die Schweiz entscheidet»</a>');
    expect(ohneSvg).toContain('<h1>Die Kugelbahn zum Ausprobieren</h1>');
    expect(ohneSvg).toMatch(/<footer>[\s\S]*href="\/rechtliches\/"/);
  });

  it('setzt das Farbschema gleich nach <body>, vor dem ersten Bild', () => {
    expect(seite).toMatch(/<body class="iso"><script src="\/politsystem\/bewegt\/farbe\.js"><\/script>/);
  });
});

describe('Wege zur Kugelbahn', () => {
  const start = lies('website', 'index.html');

  it('die Startseite hat einen eigenen Abschnitt mit Bild und beiden Wegen', () => {
    const ab = start.match(/<section id="politik"[\s\S]*?<\/section>/);
    expect(ab).toBeTruthy();
    expect(ab[0]).toContain('src="/politsystem/kugelbahn.svg"');
    expect(ab[0]).toContain('href="/politsystem/bewegt/"');
    expect(ab[0]).toContain('href="/politsystem/"');
    expect(ab[0]).toMatch(/alt="[^"]{20,}"/);
  });

  it('die Fusszeile der Startseite führt zu beiden Seiten', () => {
    const fussEntdecken = start.match(/<nav aria-labelledby="f-entdecken">[\s\S]*?<\/nav>/)[0];
    expect(fussEntdecken).toContain('href="/politsystem/"');
    expect(fussEntdecken).toContain('href="/politsystem/bewegt/"');
  });

  it('das Bild für die Startseite trägt seine Farben selbst und nichts Ausführbares', () => {
    const svg = lies('public', 'politsystem', 'kugelbahn.svg');
    expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
    expect(svg).toContain('<style>');
    expect(svg).toContain('.iso-fill{');
    expect(svg).toContain('prefers-color-scheme: dark');
    expect(svg).not.toMatch(/<script|<foreignObject|\son[a-z]+="/i);
  });
});
