import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { SEITEN } from '../../scripts/seiten-inhalt.mjs';
import { SPRACHEN, RAHMEN } from '../../scripts/seiten-sprachen.mjs';

// Rechtsprüfung 16.11.2026 (EL, ALV, AHV): Der allgemeine Hinweis «nennt bewusst keine Beträge und Fristen»
// stimmt auf Seiten zu reinem Bundesrecht nicht — dort gelten Fristen und Altersgrenzen überall gleich und
// werden genannt. Diese Seiten tragen `bundesrecht: true` und einen eigenen Hinweis; alle übrigen den alten.
const lies = (pfad, s) => fs.readFileSync(path.resolve(process.cwd(), 'public', ...`${s.praefix}${pfad}`.split('/'), 'index.html'), 'utf8');
const ohneTags = (t) => t.replace(/<[^>]+>/g, '');

describe('Erklärseiten zu Bundesrecht: eigener Hinweis', () => {
  it('jede Sprache hat beide Texte, und der neue verspricht nicht «keine Fristen»', () => {
    for (const s of SPRACHEN) {
      expect(RAHMEN[s.code].kurzhinweisBund, s.code).toBeTruthy();
      expect(RAHMEN[s.code].vorbehaltBund, s.code).toBeTruthy();
    }
    expect(RAHMEN.de.kurzhinweisBund).not.toMatch(/keine Beträge und Fristen/);
    expect(RAHMEN.de.vorbehaltBund).not.toMatch(/keine Beträge, Fristen/);
    // Wer Sätze nennt, darf nicht «keine Sätze» versprechen.
    expect(RAHMEN.de.kurzhinweisSaetze).not.toMatch(/keine Beträge|Sätze nicht/);
    expect(RAHMEN.de.vorbehaltSaetze).not.toMatch(/keine Beträge, Sätze/);
  });

  it('mindestens eine Seite ist so markiert, und es sind nicht alle', () => {
    const bund = SEITEN.filter((s) => s.bundesrecht);
    expect(bund.length).toBeGreaterThan(0);
    expect(bund.length).toBeLessThan(SEITEN.length);
  });

  for (const seite of SEITEN) {
    it(`/${seite.pfad}/ trägt in allen Sprachen den passenden Hinweis`, () => {
      for (const s of SPRACHEN) {
        const html = lies(seite.pfad, s);
        const R = RAHMEN[s.code];
        // Seiten mit benannten Beträgen (/familie/, 07.12.2026): Deutsch mit eigenem Hinweis, die Übersetzungen
        // ohne Beträge, aber mit Bundesrechts-Fristen, darum mit dem Bundesrechts-Hinweis.
        // Feste Sätze (`saetze`, 06.12.2026) nur auf Deutsch; die Übersetzungen nennen sie nicht.
        const eigen = seite.betraege && s.code === 'de';
        const mitSaetzen = seite.saetze && s.code === 'de';
        // Feste Konkordatszahlen (`zahlen`, /stipendien/, 10.12.2026) nur auf Deutsch.
        const mitZahlen = seite.zahlen && s.code === 'de';
        const wieBund = seite.bundesrecht || (seite.betraege && s.code !== 'de');
        const kurz = eigen ? R.kurzhinweisBetraege : mitSaetzen ? R.kurzhinweisSaetze : mitZahlen ? R.kurzhinweisZahlen : wieBund ? R.kurzhinweisBund : R.kurzhinweis;
        const vor = eigen ? R.vorbehaltBetraege : mitSaetzen ? R.vorbehaltSaetze : mitZahlen ? R.vorbehaltZahlen : wieBund ? R.vorbehaltBund : R.vorbehalt;
        expect(html.replace(/&amp;/g, '&'), `${s.code} kurz`).toContain(kurz);
        expect(ohneTags(html), `${s.code} Vorbehalt`).toContain(ohneTags(vor));
      }
    });
  }
});
