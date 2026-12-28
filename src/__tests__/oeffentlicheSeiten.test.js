import { describe, it, expect, vi } from 'vitest';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { SEITEN, SONDERSEITEN, QUELLEN, BASIS, GEPRUEFT, pruefdatum } from '../../scripts/seiten-inhalt.mjs';
import { SPRACHEN } from '../../scripts/seiten-sprachen.mjs';
import { HINTERGRUND } from '../../scripts/seiten/hintergrund.mjs';
import { KANTONSSEITEN } from '../../scripts/seiten/praemienverbilligung-kantone.mjs';

// ─────────────────────────────────────────────────────────────
// Öffentliche Erklärseiten · Entscheid Stebler Studios 20.09.2026
// docs/audits/seo-audit-2026-09-20.md — Massnahme A, E, G
//
// Die Seiten liegen VOR dem Beta-Gate und sind der erste indexierbare Inhalt,
// den Maloja Plana überhaupt hat. Sie sind erzeugt (scripts/build-seiten.mjs)
// und committet. Dieser Wächter hält zusammen, was leicht auseinanderläuft:
//
//   • Quelle und erzeugte Datei (sonst geht live etwas anderes als im Diff steht)
//   • KEINE ZAHLEN — die wichtigste Regel. Beträge, Grenzen und Fristen sind
//     kantonal verschieden und ändern jährlich. Eine Zahl auf einer statischen
//     Seite ist in zwölf Monaten falsch, und niemand merkt es. Die Zahlen leben
//     in der App, wo sie versioniert, belegt und getestet sind.
//   • FAQPage-JSON-LD nur mit sichtbaren Antworten — Google verlangt genau das,
//     und die Wahrheits-Disziplin ohnehin.
//   • Nur geprüfte amtliche Links.
// ─────────────────────────────────────────────────────────────

const WURZEL = process.cwd();
const lies = (pfad) => fs.readFileSync(path.resolve(WURZEL, 'public', pfad, 'index.html'), 'utf8');

// Sichtbarer Text: Skripte (JSON-LD!) und Stil raus, dann Tags.
const sichtbar = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const jsonLd = (html) => {
  const m = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  return m ? JSON.parse(m[1]) : null;
};

