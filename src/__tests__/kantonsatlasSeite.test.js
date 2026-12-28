import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { KANTONSATLAS, stufen, BRILLEN, MINDESTLOHN } from '../../scripts/seiten/kantonsatlas.mjs';
import { HINTERGRUND } from '../../scripts/seiten/hintergrund.mjs';
import { KANTONE, EBENEN, KITA_NICHT_VERGLICHEN } from '../../scripts/seiten-vergleich.mjs';
import de from '../i18n/de.js';

// ─────────────────────────────────────────────────────────────
// /kantonsatlas/ · Der Kantonsatlas als Maloja-Erklärseite (Stebler Studios, 06.11.2026)
//
// Die allgemeinen Riegel (kein Skript, nur Deutsch, Quellen, Prüfdatum) hält
// hintergrundSeiten.test.js für alle Hintergrundseiten. Hier die Karten:
//   • jede Karte färbt alle 26 Kantone, die Stufe kommt aus den Daten;
//   • eine Farbe, keine Rangliste, keine Wertungsfarben;
//   • keine Versprechen zu Datenspenden, die es in Maloja nicht gibt.
// ─────────────────────────────────────────────────────────────

const lies = (pfad) => fs.readFileSync(path.resolve(process.cwd(), 'public', pfad, 'index.html'), 'utf8');
const html = lies('kantonsatlas');
const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/g, ' ').replace(/\s+/g, ' ');
// Karten mit vier Stufen. Dazu kommt die Mindestlohn-Karte mit zwei Arten (eigener Test unten, 14.11.2026).
const KARTEN = ['praemie', 'lastNachIpv', 'steuer', 'miete', 'leer', 'kinderzulage', 'ausbildungszulage', 'kita', 'alimente', 'alq', 'stipendien', 'sozialhilfe', 'el', 'betreibungen', 'ivQuote', 'okpKosten',
  // Behörden seit 10.12.2026 (Konzept Aufenthalt G4).
  'auslaender', 'niederlassung', 'einbuergerung', 'ausweisF'];
const karte = (key) => html.match(new RegExp(`<figure class="abb atlas" id="karte-${key.toLowerCase()}"[^>]*>[\\s\\S]*?</figure>`))[0];

