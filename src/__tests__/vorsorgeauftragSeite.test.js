import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { VORSORGEAUFTRAG } from '../../scripts/seiten/vorsorgeauftrag.mjs';
import { HINTERGRUND } from '../../scripts/seiten/hintergrund.mjs';
import { ERKLAERSEITE, ZUM_VERSTEHEN } from '../components/ErklaerseiteLink.jsx';
import { VALID_VIEWS } from '../utils/hashRouter.js';

// ─────────────────────────────────────────────────────────────
// Hintergrundseite /vorsorgeauftrag/ · Bau-Ja Stebler Studios 07.12.2026
// Konzept, Entscheide G1–G6 und Prüfprotokoll: docs/entscheide/erklaerseite-vorsorgeauftrag-2026-12.md
//
// Drei Riegel:
//   1. Prüfdatum: Die Organspende wechselt laut BAG voraussichtlich 2028 zur
//      Widerspruchsregelung. Wird der Test rot, Teil 7 und `stand` gegen die
//      BAG-Seiten lesen, dann `pruefenBis` nachführen.
//   2. Keine Beträge in Franken: Gebühren sind kantonal.
//   3. Die Aussagen, die Rechts- und Fachprüfung korrigiert haben, bleiben korrigiert.
// ─────────────────────────────────────────────────────────────