describe('Öffentliche Erklärseiten', () => {
  it('Quelle und erzeugte Dateien stimmen überein', () => {
    // Ruft den Generator im Prüfmodus. Schlägt fehl, wenn jemand eine erzeugte
    // Datei von Hand bearbeitet oder den Inhalt geändert, aber nicht neu gebaut hat.
    execFileSync('node', ['scripts/build-seiten.mjs', '--pruefen'], { cwd: WURZEL });
  });

  it('es gibt mindestens die vier Seiten aus dem Entscheid', () => {
    const pfade = SEITEN.map((s) => s.pfad);
    for (const p of ['was-steht-mir-zu', 'praemienverbilligung', 'sozialhilfe', 'steuern']) {
      expect(pfade).toContain(p);
    }
  });

  describe.each(SEITEN.map((s) => [s.pfad, s]))('/%s/', (pfad, seite) => {
    const html = lies(pfad);
    const text = sichtbar(html);

    it('trägt Titel und Beschreibung in brauchbarer Länge', () => {
      const titel = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
      expect(titel).toContain(seite.titel);
      expect(titel.length).toBeLessThanOrEqual(65); // Schwelle aus scripts/check-seo.sh
      expect(seite.beschreibung.length).toBeGreaterThanOrEqual(70);
      expect(seite.beschreibung.length).toBeLessThanOrEqual(160);
    });

    it('zeigt auf sich selbst als kanonische Adresse', () => {
      expect(html).toContain(`<link rel="canonical" href="${BASIS}/${pfad}/">`);
      expect(html).toContain(`<meta property="og:url" content="${BASIS}/${pfad}/">`);
    });

    it('hat genau eine h1 und ist auf Deutsch ausgezeichnet', () => {
      expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
      expect(html).toContain('<html lang="de">');
    });

    it('darf indexiert werden', () => {
      expect(html).toContain('content="index, follow"');
    });

    it('nennt KEINE Beträge, Prozentsätze oder Einkommensgrenzen', () => {
      // Die Kernregel. Solche Angaben sind kantonal verschieden und ändern
      // jährlich — auf einer statischen Seite veralten sie unbemerkt.
      //
      // EINE benannte Ausnahme: das sichtbare Prüfdatum («Inhaltlich geprüft:
      // September 2026»). Es kam auf Empfehlung der Rechtsprüfung dazu, weil die
      // Seiten Recht erklären, das jährlich ändert. Die Ausnahme ist der exakte
      // String, nicht ein aufgeweichtes Muster — sonst wäre die Regel offen für
      // jede Jahreszahl. Seit 08.12.2026 kann eine Seite ein eigenes Datum
      // tragen (`geprueft` am Eintrag); dann gilt genau dieses als Ausnahme.
      const ausnahme = `Inhaltlich geprüft: ${pruefdatum(seite, { geprueft: GEPRUEFT })}.`;
      expect(text, 'Prüfdatum fehlt — dann darf auch die Ausnahme nicht gelten')
        .toContain(ausnahme);
      let zuPruefen = text.split(ausnahme).join(' ');
      // Zweite benannte Ausnahme (Entscheid Stebler Studios 07.12.2026, /familie/): Mindestbeträge, die das
      // Bundesrecht für alle festlegt, mit sichtbarem Stand. Auch hier exakte Strings aus `betraege`, kein
      // aufgeweichtes Muster: jede andere Zahl auf der Seite bleibt verboten.
      if (seite.betraege) {
        zuPruefen = zuPruefen.split(`Stand der Beträge: ${seite.betraege.stand}.`).join(' ');
        for (const t of seite.betraege.texte) zuPruefen = zuPruefen.split(t).join(' ');
      }
      // Zweite benannte Ausnahme (06.12.2026): Seiten mit festen Sätzen aus dem Gesetz zeigen
      // sichtbar, welche Fassung gelesen wurde. Auch hier der exakte String; die Sätze selbst
      // stehen als «Prozent» im Text, nie als «%», und Franken bleiben verboten.
      if (seite.saetze) zuPruefen = zuPruefen.split(`Stand der Sätze: ${seite.saetze.stand}.`).join(' ');
      // Weitere benannte Ausnahme (Stebler Studios 07.12. und 10.12.2026, /stipendien/): feste Beträge aus einem
      // Konkordat, je als exakter String aus `zahlen.erlaubt`, dazu die Stand-Zeile mit dem Wartungstermin. Jeder
      // andere Betrag auf der Seite bleibt verboten.
      if (seite.zahlen) {
        zuPruefen = zuPruefen.split(`Stand der Zahlen: ${seite.zahlen.stand}.`).join(' ');
        for (const betrag of seite.zahlen.erlaubt) zuPruefen = zuPruefen.split(betrag).join(' ');
      }
      const verboten = [
        /\bCHF\b/i,
        /\bFr\.\s*\d/,
        /\bFranken\b/i,
        /\d+\s*%/,
        /\d[\d'’.]*\s*(Franken|CHF)/i,
        /\b\d{4,}\b/,          // 1000er-Beträge und Jahreszahlen
        /\b\d{1,3}['’]\d{3}\b/, // Schweizer Tausendertrennung: 50'000
      ];
      for (const muster of verboten) {
        expect(zuPruefen, `Muster ${muster} im sichtbaren Text von /${pfad}/`).not.toMatch(muster);
      }
    });

    it('nennt Beträge nur mit sichtbarem Stand und vor dem Prüfdatum (Entscheid 07.12.2026)', () => {
      // «Mit Betrag und Prüftermin»: Wird dieser Test rot, ist das Prüfdatum vorbei. Dann den Erlass auf
      // Fedlex lesen (Liste im Kommentar über der Seite in seiten-inhalt.mjs), Text und `betraege.stand`
      // nachführen, `betraege.pruefenBis` neu setzen.
      if (!seite.betraege) return;
      expect(seite.betraege.pruefenBis).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(seite.betraege.texte.length).toBeGreaterThan(0);
      // Die echte Uhr, nicht die feste Test-Uhr (festeUhr.setup.js): mit ihr schlüge der Riegel nie an.
      vi.useRealTimers();
      const heute = new Date().toISOString().slice(0, 10);
      expect(heute <= seite.betraege.pruefenBis,
        `${pfad}: Prüfdatum ${seite.betraege.pruefenBis} überschritten — Beträge auf Fedlex neu lesen`).toBe(true);
      expect(text).toContain(`Stand der Beträge: ${seite.betraege.stand}.`);
      for (const t of seite.betraege.texte) expect(text, `${t} fehlt auf der Seite`).toContain(t);
    });

    it('nennt Prozent-Sätze nur mit sichtbarem Stand und Prüfdatum (Entscheid 06.12.2026)', () => {
      // «Prozente, auch bei Arbeitslosigkeit»: feste Sätze aus dem Gesetz dürfen stehen, aber wie
      // bei /krankenkasse/ mit einem Datum, nach dem dieser Test rot wird. Wird es rot: die Fassungen
      // auf Fedlex lesen (Liste im Kommentar über der Seite in seiten-inhalt.mjs), Text nachführen,
      // dann `saetze.stand` und `saetze.pruefenBis` setzen.
      if (!seite.saetze) return;
      expect(seite.bundesrecht, 'feste Sätze nur auf Seiten zu reinem Bundesrecht').toBe(true);
      expect(seite.saetze.pruefenBis).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // Die echte Uhr, nicht die feste Test-Uhr (festeUhr.setup.js steht auf dem 22.10.2026):
      // mit ihr würde dieser Riegel nie anschlagen. Das afterEach dort setzt die feste Uhr zurück.
      vi.useRealTimers();
      const heute = new Date().toISOString().slice(0, 10);
      expect(heute <= seite.saetze.pruefenBis,
        `${pfad}: Prüfdatum ${seite.saetze.pruefenBis} überschritten — Sätze am Fedlex-Volltext neu lesen`).toBe(true);
      expect(text).toContain(`Stand der Sätze: ${seite.saetze.stand}.`);
      expect(text).toMatch(/\d+ Prozent/);
      expect(text).not.toMatch(/nennen wir hier bewusst nicht|Einordnung ohne Zahlen|nennt bewusst keine Beträge, Sätze/);
    });

    it('nennt Frankenbeträge nur aus `zahlen`, mit sichtbarem Stand und Wartungstermin (Entscheid 10.12.2026)', () => {
      // «Zahlen und Franken, aber mit Wartungsterminen» (/stipendien/). Wird dieser Test rot: im amtlichen Text
      // des Konkordats und bei der EDK nachsehen, ob die Beträge angepasst wurden, dann STIPENDIEN_KONKORDAT in
      // src/data/stipendienData.js nachführen (stand, pruefenBis). Dasselbe Datum führt das Datenstand-Register.
      if (!seite.zahlen) return;
      expect(seite.bundesrecht, 'Konkordatszahlen sind kein Bundesrecht').toBeFalsy();
      expect(seite.zahlen.pruefenBis).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      vi.useRealTimers();
      const heute = new Date().toISOString().slice(0, 10);
      expect(heute <= seite.zahlen.pruefenBis,
        `${pfad}: Wartungstermin ${seite.zahlen.pruefenBis} überschritten — Beträge im Konkordat neu prüfen`).toBe(true);
      expect(text).toContain(`Stand der Zahlen: ${seite.zahlen.stand}.`);
      expect(seite.zahlen.stand).toContain('nächste Prüfung');
      expect(seite.zahlen.erlaubt.length).toBeGreaterThan(0);
      for (const betrag of seite.zahlen.erlaubt) {
        expect(betrag).toMatch(/^\d{1,3}(?:'\d{3})* Franken$/);
        expect(text, `${betrag} fehlt auf /${pfad}/`).toContain(betrag);
      }
      // Ein Betrag ist eine Mindestregel, nie eine Zusage: das muss auf der Seite stehen.
      expect(text).toContain('tiefsten erlaubten Höchstbetrag');
      expect(text).toContain('keine Beträge, die jemand automatisch erhält');
    });

    it('verlinkt Impressum und Datenschutz — echter Link, nicht nur ein Satz', () => {
      // Blocker der Rechtsprüfung vom 20.09.2026: vorher stand dort nur «steht in
      // der App». Das war wahr, aber nicht adressierbar — BetaGate läuft vor dem
      // Hash-Router, /#/legal zeigt die Code-Wand. Art. 19 DSG verlangt, dass bei
      // der Beschaffung angemessen informiert wird; ein Satz ohne Link reicht nicht.
      expect(html).toContain('href="/rechtliches/"');
    });

    it('trägt den Orientierungs-Vorbehalt', () => {
      expect(text).toContain('keine Rechts- oder Finanzberatung');
      expect(text).toContain('zuständigen Stelle');
      // Und zwar auch WEIT OBEN: der ausführliche Vorbehalt steht nach dem FAQ und
      // der Werbekarte. Die Rechtsprüfung wollte eine kurze Zeile direkt unter dem
      // Vorspann — sonst liest ihn kaum jemand.
      // Gezählt ab der Hauptüberschrift (21.12.2026): Der Kopf nach Studio-Standard (#939) bringt
      // «Zum Inhalt springen» und die Sprachwahl vor den Inhalt; Navigation zählt nicht zur Lesestrecke.
      const h1 = text.indexOf(seite.titel, text.indexOf(seite.titel) + 1);
      const oben = text.slice(Math.max(0, h1), Math.max(0, h1) + 700);
      expect(oben).toContain('keine Rechts- oder Finanzberatung');
    });

    it('sagt, dass die App in einer geschlossenen Beta ist', () => {
      expect(text).toContain('geschlossenen Beta');
    });

    it('verlinkt nur geprüfte amtliche Quellen nach aussen', () => {
      const erlaubt = new Set([
        ...Object.values(QUELLEN).map((s) => s.url),
        'https://www.gnu.org/licenses/agpl-3.0.html',
        'https://github.com/steblerstudios/maloja-plana',
      ]);
      // Die eigene Domain ist kein externer Link — canonical und og:url zeigen
      // absolut auf die Seite selbst.
      const extern = [...html.matchAll(/href="(https?:\/\/[^"]+)"/g)]
        .map((m) => m[1])
        .filter((u) => !u.startsWith(BASIS));
      for (const url of extern) {
        expect(erlaubt, `nicht geprüfter externer Link: ${url}`).toContain(url);
      }
      expect(extern.length).toBeGreaterThan(0);
    });

    it('verlinkt intern nur auf Seiten, die es gibt', () => {
      const intern = [...html.matchAll(/href="\/([a-z0-9-]+)\/"/g)].map((m) => m[1]);
      const pfade = [...SEITEN, ...SONDERSEITEN, ...HINTERGRUND].map((s) => s.pfad);
      for (const ziel of intern) expect(pfade).toContain(ziel);
      // Jede Seite führt zurück in die App und weiter zu den anderen.
      expect(html).toContain('href="/"');
      expect(intern.length).toBeGreaterThan(0);
    });

    it('das FAQ-Schema enthält nur Antworten, die auch sichtbar dastehen', () => {
      // Google verlangt für FAQPage, dass Frage und Antwort auf der Seite
      // sichtbar sind. Ohne diese Prüfung wäre das Schema eine Behauptung.
      const ld = jsonLd(html);
      const faq = ld['@graph'].find((k) => k['@type'] === 'FAQPage');
      expect(faq.mainEntity.length).toBe(seite.faq.length);
      expect(faq.mainEntity.length).toBeGreaterThanOrEqual(3);
      for (const frage of faq.mainEntity) {
        expect(text).toContain(frage.name);
        expect(text).toContain(frage.acceptedAnswer.text);
      }
    });

    it('hat gültiges JSON-LD mit Brotkrume und Seiten-Knoten', () => {
      const ld = jsonLd(html);
      const typen = ld['@graph'].map((k) => k['@type']);
      expect(typen).toContain('WebPage');
      expect(typen).toContain('BreadcrumbList');
      expect(typen).toContain('FAQPage');
    });

    it('kommt ohne JavaScript aus', () => {
      // Der ganze Zweck dieser Seiten. Ein <script> hier wäre nur dann in
      // Ordnung, wenn es application/ld+json ist.
      const skripte = [...html.matchAll(/<script([^>]*)>/g)].map((m) => m[1]);
      for (const attr of skripte) expect(attr).toContain('application/ld+json');
    });

    it('setzt Farben für hell und dunkel', () => {
      expect(html).toMatch(/@media \(prefers-color-scheme: dark\)/);
    });

    it('legt dasselbe Home-Bildschirm-Icon ab wie die App', () => {
      // Markenpaket #289: die App zeigt auf das eigene 180-px-Icon. Die Seiten
      // zeigten danach noch auf icon-192.png — gleiche Marke, zwei Quellen.
      const icon = (h) => (h.match(/rel="apple-touch-icon" href="([^"]+)"/) || [])[1];
      const app = icon(fs.readFileSync(path.resolve(WURZEL, 'index.html'), 'utf8'));
      expect(app).toBeTruthy();
      expect(icon(html)).toBe(app);
      expect(fs.existsSync(path.resolve(WURZEL, 'public', app.replace(/^\//, '')))).toBe(true);
    });
  });

  // ─── Prämienverbilligung: Art. 65 Abs. 3 KVG gilt für alle Kantone ───────
  // Fachprüfung 01.11.2026: Hier stand «Mehrere Kantone …». Das Gesetz verpflichtet
  // aber jeden Kanton. Geprüft wird die Sache: Artikel genannt, belegt, und die
  // Einschränkung auf einen Teil der Kantone ist in keiner Sprache zurück.
  describe('/praemienverbilligung/', () => {
    const FASSUNGEN = [
      ['praemienverbilligung', /Das KVG verlangt[^<]*Art\. 65 Abs\. 3 KVG/, 'Mehrere Kantone'],
      ['fr/praemienverbilligung', /La LAMal exige[^<]*art\. 65, al\. 3, LAMal/, 'Plusieurs cantons'],
      ['it/praemienverbilligung', /La LAMal prescrive[^<]*art\. 65 cpv\. 3 LAMal/, 'Diversi Cantoni'],
      ['en/praemienverbilligung', /KVG requires[^<]*Art\. 65 para\. 3 KVG/, 'Several cantons'],
      ['rm/praemienverbilligung', /La LAMal pretenda[^<]*art\. 65 al\. 3 LAMal/, 'Plirs chantuns'],
    ];

    it.each(FASSUNGEN)('%s nennt die Pflicht aller Kantone', (pfad, artikel, alt) => {
      const html = lies(pfad);
      expect(html).toMatch(artikel);
      expect(html).toContain('fedlex.admin.ch/eli/cc/1995/1328_1328_1328');
      expect(html).not.toContain(alt);
    });
  });

  // ─── Die Rechtliches-Seite ───────────────────────────────────────────────
  // Sie ist keine Erklärseite: kein FAQ, keine Werbekarte, kein Quellen-Block.
  // Sie ist die Antwort auf den Blocker der Rechtsprüfung — eine öffentlich
  // erreichbare, adressierbare Stelle mit Impressum und Datenschutz.
  describe('/rechtliches/', () => {
    const html = lies('rechtliches');
    const text = sichtbar(html);

    it('nennt die Anbieterin, eine Kontaktadresse und das anwendbare Recht', () => {
      expect(text).toContain('Stebler Studios');
      expect(text).toContain('Basel');
      expect(html).toContain('mailto:info@malojaplana.ch');
      expect(text).toContain('Gerichtsstand ist Basel-Stadt');
      // 23.09.2026: Hier stand `toContain('Art. 3 Abs. 1 lit. s UWG')` — das
      // pinnte EINE Schreibweise der Fundstelle («lit.»), nicht die Zusage.
      // Die Systematische Sammlung schreibt «Bst.», und genau darauf zeigt die Seite
      // jetzt. Geprüft wird deshalb die Sache: der Artikel ist genannt UND
      // belegt. Die Ausformulierung hütet `impressumAdresse.test.js`.
      expect(text).toMatch(/Art\. 3 Abs\. 1 (lit|Bst)\. s/);
      expect(html).toContain('fedlex.admin.ch/eli/cc/1988/223_223_223');
    });

    it('nennt die SR nicht «amtliche Sammlung» — das ist die AS', () => {
      const texte = Object.values(QUELLEN).flatMap((q) => [q.text, ...Object.values(q.texte || {})]);
      expect(texte.length).toBeGreaterThan(0);
      for (const t of texte) {
        expect(t).not.toMatch(/amtliche Sammlung|recueil officiel|raccolta ufficiale|collecziun uffiziala/);
      }
    });

    it('sagt, welche Daten beim blossen Aufruf anfallen', () => {
      // Art. 19 DSG: bei der Beschaffung angemessen informieren. Beim Abruf fallen
      // Server-Logs beim Hoster an — das muss dastehen, sonst ist die Seite zwar
      // vorhanden, aber inhaltlich leer an genau der Stelle, für die es sie gibt.
      expect(text).toContain('Infomaniak');
      expect(text).toContain('IP-Adresse');
      expect(text).toContain('Server-Logs');
    });

    it('trägt den Haftungsausschluss im Volltext', () => {
      expect(text).toContain('ersetzt keine Rechts-, Steuer-, Versicherungs- oder Finanzberatung');
    });

    it('ist keine Erklärseite — kein FAQ-Schema, keine Werbekarte', () => {
      const typen = jsonLd(html)['@graph'].map((k) => k['@type']);
      expect(typen).not.toContain('FAQPage'); // leeres Schema wäre eine Behauptung
      expect(typen).toContain('WebPage');
      expect(html).not.toContain('class="karte"');
    });

    it('kommt ohne JavaScript aus und hat genau eine h1', () => {
      const skripte = [...html.matchAll(/<script([^>]*)>/g)].map((m) => m[1]);
      for (const attr of skripte) expect(attr).toContain('application/ld+json');
      expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
    });

    it('führt zurück zu den Erklärseiten', () => {
      for (const s of SEITEN) expect(html).toContain(`href="/${s.pfad}/"`);
    });
  });

  describe('sitemap.xml', () => {
    const xml = fs.readFileSync(path.resolve(WURZEL, 'public', 'sitemap.xml'), 'utf8');
    // Ohne den erklaerenden Kommentar: der nennt '?lang=' selbst, um zu sagen,
    // warum es raus ist. Die Pruefung gilt den Eintraegen, nicht der Erklaerung.
    const eintraege = xml.replace(/<!--[\s\S]*?-->/g, '');

    it('führt die Startseite und jede Erklärseite', () => {
      expect(xml).toContain(`<loc>${BASIS}/</loc>`);
      for (const s of [...SEITEN, ...SONDERSEITEN]) expect(xml).toContain(`<loc>${BASIS}/${s.pfad}/</loc>`);
    });

    it('führt keine nicht-kanonischen URLs mehr', () => {
      expect(eintraege).not.toContain('?lang=');
    });

    it('enthält genau so viele Einträge wie es Seiten gibt, plus die Startseite', () => {
      // Seit 21.09.2026 mal die FREIGEGEBENEN Sprachen. Die Zahl stand hier
      // fest auf «Seiten + 1»; sie wäre gebrochen, sobald eine zweite Sprache
      // freigegeben wird — und zwar aus dem falschen Grund. Dass nur
      // freigegebene Sprachen drinstehen dürfen, prüft
      // src/__tests__/erklaerseitenSprachen.test.js.
      // Seit 04.11.2026 kommen die Hintergrundseiten dazu — nur Deutsch, also
      // einmal (src/__tests__/hintergrundSeiten.test.js).
      // Seit 09.11.2026 die Kantonsseiten — ebenfalls nur Deutsch, also einmal
      // (src/__tests__/kantonsseiten.test.js).
      const freie = SPRACHEN.filter((s) => s.freigegeben).length;
      expect((xml.match(/<loc>/g) || []).length)
        .toBe((SEITEN.length + SONDERSEITEN.length) * freie + HINTERGRUND.length + KANTONSSEITEN.length + 1);
    });
  });

  it('der Wächter würde eine Zahl auf einer Seite bemerken', () => {
    // Gegenprobe: die Zahlen-Regel muss für einen Text mit Betrag anschlagen,
    // sonst misst sie nur sich selbst.
    const mitBetrag = sichtbar('<p>Der Grundbedarf beträgt CHF 1’031 pro Monat.</p>');
    expect(mitBetrag).toMatch(/\bCHF\b/i);
    expect(mitBetrag).toMatch(/\b\d{1,3}['’]\d{3}\b/);
  });
});
