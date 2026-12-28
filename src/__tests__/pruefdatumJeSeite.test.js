// Ein Prüfdatum je Erklärseite — Entscheid Stebler Studios vom 08.12.2026
// (Protokoll docs/entscheide/erklaerseite-vorsorge-2026-12.md).
//
// Anlass: Alle deutschen Seiten zeigten «Inhaltlich geprüft: November 2026»,
// auch eine Seite, die erst im Dezember geprüft wurde. Ein Datum, das nicht
// stimmt, ist schlimmer als keins. Jetzt kann der Seiteneintrag ein eigenes
// `geprueft` tragen; ohne Eintrag gilt das gemeinsame.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { GEPRUEFT, SEITEN, inhaltFuer, pruefdatum } from '../../scripts/seiten-inhalt.mjs';
import { SPRACHEN, RAHMEN } from '../../scripts/seiten-sprachen.mjs';

const WURZEL = path.resolve(__dirname, '../..');
const lies = (pfad, sprache) => fs.readFileSync(
  path.resolve(WURZEL, 'public', sprache.praefix || '', pfad, 'index.html'), 'utf8');
const DEUTSCH = SPRACHEN.find((s) => s.code === 'de');
const MONATE = 'Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember';

describe('pruefdatum: die Regel', () => {
  it('ohne Eintrag an der Seite gilt das gemeinsame Datum', () => {
    expect(pruefdatum({ pfad: 'x' }, DEUTSCH)).toBe(GEPRUEFT);
  });

  it('ein Eintrag an der Seite geht vor', () => {
    expect(pruefdatum({ pfad: 'x', geprueft: 'Dezember 2026' }, DEUTSCH)).toBe('Dezember 2026');
  });

  it('ohne Freigabe der Sprache gibt es gar kein Datum — auch nicht das der Seite', () => {
    // Sonst behauptete eine ungelesene Übersetzung eine Prüfung.
    expect(pruefdatum({ pfad: 'x', geprueft: 'Dezember 2026' }, { geprueft: null })).toBeNull();
    expect(pruefdatum({ pfad: 'x' }, { geprueft: null })).toBeNull();
  });
});

describe('Seiten-Datum: Form und Ort', () => {
  it('ein Eintrag hat die Form «Monat Jahr», wie das gemeinsame Datum', () => {
    const muster = new RegExp(`^(${MONATE}) \\d{4}$`);
    expect(GEPRUEFT).toMatch(muster);
    for (const s of SEITEN.filter((x) => 'geprueft' in x)) {
      expect(s.geprueft, s.pfad).toMatch(muster);
    }
  });

  it('jede deutsche Erklärseite zeigt ihr Datum oben und im Vorbehalt unten', () => {
    for (const seite of SEITEN) {
      const html = lies(seite.pfad, DEUTSCH);
      const zeile = `${RAHMEN.de.geprueftLabel}: ${pruefdatum(seite, DEUTSCH)}.`;
      const oben = html.match(/<p class="hinweis">([\s\S]*?)<\/p>/);
      const unten = html.match(/<p class="vorbehalt">([\s\S]*?)<\/p>/);
      expect(oben?.[1], `${seite.pfad}: oben`).toContain(zeile);
      expect(unten?.[1], `${seite.pfad}: unten`).toContain(zeile);
    }
  });

  it('eine Seite mit eigenem Datum zeigt das gemeinsame nirgends', () => {
    // Zwei Daten auf einer Seite wären zwei Behauptungen über dieselbe Prüfung.
    for (const seite of SEITEN.filter((x) => x.geprueft && x.geprueft !== GEPRUEFT)) {
      const html = lies(seite.pfad, DEUTSCH);
      expect(html, seite.pfad).not.toContain(`${RAHMEN.de.geprueftLabel}: ${GEPRUEFT}.`);
    }
  });

  it('nicht freigegebene Sprachen zeigen auf keiner Seite ein Datum', () => {
    for (const sprache of SPRACHEN.filter((s) => !s.freigegeben)) {
      for (const seite of inhaltFuer(sprache.code).seiten) {
        expect(lies(seite.pfad, sprache), `${sprache.code}/${seite.pfad}`)
          .not.toContain(`${RAHMEN[sprache.code].geprueftLabel}:`);
      }
    }
  });
});
