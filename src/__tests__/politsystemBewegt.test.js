// «Wie die Schweiz entscheidet: zum Ausprobieren» unter /politsystem/bewegt/ (scripts/seiten/politsystem-bewegt.mjs).
// Entscheide Stebler Studios 30.11.2026: Handy-Test bestanden; «Nur die Figuren, im Rahmen»; «neuer Name»;
// «die Seite einzeln» — je Figur eine Seite plus Übersicht, als Eingangstor (verstehen → App → Maloja holen).
// Prüfung 30.11.2026: docs/entscheide/kugelbahn-pruefung-2026-11-30.md.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { kugelbahnTeile, KAPITEL, seitePfad } from '../../scripts/seiten/politsystem-bewegt.mjs';

const WURZEL = path.resolve(__dirname, '..', '..');
const lies = (...p) => fs.readFileSync(path.join(WURZEL, ...p), 'utf8');
const ohneSvg = (h) => h.replace(/<svg[\s\S]*?<\/svg>/g, '');
const t = kugelbahnTeile();
const uebersicht = lies('public', 'politsystem', 'bewegt', 'index.html');
const seiten = Object.fromEntries(KAPITEL.map((k) => [k.frage, lies('public', 'politsystem', 'bewegt', k.frage, 'index.html')]));
const politsystem = lies('public', 'politsystem', 'index.html');