const WURZEL = process.cwd();
const html = fs.readFileSync(path.resolve(WURZEL, 'public', 'vorsorgeauftrag', 'index.html'), 'utf8');
const text = html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<style[\s\S]*?<\/style>/g, ' ')
  .replace(/<!--[\s\S]*?-->/g, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

describe('/vorsorgeauftrag/', () => {
  it('steht in der Liste der Hintergrundseiten', () => {
    expect(HINTERGRUND).toContain(VORSORGEAUFTRAG);
  });

  it('ist noch nicht über ihr Prüfdatum hinaus (Organspende 2027/2028)', () => {
    expect(VORSORGEAUFTRAG.pruefenBis).toBe('2027-06-30');
    const heute = new Date().toISOString().slice(0, 10);
    expect(heute <= VORSORGEAUFTRAG.pruefenBis, `Prüfdatum ${VORSORGEAUFTRAG.pruefenBis} überschritten: BAG-Stand zur Organspende lesen`).toBe(true);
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

  it('nennt die Formvorschriften richtig', () => {
    expect(text).toContain('von Anfang bis Ende von Hand geschrieben, datiert und unterschrieben');
    expect(text).toContain('Ein am Computer geschriebener und nur unterschriebener Vorsorgeauftrag erfüllt die Form nicht');
    expect(text).toContain('ein vorgedrucktes Formular ist erlaubt, wenn Sie es datieren und unterschreiben');
  });

  it('spricht Paare ohne Trauschein ausdrücklich an (Entscheid G5)', () => {
    expect(text).toContain('Wer unverheiratet zusammenlebt, darf beim Geld nicht von Gesetzes wegen');
    expect(text).toContain('Wer weder verheiratet noch eingetragen ist, erbt von Gesetzes wegen nichts');
  });

  it('behält die Korrekturen der Prüfung', () => {
    // ZGB 360 Abs. 3, 363 Abs. 3: ablehnen, nicht bei Art. 366.
    expect(text).toContain('sie kann ihn auch ablehnen');
    // ZGB 368 Abs. 1: Antrag nur durch eine nahestehende Person.
    expect(text).toContain('auf Antrag einer nahestehenden Person');
    // ZGB 373 Abs. 1: nahestehende Person, nicht «wer meint».
    expect(text).toContain('Eine nahestehende Person kann sich schriftlich an die KESB wenden');
    // ZGB 363 Abs. 1: nur nachfragen, wenn unbekannt.
    expect(text).toContain('weiss sie nicht, ob ein Vorsorgeauftrag vorliegt');
    // ZGB 557 Abs. 1: Monatsfrist nach Einlieferung, keine Aussage «der Kanton bestimmt».
    expect(text).toContain('diese eröffnet es innert eines Monats');
    // Keine Negativaussage «kein Bundesgesetz» zur Bestattung.
    expect(text).not.toMatch(/kein Bundesgesetz/i);
    // ZGB 434: Behandlung ohne Zustimmung in der Klinik.
    expect(text).toContain('eine Behandlung ohne Zustimmung anordnen');
    // Fachfrage Beistandschaften: keine Entscheidung, Verweis an die KESB.
    expect(text).toContain('sagt das Gesetz nicht ausdrücklich');
    // Organspende: «voraussichtlich» und Angehörige auch nach 2028.
    expect(text).toContain('voraussichtlich ab dem ersten Halbjahr 2028');
    expect(text).toContain('Auch dann werden die Angehörigen gefragt');
    // Prüfung am fertigen Text, 07.12.2026:
    // ZStGV Anhang 1 Ziff. 23: die Eintragsgebühr ist Bundestarif, nicht kantonal.
    expect(text).toContain('Die Gebühr für den Eintrag beim Zivilstandsamt ist schweizweit gleich');
    expect(text).not.toMatch(/Gebühren für den Eintrag beim Zivilstandsamt[^.]*legen die Kantone/);
    // ZGB 462 Ziff. 3: neben den Grosseltern erbt kein Ehegatte, er erhält alles.
    expect(text).toContain('Erst wenn es auch keine Ehepartnerin und keinen Ehepartner gibt, erben die Grosseltern');
    // TxG Art. 8 Abs. 3 und 5: Angehörige können zustimmen, der eigene Wille geht vor.
    expect(text).toContain('oder, wenn keine Erklärung bekannt ist, die nächsten Angehörigen zustimmen');
    expect(text).toContain('Der Wille der Person geht dem der Angehörigen vor');
    // ZGB 372 Abs. 1, 379: dringliche Fälle.
    expect(text).toContain('ausser in dringlichen Fällen');
    // BVG 20a: Pensionskasse folgt dem Reglement, nicht dem Testament.
    expect(text).toContain('Leistungen der Pensionskasse folgen eigenen Regeln');
    // Keine Kantonskarte, bis die Quellen-Logik steht (G3).
    expect(html).not.toContain('kantonsatlas/#karte-kesb');
  });

  it('Swisstransplant ist als nicht amtlich gekennzeichnet', () => {
    const q = VORSORGEAUFTRAG.quellen.find((x) => x.key === 'swisstransplant');
    expect(q.amtlich).toBe(false);
    expect(VORSORGEAUFTRAG.quellenHinweis).toContain('Stiftung, keine Behörde');
  });

  it('alle Wege in die App führen auf Ansichten, die es gibt', () => {
    const wege = VORSORGEAUFTRAG.abschnitte.flatMap((a) => a.wege || []).map((w) => w.href);
    const app = wege.filter((h) => h.startsWith('/app/'));
    expect(app.length).toBeGreaterThan(0);
    for (const h of app) {
      const view = h.split('#/')[1];
      expect(VALID_VIEWS.has(view), `unbekannte Ansicht ${view}`).toBe(true);
    }
    // Die vier gespiegelten App-Seiten sind alle erreichbar.
    for (const v of ['vorsorgeauftrag', 'patientenverfuegung', 'bestattung', 'organ']) {
      expect(app.some((h) => h.endsWith('#/' + v)), v).toBe(true);
    }
  });

  it('die App führt zurück auf die Seite', () => {
    expect(ERKLAERSEITE.vorsorgeauftrag).toBe('/vorsorgeauftrag/');
    expect(ZUM_VERSTEHEN.notfall.seiten.map(([href]) => href)).toContain('/vorsorgeauftrag/');
    // Keine Karte ZUM Vorsorgeauftrag (Entscheid G3). Das Kapitel Gesundheit zeigt seit 07.12.2026 die vier Karten aus
    // dem Atlas-Teil «Gesundheit» (#954); keine davon gehört zum Vorsorgeauftrag.
    expect(ZUM_VERSTEHEN.notfall.karten.map(([href]) => href).filter((h) => /vorsorge/i.test(h))).toEqual([]);
  });
});
