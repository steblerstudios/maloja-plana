import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

// Befund App-Überblick 30.11.2026 (docs/entscheide/app-ueberblick-2026-11.md, Vorschlag 9): im Beispiel aus der
// Fusszeile und im Probier-Modus schrieben zwei Stellen in den echten Speicher und lasen dort die echten Werte:
//   - das Datum der letzten Vorsorge-Untersuchung (or5_vorsorge_lastvisit, KVG-Leistungen, Kapitel Gesundheit)
//   - die Auswahl der Lebenslagen (or5_lebenszustaende, «Was steht mir zu?», Anspruch-Check)
// Regel wie bei Kalender und Merkliste: vorläufig wird nichts gespeichert, und die echten Werte bleiben unsichtbar.

let store;
beforeEach(() => {
  store = {};
  globalThis.localStorage = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
  };
});

const SRC = path.join(__dirname, '..');
const lies = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');

describe('Vorsorge-Daten', () => {
  it('vorläufig: echte Daten unsichtbar, nichts geschrieben', async () => {
    const { loadVorsorgeDates, saveVorsorgeDate } = await import('../utils/vorsorge.js');
    store.or5_vorsorge_lastvisit = JSON.stringify({ mammografie: '2025-03-01' });
    expect(loadVorsorgeDates(true)).toEqual({});
    expect(saveVorsorgeDate('mammografie', '2026-01-01', true)).toBe('vorlaeufig');
    expect(JSON.parse(store.or5_vorsorge_lastvisit)).toEqual({ mammografie: '2025-03-01' });
  });
  it('echt: wie bisher', async () => {
    const { loadVorsorgeDates, saveVorsorgeDate } = await import('../utils/vorsorge.js');
    expect(saveVorsorgeDate('mammografie', '2026-01-01')).toBe(true);
    expect(loadVorsorgeDates()).toEqual({ mammografie: '2026-01-01' });
  });
});

describe('Lebenslagen', () => {
  it('vorläufig: beginnt leer, merkt sich die Auswahl nur im Arbeitsspeicher', async () => {
    const { ladeLebenszustaende, sichereLebenszustaende } = await import('../utils/lebenszustaendeSpeicher.js');
    store.or5_lebenszustaende = JSON.stringify(['alleinerziehend']);
    ladeLebenszustaende(false); // ein echter Besuch räumt eine frühere vorläufige Auswahl weg
    expect(ladeLebenszustaende(true)).toEqual([]);
    sichereLebenszustaende(['pflege'], true);
    // Schritt 2 → Schritt 3 im Anspruch-Check: die Auswahl trägt weiter …
    expect(ladeLebenszustaende(true)).toEqual(['pflege']);
    // … aber der echte Stand ist unberührt.
    expect(JSON.parse(store.or5_lebenszustaende)).toEqual(['alleinerziehend']);
  });
  it('echt: liest und schreibt den echten Stand und vergisst die vorläufige Auswahl', async () => {
    const { ladeLebenszustaende, sichereLebenszustaende } = await import('../utils/lebenszustaendeSpeicher.js');
    sichereLebenszustaende(['pflege'], true);
    store.or5_lebenszustaende = JSON.stringify(['alleinerziehend']);
    expect(ladeLebenszustaende(false)).toEqual(['alleinerziehend']);
    expect(ladeLebenszustaende(true)).toEqual([]);
    sichereLebenszustaende(['studium'], false);
    expect(JSON.parse(store.or5_lebenszustaende)).toEqual(['studium']);
  });
  it('kaputter Eintrag: leere Liste statt Absturz', async () => {
    const { ladeLebenszustaende } = await import('../utils/lebenszustaendeSpeicher.js');
    store.or5_lebenszustaende = '{kaputt';
    expect(ladeLebenszustaende(false)).toEqual([]);
  });
});

describe('die Stellen gehen nur noch über die vorläufig-bewussten Wege', () => {
  it('KVG-Leistungen gibt «vorläufig» beim Lesen und Speichern mit', () => {
    const s = lies('KVGLeistungen.jsx');
    expect(s).toMatch(/loadVorsorgeDates\(vorlaeufig\)/);
    expect(s).toMatch(/saveVorsorgeDate\(item\.key, v, vorlaeufig\)/);
  });
  it('Kapitel Gesundheit liest im Beispiel keine echten Daten', () => {
    expect(lies('bereiche/notfall/zuhause.jsx')).toMatch(/loadVorsorgeDates\(vorlaeufig\)/);
  });
  for (const f of ['Lebenssituationen.jsx', 'AnspruchCheck.jsx']) {
    it(f + ' greift nicht mehr selbst auf or5_lebenszustaende zu', () => {
      const s = lies(f);
      expect(s).not.toMatch(/localStorage\.(get|set)Item\([^)]*(storageKey|or5_lebenszustaende)/);
      expect(s).toMatch(/ladeLebenszustaende\(vorlaeufig\)/);
    });
  }
});

// Befund 27.12.2026 (PR #978, im Probier-Modus im Browser gefunden): wer Beispiel oder Probe verliess und auf
// derselben Seite blieb, sah weiter die vorläufige Auswahl. Der nächste Tipp schrieb sie in den echten Speicher
// (aus ['tiefesEinkommen'] wurde ['frischZugezogen']). Darum bauen die Ansichten beim Moduswechsel neu auf,
// wie der Kalender, und eine vorläufige Auswahl überlebt den Wechsel nicht.
describe('Moduswechsel: kein vorläufiger Stand über dem echten', () => {
  for (const ansicht of ['Lebenssituationen', 'AnspruchCheck', 'KVGLeistungen']) {
    it(ansicht + ' hängt beim Moduswechsel neu ein (key: datenModus)', () => {
      expect(lies('main.jsx')).toMatch(new RegExp('React\\.createElement\\(' + ansicht + ', \\{ key: datenModus,'));
    });
  }
  it('eine vorläufige Auswahl wird beim Moduswechsel vergessen, der echte Stand bleibt', async () => {
    const m = await import('../utils/lebenszustaendeSpeicher.js');
    store.or5_lebenszustaende = JSON.stringify(['tiefesEinkommen']);
    m.sichereLebenszustaende(['ausbildung'], true);
    expect(m.ladeLebenszustaende(true)).toEqual(['ausbildung']);
    m.vergissVorlaeufigeLebenszustaende(); // Probe verlassen, ohne «Was steht mir zu?» im echten Stand zu öffnen
    expect(m.ladeLebenszustaende(true)).toEqual([]); // nächstes Beispiel beginnt leer
    expect(JSON.parse(store.or5_lebenszustaende)).toEqual(['tiefesEinkommen']);
  });
  it('main.jsx vergisst die vorläufige Auswahl bei jedem Wechsel des Datenstands, vor dem Aufbau der Ansichten', () => {
    const s = lies('main.jsx');
    expect(s).toMatch(/import \{ vergissVorlaeufigeLebenszustaende \} from '\.\/utils\/lebenszustaendeSpeicher\.js'/);
    expect(s).toMatch(/if \(letzterDatenModus\.current !== datenModus\) \{\s*letzterDatenModus\.current = datenModus;\s*vergissVorlaeufigeLebenszustaende\(\);/);
  });
});