describe('Zum Ausprobieren: Teile aus der Werkstatt', () => {
  it('sechs Figuren in der Reihenfolge von /politsystem/, mit denselben Fragentiteln', () => {
    expect(KAPITEL.map((k) => k.frage)).toEqual(['ebenen', 'weg', 'bundesrat', 'mehr', 'nationalrat', 'staenderat']);
    const titel = Object.fromEntries([...politsystem.matchAll(/<h2 id="([\w-]+)"[^>]*><span class="nr">\d+<\/span> ([^<]+)<\/h2>/g)].map((m) => [m[1], m[2]]));
    for (const k of KAPITEL) {
      expect(titel[k.frage], k.frage).toBeTruthy();
      if (k.frage !== 'weg') expect(k.titel).toBe(titel[k.frage]);
    }
  });

  it('kein zweiter Fliesstext: je Figur ein Erklärsatz, sonst nur Bedienung und Anzeigen', () => {
    for (const k of t.kapitel) {
      expect(k.kasten).not.toMatch(/<p>(?!\s*<label)/);
      expect(k.kasten).not.toContain('class="zeile"');
    }
  });

  it('Befunde der Prüfung sind eingearbeitet', () => {
    const alles = t.kapitel.map((k) => k.satz + k.kasten + k.hinweise.join('')).join('');
    expect(alles).not.toContain('Zürich zählt beim Volk gut 40-mal');
    expect(alles).not.toContain('Die Einwohner stehen');
    expect(alles).not.toContain('sind gedacht');
    expect(alles).not.toContain('<p style=');
    expect(t['kugelbahn.js']).not.toContain('Seit der Wahl von 2003 hat die SVP einen Sitz mehr');
    expect(t['kugelbahn.js']).not.toContain('Die andern:');
    expect(t['kugelbahn.js']).not.toMatch(/"weiter":\["#/);
  });

  it('jede Figur läuft nur, wenn sie auf der Seite steht', () => {
    for (const k of KAPITEL) expect(t['kugelbahn.js']).toContain(`if (document.querySelector("#${k.figur}")) {`);
    // Das Modul muss als Ganzes gültig bleiben (kein «if» mitten in einem Ausdruck).
    expect(t['kugelbahn.js']).not.toMatch(/=>\s*if \(/);
    expect(t['kugelbahn.js']).not.toMatch(/\)\s*if \(document/);
  });

  it('Malojas Farben statt der Werkstatt-Palette, keine eingebetteten Schriften', () => {
    expect(t.stil).not.toMatch(/var\(--kb-(bg|text|leise|flaeche|sage|sage-text|linie|fokus)\)/);
    expect(t.stil).not.toMatch(/@font-face/);
    expect(t.stil).not.toMatch(/#ff6b6b|#6be0a0|#6b9bff/);
  });

  it('nennt die Lizenz des Anatomy-Kits im Kopf des Skripts', () => {
    expect(t['kugelbahn.js'].startsWith('/*! Anatomy-Kit, MIT, Lizenz: /licenses/anatomy-LICENSE.txt')).toBe(true);
    expect(fs.existsSync(path.join(WURZEL, 'public', 'licenses', 'anatomy-LICENSE.txt'))).toBe(true);
  });

  it('bricht ab, wenn die Quelle sich ändert, statt still etwas Halbes zu liefern', () => {
    expect(() => kugelbahnTeile('<html><head><meta charset="utf-8"></head><body></body></html>')).toThrow(/Skript/);
  });
});

describe('Zum Ausprobieren: die ausgelieferten Seiten', () => {
  it('Skripte liegen genau so unter public/politsystem/bewegt/, wie der Bau sie erzeugt', () => {
    expect(lies('public', 'politsystem', 'bewegt', 'farbe.js')).toBe(t['farbe.js']);
    expect(lies('public', 'politsystem', 'bewegt', 'kugelbahn.js')).toBe(t['kugelbahn.js']);
  });

  it.each(['index', ...KAPITEL.map((k) => k.frage)])('%s: Skripte nur als Dateien, strenge CSP, noindex, Maloja-Rahmen', (name) => {
    const html = name === 'index' ? uebersicht : seiten[name];
    const skripte = [...html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)];
    expect(skripte.map((m) => m[1].trim())).toEqual(['src="/politsystem/bewegt/farbe.js"', 'type="module" src="/politsystem/bewegt/kugelbahn.js"']);
    for (const m of skripte) expect(m[2]).toBe('');
    expect(ohneSvg(html)).not.toMatch(/\son[a-z]+=["']/i);
    expect(html).toContain("script-src 'self'");
    expect(html).toContain('<meta name="robots" content="noindex, follow">');
    expect(html).toMatch(/<body class="iso"><script src="\/politsystem\/bewegt\/farbe\.js"><\/script>/);
    expect(ohneSvg(html)).toMatch(/<a class="marke" href="\/">/);
    expect(ohneSvg(html)).toMatch(/<footer>[\s\S]*href="\/rechtliches\/"/);
  });

  it('Übersicht: neuer Name, Liste der sechs Bilder, Weg in die App', () => {
    const h = ohneSvg(uebersicht);
    expect(h).toContain('<h1>Wie die Schweiz entscheidet: zum Ausprobieren</h1>');
    for (const k of KAPITEL) expect(h).toContain(`href="${seitePfad(k.frage)}"`);
    expect(h).toContain('href="/app/?beispiel#/einbuergerung"');
  });

  it.each(KAPITEL.map((k, i) => [k.frage, k, i]))('%s: genau eine Figur im Kasten, Quellen-Link, Blättern, Weg in die App', (frage, k, i) => {
    const h = seiten[frage];
    const o = ohneSvg(h);
    expect(o).toContain(`<h1>${k.titel}</h1>`);
    expect(o).toContain(`Bild ${i + 1} von 6`);
    expect(h).toMatch(new RegExp(`<section class="kb-kasten"[\\s\\S]*?id="${k.figur}"`));
    for (const andere of KAPITEL.filter((x) => x !== k)) expect(h).not.toContain(`id="${andere.figur}"`);
    expect(o).toContain(`href="/politsystem/#${frage}"`);
    expect(o).toMatch(/<nav class="kb-blaettern"/);
    expect(o).toContain('href="/app/?beispiel#/einbuergerung"');
    expect(o).toMatch(/<nav class="krume"[\s\S]*?Zum Ausprobieren<\/a> › /);
  });

  it('Bundesrat: der Hinweis sagt, dass die Reihenfolge ein Beispiel ist (BV 176)', () => {
    expect(seiten.bundesrat).toContain('Die Reihenfolge der Räder ist ein Beispiel.');
  });
});

describe('Wege zu den Bildern', () => {
  const start = lies('website', 'index.html');

  it('/politsystem/ führt von jeder der sechs Fragen zu ihrem Bild', () => {
    for (const k of KAPITEL) expect(politsystem, k.frage).toContain(`href="${seitePfad(k.frage)}"`);
  });

  it('die Startseite hat einen eigenen Abschnitt mit Bild und beiden Wegen, ohne falsches Versprechen', () => {
    const ab = start.match(/<section id="politik"[\s\S]*?<\/section>/);
    expect(ab).toBeTruthy();
    expect(ab[0]).toContain('src="/politsystem/kugelbahn.svg"');
    expect(ab[0]).toContain('href="/politsystem/bewegt/"');
    expect(ab[0]).toContain('href="/politsystem/bewegt/weg/"');
    expect(ab[0]).toContain('href="/politsystem/"');
    expect(ab[0]).not.toContain('bewegt sich nur, wenn Sie es tun');
    expect(ab[0]).toMatch(/alt="[^"]{20,}"/);
  });

  it('Kopf, Leiste und Fusszeile der Startseite führen zu «Politik»', () => {
    expect((start.match(/href="#politik"/g) || []).length).toBeGreaterThanOrEqual(2);
    const fuss = start.match(/<nav aria-labelledby="f-entdecken">[\s\S]*?<\/nav>/)[0];
    expect(fuss).toContain('href="/politsystem/"');
    expect(fuss).toContain('href="/politsystem/bewegt/"');
  });

  it('das Bild für die Startseite trägt seine Farben selbst und nichts Ausführbares', () => {
    const svg = lies('public', 'politsystem', 'kugelbahn.svg');
    expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
    expect(svg).toContain('.iso-fill{');
    expect(svg).toContain('prefers-color-scheme: dark');
    expect(svg).not.toMatch(/<script|<foreignObject|\son[a-z]+="/i);
  });
});
