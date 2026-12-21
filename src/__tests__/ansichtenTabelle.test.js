// Ansichts-Register Stufe 1 (Architektur-Durchsicht 29.11.2026): die Tabelle ANSICHTEN in main.jsx.
// Ob jede Ansicht im Browser wirklich etwas zeigt, prüft der Rundgang (npm run e2e). Hier: die Tabelle ist in sich stimmig.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { VALID_VIEWS, UMLEITUNGEN } from '../utils/hashRouter.js';
import { tabelle } from './_ansichten.js';

const main = readFileSync(new URL('../main.jsx', import.meta.url), 'utf8');
const T = tabelle(main);
const namen = Object.keys(T);

describe('ANSICHTEN — die Tabelle der Ansichten mit Standard-Angaben', () => {
  it('trägt die einfachen Ansichten (über 50)', () => {
    expect(namen.length).toBeGreaterThan(50);
  });

  it('jeder Eintrag ist eine gültige Adresse und keine Umleitung', () => {
    for (const n of namen) {
      expect(VALID_VIEWS.has(n), n).toBe(true);
      expect(UMLEITUNGEN[n], n).toBeUndefined();
    }
  });

  it('keine Ansicht steht zugleich in der Tabelle und als eigene Zeile in der Render-Kette', () => {
    // Nur die Render-Zeile zählt; `view === 'gepaeck'` für «aktiv» in der Navigation ist erlaubt.
    for (const n of namen) expect(main, n).not.toMatch(new RegExp("view === '" + n + "' && React\\.createElement"));
  });

  it('jede genannte Angabe gibt es in standardAngaben (sonst käme sie still als undefined an)', () => {
    const m = main.match(/const standardAngaben = \{([^}]*)\};/);
    expect(m).not.toBeNull();
    const vorhanden = new Set(m[1].split(',').map((s) => s.split(':')[0].trim()).filter(Boolean));
    for (const [n, e] of Object.entries(T)) {
      for (const a of e.angaben) expect(vorhanden.has(a), `${n}: ${a}`).toBe(true);
    }
  });

  it('jede Komponente ist in main.jsx definiert (nachgeladen oder importiert)', () => {
    for (const [n, e] of Object.entries(T)) {
      const definiert = new RegExp('const ' + e.komponente + ' = lazyMitTexten\\(').test(main)
        || new RegExp('import (?:\\{[^}]*\\b)?' + e.komponente + '\\b').test(main);
      expect(definiert, `${n}: ${e.komponente}`).toBe(true);
    }
  });

  it('gezeichnet wird über einen Nachschlag, mit palette und t für jede', () => {
    expect(main).toContain('const standardAnsicht = ANSICHTEN[view];');
    expect(main).toContain('standardAnsicht && React.createElement(standardAnsicht[0], standardProps(standardAnsicht[1]))');
    expect(main).toMatch(/const standardProps = \(namen\) => namen\.split\(' '\)\.reduce\([^\n]*\{ palette, t \}\)/);
  });
});