describe('/kantonsatlas/', () => {
  it('steht in der Liste der Hintergrundseiten', () => {
    expect(HINTERGRUND).toContain(KANTONSATLAS);
  });

  // Betreibungen (08.12.2026, docs/entscheide/atlas-betreibungen-2026-12.md): Zahlen aus der BFS-Tabelle
  // T 06.02.03.16 und STATPOP 2025. Die Legende darf die Rate nicht als Anteil der Menschen ausgeben.
  it('Betreibungen: Kantone ergeben die Schweiz, die Legende rahmt die Zahl ehrlich', () => {
    const B = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), 'scripts/daten/kantonsatlas/betreibungen.json'), 'utf8'));
    for (const feld of ['zb', 'pv', 'vs', 'bev']) {
      expect(KANTONE.reduce((s, k) => s + B[k][feld], 0), feld).toBe(B.CH[feld]);
    }
    expect(B.CH.zb).toBe(3031541); // BFS-Medienmitteilung 21.05.2026
    expect(EBENEN.betreibungen.fmt(EBENEN.betreibungen.ch)).toBe('332');
    const f = karte('betreibungen');
    expect(f).toContain('f-zwetschge');
    for (const satz of ['nicht, wie viele Menschen betrieben wurden', 'auch Firmen sind enthalten', 'zuverlässiger bezahlen', 'nur eingeschränkt vergleichen', 'Eigene Rechnung']) {
      expect(f, satz).toContain(satz);
    }
    // Keine Rangliste, kein Urteil über die Kantone.
    expect(f).not.toMatch(/ärmer|Rang|schlechter|besser/);
    const abschnitt = html.match(/<h2 id="betreibungen"[\s\S]*?(?=<h2 )/)[0];
    expect(abschnitt).toContain('nicht untersucht');
    expect(abschnitt).toContain('SchKG Art. 74');
  });

  // Sonderformen ohne Stufen aus EBENEN: Mindestlohn (14.11.2026), Geburts-/Adoptionszulage, Taxpunktwert und
  // Mammografie (07.12.2026).
  it('zeigt vierundzwanzig Karten, jede mit allen 26 Kantonen', () => {
    expect((html.match(/<figure class="abb atlas"/g) || []).length).toBe(KARTEN.length + 4);
    for (const key of KARTEN) {
      const uses = [...karte(key).matchAll(/<use href="#ka-([A-Z]{2})" class="k(\d)"\/>/g)];
      expect(uses.map((u) => u[1]).sort(), key).toEqual([...KANTONE].sort());
    }
  });

  it('die Stufe jedes Kantons kommt aus seinem Wert', () => {
    for (const key of KARTEN) {
      const { stufe } = stufen(key);
      const f = karte(key);
      for (const k of KANTONE) expect(f, `${key} ${k}`).toContain(`<use href="#ka-${k}" class="k${stufe[k]}"/>`);
      const vs = KANTONE.map((k) => EBENEN[key].wert(k));
      const tief = KANTONE.find((k) => EBENEN[key].wert(k) === Math.min(...vs));
      const hoch = KANTONE.find((k) => EBENEN[key].wert(k) === Math.max(...vs));
      expect(stufe[tief], `${key}: tiefster Kanton in Stufe 1`).toBe(1);
      expect(stufe[hoch], `${key}: höchster Kanton in der obersten Stufe`).toBeGreaterThan(1);
      // Gleicher Wert, gleiche Stufe.
      for (const a of KANTONE) for (const b of KANTONE) {
        if (EBENEN[key].wert(a) === EBENEN[key].wert(b)) expect(stufe[a]).toBe(stufe[b]);
        if (EBENEN[key].wert(a) < EBENEN[key].wert(b)) expect(stufe[a]).toBeLessThanOrEqual(stufe[b]);
      }
    }
  });

  // Durchgang 07.11.2026: auf den Karten stand kein Kantonsname. Jeder Kanton trägt
  // Name und Wert als <title> (Maus-Hinweis ohne Skript), direkt um seine Fläche.
  it('jeder Kanton nennt beim Darüberfahren Namen und Wert', () => {
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    for (const key of KARTEN) {
      const f = karte(key);
      for (const k of KANTONE) {
        const name = de.cantons[k];
        expect(name, k).toBeTruthy();
        expect(f, `${key} ${k}`).toContain(`<g><title>${esc(`${name}: ${EBENEN[key].fmt(EBENEN[key].wert(k))}`)}</title><use href="#ka-${k}" `);
      }
    }
  });

  it('die Legende nennt die Spanne jeder Stufe aus den Daten', () => {
    for (const key of KARTEN) {
      const { spannen } = stufen(key);
      const f = karte(key);
      for (const s of spannen) {
        const t = s.min === s.max ? EBENEN[key].fmt(s.min) : `${EBENEN[key].fmt(s.min)} bis ${EBENEN[key].fmt(s.max)}`;
        expect(f, key).toMatch(new RegExp(`<li><i class="k${s.s}" aria-hidden="true"></i><span class="sr-only">Stufe \\d von \\d[^<]*</span>${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}</li>`));
      }
    }
  });

  it('die Kantonsformen stehen einmal, jeder Verweis findet sein Ziel', () => {
    expect((html.match(/<defs>/g) || []).length).toBe(1);
    const ids = new Set([...html.matchAll(/<path id="(ka-[^"]+)"/g)].map((m) => m[1]));
    for (const [, ziel] of html.matchAll(/<use href="#([^"]+)"/g)) expect(ids, ziel).toContain(ziel);
  });

  it('ordnet die Kantone nicht: keine Platzziffer, kein Rang, keine Wertungsfarben', () => {
    expect(text).not.toMatch(/\b(Rang \d|\d+\. Rang|Rang(liste)?:|Platz \d|\d+\. Platz|bester Kanton|schlechtester|Spitzenreiter|Schlusslicht)/i);
    expect(html).not.toMatch(/class="[^"]*(gut|schlecht|rot|gruen)[^"]*"/);
  });

  it('verspricht keine Datenspenden — die gibt es in Maloja nicht', () => {
    expect(text).not.toMatch(/spende|Spenden|Datenspende|Nichtbezug/i);
  });

  describe('Mindestlohn, Alimente, Feiertage (14.11.2026, «Eigene Form je Ebene»)', () => {
    it('Mindestlohn: zwei Arten, die Kantone mit Mindestlohn aus der App, Beträge in der Tabelle', () => {
      const f = karte('mindestlohn');
      expect(Object.keys(MINDESTLOHN).sort()).toEqual(['BS', 'GE', 'JU', 'NE', 'TI']);
      for (const k of KANTONE) {
        expect(f, k).toContain(`<use href="#ka-${k}" class="k${MINDESTLOHN[k] ? 4 : 1}"/>`);
        if (MINDESTLOHN[k]) expect(f, k).toContain(`<tr><th scope="row">${de.cantons[k]}</th><td class="n">${MINDESTLOHN[k].chfStunde.toFixed(2)}</td>`);
      }
      expect(f).toContain('mit kantonalem Mindestlohn (5)');
      expect(f).toContain('ohne (21)');
      expect(f).toContain('je nach Branche 20.00 bis 20.50 Fr.');
    });

    it('Alimente: VD ist als «nicht gesichert» markiert, jeder Kanton hat seine Quelle', () => {
      const f = karte('alimente');
      expect(f).toMatch(/Waadt<\/th>[\s\S]*?nicht gesichert/);
      expect(f).toContain('Nicht gesichert ist der Betrag für den Kanton Freiburg und den Kanton Waadt.');
      // Rechtsprüfung 16.11.2026: Neuenburg rechnet je Unterhaltsbeitrag, die Tabelle nennt das.
      expect(f).toContain('Neuenburg rechnet je Unterhaltsbeitrag, nicht je Kind.');
      expect(f).toMatch(/Neuenburg<\/th>[\s\S]*?pro Unterhaltsbeitrag und Monat/);
      // Abgeleitete Beträge: die Quelle belegt die Regel, nicht die Zahl; LexFind ist nicht amtlich.
      const q = (k) => KANTONSATLAS.quellen.find((x) => x.key === `alimente${k}`);
      expect(q('LU').belegt).toContain('daraus abgeleitet');
      expect(q('ZH').belegt).toContain('höchster Vorschuss 1008 Fr.');
      expect(q('VD').amtlich).toBe(false);
      for (const k of KANTONE) expect(KANTONSATLAS.quellen.some((q) => q.key === `alimente${k}`), k).toBe(true);
    });

    it('Feiertage: keine Karte, Satz und Tabelle aus den Daten', () => {
      expect(html).not.toContain('id="karte-feiertage"');
      expect(text).toContain('Im Geltungsbereich des Arbeitsgesetzes ist der 1. August dem Sonntag gleichgestellt; dazu dürfen die Kantone höchstens acht weitere Feiertage den Sonntagen gleichstellen.');
      expect(text).toMatch(/Gezählt mit dem 1\. August haben 23 Kantone neun solche Feiertage; Appenzell Ausserrhoden, Graubünden und Neuenburg haben acht\./);
      expect(html).toContain('<caption>Dem Sonntag gleichgestellte Feiertage je Kanton');
    });
  });

  it('ist von «Kantone im Vergleich» aus verlinkt', () => {
    expect(lies('kantone-im-vergleich')).toContain('<a href="/kantonsatlas/">Kantonsatlas</a>');
  });

  describe('Befunde (E3)', () => {
    const abschnitt = html.match(/<h2 id="befunde"[\s\S]*?(?=<h2 |<aside|<section class="cta|$)/)[0];
    const befunde = [...abschnitt.matchAll(/<article class="befund"[\s\S]*?<\/article>/g)].map((m) => m[0]);

    it('jeder Befund nennt Art, Belegt und die zuständige Stelle — und ist belegt', () => {
      expect(befunde.length).toBe(2);
      for (const b of befunde) {
        expect(b).toMatch(/<dt>Art<\/dt><dd>(grosse Spanne|Stand der Umsetzung|Umsetzung unklar)<\/dd>/);
        expect(b).toContain('<dt>Belegt</dt><dd>ja</dd>');
        expect(b).toContain('<dt>Wer die Regel festlegt</dt>');
        expect(b).toMatch(/<sup class="beleg[^"]*"><a href="#quelle-/);
      }
    });

    it('der Kita-Befund rechnet seine Zahlen aus den Daten und listet keine Kantone nach Rang', () => {
      // Rechtsprüfung 07.11.2026: eine selbst gewählte Schwelle mit sortierter Liste wirkte wie eine Rangliste.
      const b = befunde[0];
      const verglichen = KANTONE.filter((k) => !KITA_NICHT_VERGLICHEN.includes(k));
      const w = (k) => EBENEN.kita.wert(k);
      const bund = 25800;
      const unter = verglichen.filter((k) => w(k) < bund).length;
      const ab = verglichen.filter((k) => w(k) >= bund).length;
      expect(b).toContain(`${unter} Kantone liegen unter dem Betrag des Bundes, ${ab} auf oder darüber`);
      const vs = KANTONE.map(w);
      const tief = KANTONE.find((k) => w(k) === Math.min(...vs));
      const hoch = KANTONE.find((k) => w(k) === Math.max(...vs));
      expect(b).toContain(`von ${EBENEN.kita.fmt(w(tief))} Franken im Kanton ${de.cantons[tief]} bis ${EBENEN.kita.fmt(w(hoch))} Franken im Kanton ${de.cantons[hoch]}`);
      const genannt = KANTONE.filter((k) => b.includes(de.cantons[k]));
      expect(genannt.sort()).toEqual([tief, hoch, ...KITA_NICHT_VERGLICHEN].sort());
    });

    it('fordert nichts und nennt keine ungeprüften Befunde', () => {
      const t = abschnitt.replace(/<[^>]+>/g, ' ');
      expect(t).not.toMatch(/Petition|unterschreiben|Unterschrift|fordern|Forderung:|Instrument/i);
      // B1 (Alimente VD) erst nach der Antwort des BRAPA, K1 hielt der Nachrechnung nicht stand.
      expect(t).not.toMatch(/Alimente|BRAPA|Prämienlast/);
    });
  });

  describe('Brillen (Entscheid 24.10.2026, «Brillen zurück» 07.11.2026)', () => {
    it('zeigt die vier Brillen Person, Firma, Kanton und Stiftung', () => {
      expect(BRILLEN.map((b) => b.id)).toEqual(['person', 'firma', 'kanton', 'stiftung']);
      for (const b of BRILLEN) expect(html).toContain(`<h3 id="brille-${b.id}">${b.name}: ${b.frage}</h3>`);
    });

    it('jede Brille führt nur zu Karten, die es auf der Seite gibt', () => {
      const ids = new Set([...html.matchAll(/<figure class="abb atlas" id="(karte-[a-z]+)"[^>]*>/g)].map((m) => m[1]));
      for (const b of BRILLEN) {
        const block = html.match(new RegExp(`<section class="brille"[^>]*aria-labelledby="brille-${b.id}">[\\s\\S]*?</section>`))[0];
        const ziele = [...block.matchAll(/href="#(karte-[a-z]+)"/g)].map((m) => m[1]);
        expect(ziele.length, b.id).toBe(b.karten.length);
        for (const z of ziele) expect(ids, `${b.id} → ${z}`).toContain(z);
      }
    });

    it('über die Brillen ist jede Karte erreichbar', () => {
      const erreicht = new Set(BRILLEN.flatMap((b) => b.karten));
      for (const key of KARTEN) expect(erreicht, key).toContain(key);
    });
  });
});
