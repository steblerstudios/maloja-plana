// Ein Seitenkopf für alle Seiten (30.11.2026, Muster tcm-kompass `orte/OrtKopf.jsx`).
// Maloja hat dafür schon gemeinsame Bausteine: den Seitentitel (PageTitle, ein Rezept, F9-A1,
// Wächter kopfTitelGleich.test.js), den Kopf der Abläufe (AblaufContainer), der Rechner
// (RechnerForm) und der Fragen-Abläufe (FragenAblauf). Dieser Wächter hält fest, dass jede
// Seite aus dem Verteiler in main.jsx einen davon nutzt — eine neue Seite mit selbst gebautem
// Titel (wie bis 30.11. «Was steht mir zu?» mit eigenen 23 px) fällt hier auf.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve(__dirname, '..');
const main = fs.readFileSync(path.join(SRC, 'main.jsx'), 'utf8');

const importe = {};
for (const m of main.matchAll(/const (\w+) = lazyMitTexten\(\(\) => import\('\.\/([^']+)'\)/g)) importe[m[1]] = m[2];
for (const m of main.matchAll(/^import (\w+) from '\.\/([^']+\.jsx)'/gm)) importe[m[1]] = m[2];

const seiten = [...main.matchAll(/view === '(\w+)' && React\.createElement\((\w+)/g)]
  .map(([, view, komp]) => ({ view, komp, datei: importe[komp] }))
  .filter((s) => s.datei);

const KOEPFE = /\b(PageTitle|AblaufContainer|RechnerForm|FragenAblauf)\b/;

// Bekannte Ausnahmen, je mit Grund. Nicht erweitern ohne Grund.
const AUSNAHMEN = {
  // Schritt 1 ist der Schnellcheck; er trägt den Seitentitel (PageTitle in Schnellcheck.jsx).
  anspruchcheck: 'Schnellcheck.jsx',
  // Sicherung: zwei Karten nebeneinander mit Kartentiteln. Wird auf dem Zweig
  // feature/sicherung-rueckweg umgebaut; dort mitziehen, nicht hier (30.11.2026).
  export: null,
};

describe('Seitenkopf: jede Seite nutzt einen gemeinsamen Kopf', () => {
  it('der Verteiler kennt viele Seiten (Plausibilität)', () => {
    expect(seiten.length).toBeGreaterThan(50);
  });
  for (const s of seiten) {
    it(`${s.view} (${s.datei})`, () => {
      if (s.view in AUSNAHMEN) {
        const weiter = AUSNAHMEN[s.view];
        if (weiter) expect(fs.readFileSync(path.join(SRC, weiter), 'utf8')).toMatch(KOEPFE);
        return;
      }
      expect(fs.readFileSync(path.join(SRC, s.datei), 'utf8')).toMatch(KOEPFE);
    });
  }
});
