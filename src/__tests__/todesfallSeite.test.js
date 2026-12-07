import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { TODESFALL } from '../../scripts/seiten/todesfall.mjs';
import { HINTERGRUND } from '../../scripts/seiten/hintergrund.mjs';
import { ERKLAERSEITE, ZUM_VERSTEHEN } from '../components/ErklaerseiteLink.jsx';
import { VALID_VIEWS } from '../utils/hashRouter.js';

// ─────────────────────────────────────────────────────────────
// Hintergrundseite /todesfall/ · Entscheid Stebler Studios 06.12.2026
// Konzept und Prüfprotokoll: docs/entscheide/erklaerseite-todesfall-2026-12.md
//
// Drei Riegel:
//   1. Prüfdatum: Die Reform der Hinterlassenenrenten ist im Parlament hängig.
//      Wird der Test rot, Teil 5 und `stand` gegen den neuen Stand lesen.
//   2. Keine Beträge in Franken: Renten und Steuern ändern sich, die Seite
//      nennt Regeln, keine Zahlen.
//   3. Die Aussagen, die der Rechts- und die Fachprüfung korrigiert haben,
//      bleiben korrigiert («vermutet», «für den ganzen Betrag», Art. 34a …).
// ─────────────────────────────────────────────────────────────

const WURZEL = process.cwd();
const html = fs.readFileSync(path.resolve(WURZEL, 'public', 'todesfall', 'index.html'), 'utf8');
const text = html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

describe('/todesfall/', () => {
  it('steht in der Liste der Hintergrundseiten', () => {
    expect(HINTERGRUND).toContain(TODESFALL);
  });

  it('ist noch nicht über ihr Prüfdatum hinaus', () => {
    expect(TODESFALL.pruefenBis).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const heute = new Date().toISOString().slice(0, 10);
    expect(heute <= TODESFALL.pruefenBis, `Prüfdatum ${TODESFALL.pruefenBis} überschritten: Stand der Reform der Hinterlassenenrenten prüfen`).toBe(true);
  });

  it('das Merkblatt 3.03 ist noch nicht über sein Prüfdatum hinaus', () => {
    // Um den 1.1.2027 erscheint meist ein neues Merkblatt. «Auf einen Blick» und
    // Ziffern 1, 3, 7, 9 nachlesen, `datum` der Quelle und `merkblattPruefenBis` nachführen.
    const heute = new Date().toISOString().slice(0, 10);
    expect(heute <= TODESFALL.merkblattPruefenBis, `Merkblatt 3.03: Prüfdatum ${TODESFALL.merkblattPruefenBis} überschritten`).toBe(true);
  });

  it('nennt keine Beträge in Franken', () => {
    for (const muster of [/\bCHF\b/i, /\bFr\.\s*\d/, /\d[\d'’.]*\s*Franken/i, /\d+\s*%/]) {
      expect(text, `Muster ${muster}`).not.toMatch(muster);
    }
  });

  it('trägt den Vorbehalt oben und unten', () => {
    expect(text.slice(0, 1500)).toContain('keine Rechtsberatung');
    expect(text).toContain('Orientierungshilfe auf Basis öffentlicher Informationen');
  });

  it('nennt beide Fristen und die Reform', () => {
    expect(text).toContain('innert drei Monaten ausschlagen');
    expect(text).toContain('Innert eines Monats kann man das öffentliche Inventar verlangen');
    expect(text).toContain('Eine Reform ist im Parlament hängig');
  });

  it('behält die Korrekturen der Prüfung', () => {
    // ZGB 566 Abs. 2: vermutet, nicht «gilt als ausgeschlagen».
    expect(text).toContain('wird vermutet, dass die Erben ausschlagen');
    expect(text).not.toMatch(/gilt (die Erbschaft )?als ausgeschlagen/);
    // ZGB 603: solidarisch.
    expect(text).toContain('haftet für den ganzen Betrag');
    // ATSG 13a Abs. 2: eingetragene Partnerschaft wie Witwer.
    expect(text).toContain('wird wie ein Witwer behandelt');
    // ZStV: der Tod steht in Art. 34a, nicht in Art. 34.
    const zstv = TODESFALL.quellen.find((q) => q.key === 'zstv');
    expect(zstv.belegt).toContain('34a');
    // Merkblatt 3.03 (Hinterlassene), nicht 3.01 (Altersrenten).
    expect(TODESFALL.quellen.find((q) => q.key === 'merkblatt').url).toBe('https://www.ahv-iv.ch/p/3.03.d');
    // Keine Bankpraxis als Regel; keine Praxisaussage «meist» zur Bestattung.
    expect(text).not.toMatch(/Banken? geben/);
    expect(text).not.toMatch(/Meist wird sie aus der Erbschaft bezahlt/);
    // Prüfung am fertigen Text, 07.12.2026:
    // ZGB 579: Haftung trotz Ausschlagung nur bei Zahlungsunfähigkeit, gegenüber den Gläubigern.
    expect(text).toContain('War die verstorbene Person zahlungsunfähig, haftet man ihren Gläubigern');
    expect(text).not.toContain('grössere Zuwendungen');
    // ZGB 589: Annahme unter Inventar heisst weiter haften für die aufgelisteten Schulden.
    expect(text).toContain('dann haften Sie für die aufgelisteten Schulden weiter');
    // AHVG 29: auch Erziehungs- oder Betreuungsgutschriften zählen.
    expect(text).toContain('Gutschriften für Erziehung oder Betreuung');
    // BVG 20a: drei Wege, auch erhebliche Unterstützung.
    expect(text).toContain('in erheblichem Mass unterstützt');
    // UVG 29: nicht jeder Ehegatte erhält eine Rente.
    expect(text).toContain('eine Rente, nur eine einmalige Abfindung oder nichts');
  });

  it('alle Wege in die App führen auf Ansichten, die es gibt', () => {
    const wege = TODESFALL.abschnitte.flatMap((a) => a.wege || []).map((w) => w.href);
    const app = wege.filter((h) => h.startsWith('/app/'));
    expect(app.length).toBeGreaterThan(0);
    for (const h of app) {
      const view = h.split('#/')[1];
      expect(VALID_VIEWS.has(view), `unbekannte Ansicht ${view}`).toBe(true);
    }
  });

  it('die App führt zurück auf die Seite', () => {
    expect(ERKLAERSEITE.todesfall).toBe('/todesfall/');
    expect(ZUM_VERSTEHEN.basis.seiten.map(([href]) => href)).toContain('/todesfall/');
  });
});
