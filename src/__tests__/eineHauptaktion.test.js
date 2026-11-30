// Eine Hauptaktion pro Ansicht (30.11.2026; Regel seit Fassung 9 im Markenhandbuch §7 «Knöpfe»:
// Hauptknopf «einer je Seite oder Dialog»; bestätigt durch die Glas-Regeln der Schwester-Apps).
// Sperrklinke: gezählt werden Hauptknöpfe im Quelltext je Datei. Mehr als einer ist oft richtig
// (verschiedene Zustände, die nie gleichzeitig zu sehen sind: Schritt 1/2/3, fertig/unterwegs).
// Darum darf keine Datei MEHR haben als am 30.11.2026, und eine neue höchstens einen.
// Echte Doppelungen (gleichzeitig sichtbar) als Befund für Stebler Studios:
// docs/entscheide/muster-schwester-apps-2026-11.md, Etappe 5.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const SRC = path.resolve(__dirname, '..');
const dateien = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  if (e.isDirectory()) return ['__tests__', '_archiv', 'vendor'].includes(e.name) ? [] : dateien(p);
  return /\.jsx$/.test(e.name) ? [p] : [];
});
const HAUPT = /createElement\(PrimaryButton\b|knopfStil\((?:palette|p)(?:, 'haupt'|\)| \|\| LIGHT_PALETTE\))/g;

// Bestand 30.11.2026 (Dateien mit mehr als einem).
const BESTAND = {
  'AnspruchCheck.jsx': 3,      // Schritte 1/2/3, nie gleichzeitig
  'AblaufSchale.jsx': 2,       // fertig / unterwegs, nie gleichzeitig
  'Tour.jsx': 2,               // letzter Schritt / sonst
  'components/DatenLoeschen.jsx': 2, // vor / nach dem Löschen
  'PremiumSubsidy.jsx': 2,     // Angabe fehlt / Antrag
  'KKScanner.jsx': 2,          // Befund: Konflikt-Wahl und Speichern — prüfen
  'TaxCalculator.jsx': 2,      // Befund: Wohnkanton-«Ja» neben «Speichern» — prüfen
  'ZipExport.jsx': 2,          // Befund: Sicherung und Import nebeneinander; Zweig feature/sicherung-rueckweg
};

describe('Eine Hauptaktion pro Ansicht (Sperrklinke)', () => {
  it('keine Datei hat mehr Hauptknöpfe als erlaubt', () => {
    const zuViel = [];
    for (const f of dateien(SRC)) {
      const rel = path.relative(SRC, f).split(path.sep).join('/');
      if (rel === 'components/PrimaryButton.jsx' || rel === 'components/Fehlergrenze.jsx') continue;
      const n = (fs.readFileSync(f, 'utf8').match(HAUPT) || []).length;
      if (n > (BESTAND[rel] || 1)) zuViel.push(`${rel}: ${n}`);
    }
    expect(zuViel).toEqual([]);
  });
});
