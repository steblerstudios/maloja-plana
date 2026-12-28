import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { SEITEN } from '../../scripts/seiten-inhalt.mjs';
import { HINTERGRUND } from '../../scripts/seiten/hintergrund.mjs';
import { appWeg } from '../../scripts/seiten-ziele.mjs';
import { VALID_VIEWS, UMLEITUNGEN } from '../utils/hashRouter.js';

// Ein Knopf je Teil (Entscheid Stebler Studios 06.12.2026, Konzept «Krank oder verunfallt», Abschnitt d):
// Ein Abschnitt einer Erklärseite kann `app: { ansicht, text }` tragen und bekommt dann in seiner Wegleiste
// einen eigenen Weg in diese App-Ansicht, neben dem einen «Beispiel ansehen» der Seite
// (erklaerseiteZumWerkzeug.test.js). Dieser Wächter hält drei Dinge fest:
//   1. jedes Ziel ist eine echte Ansicht der App, keine Umleitung (der Bau kann hashRouter.js nicht laden);
//   2. welche Teile einen Knopf tragen, steht hier ausdrücklich — wer einen dazugibt, trägt ihn hier ein;
//   3. der Knopf steht in der ausgelieferten Seite im richtigen Teil, mit der Adresse ins Beispiel.

// Seite → { Abschnitt-id: App-Ansicht }. Neue Einträge zuerst hier, dann am Abschnitt.
// Geplant, sobald die Seite gebaut ist: 'krank-oder-verunfallt' → Teil 2 unfallkrankheit, Teil 3 kvg, Teil 5 iv.
const ERWARTET = {
  // Stebler Studios 06.12.2026, «Ja, die zwei klaren» (Vorschlagsliste docs/entscheide/erklaerseite-app-knoepfe-2026-12.md).
  arbeitslosigkeit: { anmelden: 'stelleverloren' },
  krankenkasse: { nachbar: 'kvgwechsel', franchise: 'kvg' },
  // Stebler Studios 06.12.2026, Durchgang der übrigen drei Vorschläge: alle Ja.
  ergaenzungsleistungen: { voraussetzungen: 'iv' },
  'ahv-pensionierung': { mehr: 'pflege' },
  // Mieten (07.12.2026): der Teil «frist» führt in beide Abläufe, darum dort eine Liste.
  mieten: { frist: ['wohnunggekuendigt', 'mietesteigt'], kuendigung: 'wohnunggekuendigt', erhoehung: 'mietesteigt', mietbeitraege: 'mietzins' },
};

const WURZEL = process.cwd();
const lies = (pfad) => fs.readFileSync(path.resolve(WURZEL, 'public', pfad, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ALLE = [...SEITEN, ...HINTERGRUND];
const gefunden = {};
for (const s of ALLE) {
  for (const a of s.abschnitte || []) {
    if (!a.app) continue;
    (gefunden[s.pfad] ||= {})[a.id] = Array.isArray(a.app) ? a.app.map((x) => x.ansicht) : a.app.ansicht;
  }
}

describe('Knopf je Teil in die App', () => {
  it('der Weg führt ins Beispiel der Ansicht, ruhig beschriftet und maskiert', () => {
    const html = appWeg({ ansicht: 'kvg', text: 'Franchise & Selbstbehalt' }, esc, 'probe');
    expect(html).toBe('<a class="weg weg-app" href="/app/?beispiel#/kvg"><span aria-hidden="true">→</span> '
      + '<span class="weg-wo">In der App</span> Franchise &amp; Selbstbehalt</a>');
  });

  it('ohne Ansicht oder Text bricht der Bau ab, statt einen leeren Knopf auszuliefern', () => {
    expect(() => appWeg('kvg', esc, 'probe')).toThrow(/probe/);
    expect(() => appWeg({ ansicht: 'kvg' }, esc, 'probe')).toThrow();
    expect(() => appWeg({ ansicht: '/app/#kvg', text: 'x' }, esc, 'probe')).toThrow();
  });

  // Beim Zusammenführen von Mieten (#980) und den Knöpfen (#984): Mieten hat die Wege auch in den Übersetzungen.
  it('«In der App» steht in der Sprache der Seite, eine unbekannte Sprache bricht ab', () => {
    const wort = { fr: 'Dans l’app', it: 'Nell’app', en: 'In the app', rm: 'En l’app' };
    for (const [code, w] of Object.entries(wort)) {
      const html = lies(`${code}/mieten`);
      expect((html.match(/class="weg-wo"/g) || []).length, code).toBe(5);
      expect(html, code).toContain(`<span class="weg-wo">${w}</span>`);
      expect(html, code).not.toContain('<span class="weg-wo">In der App');
    }
    expect(() => appWeg({ ansicht: 'kvg', text: 'x' }, esc, 'probe', 'xx')).toThrow(/xx/);
  });

  it('die Teile mit Knopf sind genau die hier eingetragenen', () => {
    expect(gefunden).toEqual(ERWARTET);
  });

  it('jedes Ziel ist eine echte Seite der App, keine Umleitung', () => {
    for (const ziele of Object.values(ERWARTET)) {
      for (const view of Object.values(ziele).flat()) {
        expect(VALID_VIEWS.has(view), view).toBe(true);
        expect(UMLEITUNGEN[view], view).toBeUndefined();
      }
    }
  });

  it('Knöpfe gibt es nur auf Seiten mit Schichten (sonst fehlt die Wegleiste)', () => {
    for (const pfad of Object.keys(ERWARTET)) {
      expect(ALLE.find((s) => s.pfad === pfad).schichten, pfad).toBe(true);
    }
  });

  for (const [pfad, ziele] of Object.entries(ERWARTET)) {
    for (const [id, view] of Object.entries(ziele)) {
      it(`${pfad} #${id} → #/${view} steht im eigenen Teil`, () => {
        const html = lies(pfad);
        const start = html.indexOf(`id="${id}"`);
        expect(start, `Teil ${id}`).toBeGreaterThan(-1);
        const ende = html.indexOf('<h2', start + 1);
        const teil = html.slice(start, ende === -1 ? undefined : ende);
        for (const v of [view].flat()) expect(teil).toContain(`<a class="weg weg-app" href="/app/?beispiel#/${v}">`);
      });
    }
  }
});
