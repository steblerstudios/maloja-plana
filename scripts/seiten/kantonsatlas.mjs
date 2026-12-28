// ─── Hintergrundseite: Kantonsatlas ──────────────────────────────────────────
//
// Der Maloja-Kantonsatlas als Erklärseite vor dem Gate (Weg A). Entscheid von
// Stebler Studios am 06.11.2026: Der Atlas ist kein eigenes Produkt, er gehört
// mit den Erklärseiten zu Maloja. Das private Artefakt bleibt nur Vorschau.
// Vorlage und Entscheide E1–E6: stebler-studios/ENTSCHEID-VORLAGE-kantonsatlas-
// befunde-petitionen-2026-11.md (ausserhalb dieses Repos).
//
// Arbeitsteilung mit /kantone-im-vergleich/: Dort stehen die Zahlen im Text,
// in Tabellen und als Zusammenhänge. Hier stehen sie als Karten. Ebenen,
// Formate und Tabellen kommen aus scripts/seiten-vergleich.mjs, damit beide
// Seiten nie Verschiedenes sagen.
//
// Anders als die Atlas-Vorschau:
//   • kein Skript (Riegel in hintergrundSeiten.test.js): Jede Karte ist beim
//     Bauen gezeichnet, die Werte stehen in einer Tabelle darunter;
//   • Abschnitte nach Thema (wie die Kapitel), dazu die vier Brillen aus dem
//     Entscheid vom 24.10.2026 als Wegweiser (Stebler Studios 07.11.2026:
//     «Brillen zurück»);
//   • keine Ebenen und Texte zu Datenspenden: Die gibt es in Maloja nicht,
//     also verspricht die Seite sie auch nicht;
//   • Befunde (E3) als eigener Abschnitt, nur belegte (siehe BEFUNDE_ABSCHNITT).
//
// Regeln aus dem Atlas-Entscheid vom 24.10.2026: keine Rangliste, keine
// Wertungsfarben. Jede Karte hat eine einzige Farbe in vier Stufen; dunkler (im dunklen Modus: heller)
// heisst «höhere Zahl», nicht «besser» oder «schlechter».
// Welche Farbe: die Frucht des Lebensbereichs (Brand Book, farb-und-daten-system.md Regel 3), seit
// 09.11.2026. Ausnahme Steuern und Familie: Aprikose liegt auf Gold («finanziell enger»), Kirsche auf
// Rosé (harte Schwelle); dort gilt Regel 1 vor Regel 3, die Karten nehmen Zwetschge (Behörden).
// ─────────────────────────────────────────────────────────────────────────────

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import de from '../../src/i18n/de.js';
import { EBENEN, KANTONE, BLOECKE_VERGLEICH, KITA_NICHT_VERGLICHEN, ATLAS_DATEN } from '../seiten-vergleich.mjs';
import { getMindestlohn } from '../../src/data/lohnCheck.js';
import { KANTONE_IM_VERGLEICH } from './kantone-im-vergleich.mjs';
import { zahlen as zahlenKrankenkasse } from '../seiten-figuren.mjs';
import { vergleichZahlen } from '../seiten-vergleich.mjs';
import { appBeispiel } from '../seiten-ziele.mjs';
import { KANTONSSEITEN } from './praemienverbilligung-kantone.mjs';
import { TAXPUNKTWERT, TAXPUNKTWERT_UNBELEGT_2026, TAXPUNKTWERT_QUELLEN, TAXPUNKTWERT_DATA_VERSION, MAMMO_KANTONE_OHNE_PROGRAMM, MAMMO_GEO_STAND, MAMMO_GEO_URL } from '../../src/data/kvgLeistungen.js';

const GEO = JSON.parse(readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '..', 'daten', 'kantonsatlas', 'paths.json'), 'utf8'));
for (const k of KANTONE) if (!GEO.cantons[k]) throw new Error(`Kantonsatlas-Karte: ${k} fehlt in paths.json`);

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ─── Farbe je Karte: die Frucht des Lebensbereichs ──────────────────────────
// Vier Stufen je Frucht, gleicher Farbton, nach Leuchtdichte gleichmässig verteilt (Nachbarn hell
// etwa 1,66 · 1,66 · 1,9, dunkel etwa 2,2 · 2,2 · 1,9). Stufe 3 der Heidelbeere ist --heidel.
// Die Stufen der anderen Früchte haben dieselbe Leuchtdichte wie die der Heidelbeere, damit alle
// Karten gleich gelesen werden. Wächter: src/__tests__/atlasStufenAbstand.test.js
export const KARTEN_FRUCHT = {
  praemie: 'heidelbeere', lastNachIpv: 'heidelbeere', // Versicherungen
  miete: 'birne', leer: 'birne',                      // Wohnen
  alq: 'haselnuss', mindestlohn: 'haselnuss',         // Arbeit
  stipendien: 'haselnuss',                            // Arbeit und Ausbildung (10.12.2026)
  alimente: 'zwetschge',                              // Familie, Ausnahme wie Kinderzulage
  geburt: 'zwetschge',                                // Familie (07.12.2026), wie Kinderzulage
  el: 'traube',                                       // Vorsorge
  sozialhilfe: 'zwetschge',                           // Behörden
  betreibungen: 'zwetschge',                          // Behörden: das Betreibungsamt (08.12.2026)
  steuer: 'zwetschge', kinderzulage: 'zwetschge', ausbildungszulage: 'zwetschge', kita: 'zwetschge', // Ausnahme, siehe Kopf
  // Gesundheit (Entscheid Stebler Studios 06.12.2026, gebaut 07.12.2026): Hagebutte, die Farbe des
  // Lebensbereichs Gesundheit (src/data/lebensbereiche.js, light #C67A4A).
  ivQuote: 'hagebutte', okpKosten: 'hagebutte', taxpunkt: 'hagebutte', mammografie: 'hagebutte',
  // Behörden (10.12.2026, Konzept Aufenthalt G4).
  auslaender: 'zwetschge', niederlassung: 'zwetschge', einbuergerung: 'zwetschge', ausweisF: 'zwetschge',
};
export const FRUCHT_STUFEN = {
  heidelbeere: { hell: ['#D3DEE9', '#98AFC4', '#6787A5', '#3D5A76'], dunkel: ['#2E3742', '#576A7D', '#86A6C2', '#D3E0EC'] },
  birne:       { hell: ['#D6E0CA', '#A1B387', '#748C4B', '#4A5E1F'], dunkel: ['#2F391E', '#5C6E3B', '#90AC5D', '#D6E3C3'] },
  haselnuss:   { hell: ['#E6DBCE', '#BEA98F', '#9C7F57', '#6D522D'], dunkel: ['#3F3426', '#78654A', '#BB9D73', '#E9DCCB'] },
  traube:      { hell: ['#E0DBE8', '#B3A7C2', '#8D7CA2', '#605174'], dunkel: ['#393440', '#6E647B', '#AB9BC0', '#E2DCEB'] },
  zwetschge:   { hell: ['#D9DDE2', '#A5ADB8', '#7A8593', '#4F5966'], dunkel: ['#32373D', '#616874', '#98A4B5', '#DADFE6'] },
  // Farbton der Hagebutte (#C67A4A), Leuchtdichte je Stufe wie die Heidelbeere (gerechnet 07.12.2026).
  hagebutte:   { hell: ['#ECDACE', '#CAA58D', '#AD7756', '#794D30'], dunkel: ['#433329', '#80614E', '#CB9777', '#F0DBCD'] },
};
const stufenVars = (s) => s.map((c, i) => `--k${i + 1}:${c}`).join('; ');
const FRUCHT_CSS_HELL = Object.entries(FRUCHT_STUFEN).map(([f, s]) => `    .atlas .f-${f}{ ${stufenVars(s.hell)} }`).join('\n');
const FRUCHT_CSS_DUNKEL = Object.entries(FRUCHT_STUFEN).map(([f, s]) => `      .atlas .f-${f}{ ${stufenVars(s.dunkel)} }`).join('\n');

// ─── Stufen: vier gleich grosse Gruppen von Kantonen ────────────────────────
// Nach dem Wert sortiert, in Viertel geteilt. Gleiche Werte bleiben in
// derselben Stufe, darum sind die Stufen nicht immer gleich gross und eine
// kann auch leer bleiben. Keine Platzziffer, nur die Spanne.
export function stufen(key) {
  const reihe = KANTONE.map((k) => ({ k, v: EBENEN[key].wert(k) })).sort((a, b) => a.v - b.v);
  const stufe = {};
  reihe.forEach(({ k, v }, i) => {
    const erster = reihe.findIndex((r) => r.v === v);
    stufe[k] = Math.floor((erster * 4) / reihe.length) + 1;
  });
  const spannen = [1, 2, 3, 4].map((s) => {
    const vs = reihe.filter(({ k }) => stufe[k] === s).map((r) => r.v);
    return vs.length ? { s, min: Math.min(...vs), max: Math.max(...vs), n: vs.length } : null;
  }).filter(Boolean);
  return { stufe, spannen };
}

// ─── Eine Karte ──────────────────────────────────────────────────────────────
// Die Kantonsformen stehen einmal in der ersten Karte (<defs>), alle weiteren
// Karten verweisen mit <use> darauf. So bleibt die Seite leicht.
function karte(ctx, key, { legende, nachher = '' }) {
  ctx.abb += 1;
  const E = EBENEN[key];
  const frucht = KARTEN_FRUCHT[key];
  if (!FRUCHT_STUFEN[frucht]) throw new Error(`Kantonsatlas: Karte ${key} hat keine Frucht (KARTEN_FRUCHT)`);
  const { stufe, spannen } = stufen(key);
  const id = `karte-${key.toLowerCase()}`;
  const erste = !ctx.kartenDefs;
  ctx.kartenDefs = true;
  const defs = erste
    ? `<defs>${KANTONE.map((k) => `<path id="ka-${k}" d="${GEO.cantons[k].d}"/>`).join('')}${GEO.lakes.map((d, i) => `<path id="ka-see-${i}" d="${d}"/>`).join('')}</defs>`
    : '';
  // Je Kanton Name und Wert als <title>: erscheint beim Darüberfahren mit der Maus, ohne Skript
  // (Durchgang 07.11.2026: auf den Karten stand kein Kantonsname). Vorlesen bleibt bei der Tabelle,
  // weil role="img" die Kinder für Screenreader zusammenfasst.
  const flaechen = KANTONE.map((k) => `<g><title>${esc(`${de.cantons[k]}: ${E.fmt(E.wert(k))}`)}</title><use href="#ka-${k}" class="k${stufe[k]}"/></g>`).join('');
  const seen = GEO.lakes.map((_, i) => `<use href="#ka-see-${i}" class="see"/>`).join('');
  const spanne = (s) => s.min === s.max ? E.fmt(s.min) : `${E.fmt(s.min)} bis ${E.fmt(s.max)}`;
  const titel = `Karte: ${E.titel}`;
  const tiefK = KANTONE.find((k) => E.wert(k) === spannen[0].min);
  const hochK = KANTONE.find((k) => E.wert(k) === spannen[spannen.length - 1].max);
  const beschreibung = `Die 26 Kantone, eingefärbt in ${spannen.length} Stufen nach ${E.titel} (${E.einheit}), von den tieferen zu den höheren Zahlen. Am tiefsten im Kanton ${de.cantons[tiefK]} mit ${E.fmt(spannen[0].min)}, am höchsten im Kanton ${de.cantons[hochK]} mit ${E.fmt(spannen[spannen.length - 1].max)}. Die Werte jedes Kantons stehen in der Tabelle bei der Karte.`;
  const svg = `<svg viewBox="0 0 ${GEO.w} ${GEO.h}" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false">` +
    `<title id="${id}-t">${esc(titel)}</title><desc id="${id}-d">${esc(beschreibung)}</desc>${defs}${flaechen}${seen}</svg>`;
  // Einheit über der Legende, damit die Spannen nicht ohne Mass dastehen.
  const schweiz = E.ch != null ? `Ganze Schweiz: ${E.fmt(E.ch)}` : '';
  // Brillen als Filter (A, Brückenstück 09.11.2026): Welche Brillen diese Karte zeigen, steht an der figure.
  // Ist eine andere Brille gewählt, klappt die Karte auf eine Zeile zu; «Karte zeigen» springt zu ihr und
  // hebt damit den Filter auf (ohne Skript, nur :target).
  const brillen = BRILLEN.filter((b) => b.karten.includes(key));
  const zu = `
          <p class="atlas-zu">${esc(E.titel)}: zugeklappt, gehört nicht zur gewählten Brille. <a href="#${id}">Karte zeigen<span class="sr-only">: ${esc(E.titel)}</span></a></p>`;
  // Weg in die App (C): zum Werkzeug, das mit den eigenen Angaben rechnet. Nur wo es eines gibt.
  // ?beispiel: ohne Zugangscode öffnet sich das Beispiel direkt (BetaGate), mit Zugang die eigene App.
  // Wortlaut nach der Copy-Prüfung 09.11.2026: das Werkzeug beim Namen, keine «eigene Lage» versprechen.
  const W = KARTE_WERKZEUG[key];
  const weiter = W ? `
          <p class="atlas-weiter"><a href="${appBeispiel(W.view)}">Mit Ihren Angaben rechnen: ${esc(W.name)}</a> <span>Ohne Zugangscode öffnet sich das Beispiel.</span></p>` : '';
  return `
        <figure class="abb atlas" id="${id}" data-brillen="${brillen.map((b) => b.id).join(' ')}">${zu}
          <div class="abb-karte f-${frucht}">
            <p class="abb-kopf" aria-hidden="true"><span>Abb. ${ctx.abb}</span><span>${esc(E.titel)}</span></p>
            <div class="abb-bild">${svg}</div>
            <p class="atlas-einheit">${esc(E.einheit)}</p>
            <ul class="atlas-legende" role="list">${spannen.map((s, i) => `<li><i class="k${s.s}" aria-hidden="true"></i><span class="sr-only">Stufe ${i + 1} von ${spannen.length}${i === 0 ? ', tiefste Zahlen' : i === spannen.length - 1 ? ', höchste Zahlen' : ''}: </span>${spanne(s)}</li>`).join('')}</ul>
            ${schweiz ? `<p class="abb-fuss"><span class="abb-wert">${schweiz}</span></p>` : ''}
          </div>
          <figcaption><strong>Abb. ${ctx.abb}.</strong> ${legende}</figcaption>${weiter}${nachher}
        </figure>`;
}

// ─── Mindestlohn: zwei Arten statt vier Stufen ──────────────────────────────
// Entscheid Stebler Studios 14.11.2026 («Eigene Form je Ebene»): Nur fünf Kantone kennen einen
// kantonalen Mindestlohn, vier Stufen über 26 Kantone gäbe es nicht. Die Karte zeigt darum nur
// «Mindestlohn» oder «keiner», die Beträge stehen in der Tabelle. Werte aus der App (src/data/lohnCheck.js,
// am Volltext der Kantonsquellen geprüft), Stand 2026: Die Seite rechnet nicht mit dem Baudatum.
const MINDESTLOHN_STICHTAG = new Date('2026-07-01T12:00:00');
export const MINDESTLOHN = Object.fromEntries(KANTONE.map((k) => [k, getMindestlohn(k, MINDESTLOHN_STICHTAG)]).filter(([, v]) => v));
const MINDESTLOHN_ANGABE = {
  GE: { quelle: 'mlGe', hinweis: 'jährlich an die Teuerung angepasst' },
  NE: { quelle: 'mlNe', hinweis: 'jährlich an die Teuerung angepasst' },
  BS: { quelle: 'mlBs', hinweis: 'jährlich an Teuerung und Löhne angepasst' },
  JU: { quelle: 'mlJu', hinweis: 'Anpassung entscheidet die Regierung' },
  TI: { quelle: 'mlTi', hinweis: 'je nach Branche 20.00 bis 20.50 Fr.' },
};
for (const k of Object.keys(MINDESTLOHN)) if (!MINDESTLOHN_ANGABE[k]) throw new Error(`Kantonsatlas: Mindestlohn ${k} ohne Angabe`);
const rp2 = (n) => Number(n).toFixed(2);
const mlText = (k) => (MINDESTLOHN[k] ? `${rp2(MINDESTLOHN[k].chfStunde)} Fr. pro Stunde` : 'kein kantonaler Mindestlohn');
// Stufe 4 für «mit»: k1 gegen k3 trug hell nur 2,75:1 (a11y-Prüfung 16.11.2026), k1 gegen k4 trägt über 3:1.
export const MINDESTLOHN_STUFE = (k) => (MINDESTLOHN[k] ? 4 : 1);

function karteMindestlohn(ctx) {
  ctx.abb += 1;
  const key = 'mindestlohn';
  const id = 'karte-mindestlohn';
  const mit = KANTONE.filter((k) => MINDESTLOHN[k]);
  const flaechen = KANTONE.map((k) => `<g><title>${esc(`${de.cantons[k]}: ${mlText(k)}`)}</title><use href="#ka-${k}" class="k${MINDESTLOHN_STUFE(k)}"/></g>`).join('');
  const seen = GEO.lakes.map((_, i) => `<use href="#ka-see-${i}" class="see"/>`).join('');
  const beschreibung = `Die 26 Kantone in zwei Gruppen: ${mit.length} Kantone mit kantonalem Mindestlohn (${mit.map((k) => de.cantons[k]).join(', ')}), die übrigen ohne. Die Beträge stehen in der Tabelle bei der Karte.`;
  const svg = `<svg viewBox="0 0 ${GEO.w} ${GEO.h}" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false">` +
    `<title id="${id}-t">Karte: Kantonaler Mindestlohn</title><desc id="${id}-d">${esc(beschreibung)}</desc>${flaechen}${seen}</svg>`;
  const brillen = BRILLEN.filter((b) => b.karten.includes(key));
  const zeilen = KANTONE.filter((k) => MINDESTLOHN[k]).map((k) =>
    `              <tr><th scope="row">${de.cantons[k]}</th><td class="n">${rp2(MINDESTLOHN[k].chfStunde)}</td><td>${MINDESTLOHN_ANGABE[k].hinweis} [[q:${MINDESTLOHN_ANGABE[k].quelle}]]</td></tr>`).join('\n');
  return `
        <figure class="abb atlas" id="${id}" data-brillen="${brillen.map((b) => b.id).join(' ')}">
          <p class="atlas-zu">Kantonaler Mindestlohn: zugeklappt, gehört nicht zur gewählten Brille. <a href="#${id}">Karte zeigen<span class="sr-only">: Kantonaler Mindestlohn</span></a></p>
          <div class="abb-karte f-${KARTEN_FRUCHT[key]}">
            <p class="abb-kopf" aria-hidden="true"><span>Abb. ${ctx.abb}</span><span>Kantonaler Mindestlohn</span></p>
            <div class="abb-bild">${svg}</div>
            <p class="atlas-einheit">Kanton mit oder ohne eigenen Mindestlohn</p>
            <ul class="atlas-legende" role="list"><li><i class="k4" aria-hidden="true"></i>mit kantonalem Mindestlohn (${mit.length})</li><li><i class="k1" aria-hidden="true"></i>ohne (${KANTONE.length - mit.length})</li></ul>
          </div>
          <figcaption><strong>Abb. ${ctx.abb}.</strong> ${LEGENDE.mindestlohn}</figcaption>${KARTE_WERKZEUG.mindestlohn ? `
          <p class="atlas-weiter"><a href="${appBeispiel(KARTE_WERKZEUG.mindestlohn.view)}">Mit Ihren Angaben rechnen: ${esc(KARTE_WERKZEUG.mindestlohn.name)}</a> <span>Ohne Zugangscode öffnet sich das Beispiel.</span></p>` : ''}
          <details class="atlas-werte">
            <summary>Mindestlohn je Kanton als Tabelle</summary>
            <div class="tabelle zahlen" tabindex="0" role="region" aria-label="Kantonaler Mindestlohn 2026"><table>
              <caption>Kantonaler Mindestlohn 2026, in Franken pro Stunde, brutto, alphabetisch</caption>
              <tr><th scope="col">Kanton</th><th scope="col" class="n">Fr. pro Stunde</th><th scope="col">Hinweis</th></tr>
${zeilen}
            </table></div>
          </details>
        </figure>`;
}

// ─── Geburts- und Adoptionszulage: zwei Arten statt vier Stufen ─────────────
// Entscheid Stebler Studios 07.12.2026 («Ja, mit bauen», Konzept docs/entscheide/erklaerseite-familie-2026-12.md).
// Nur neun Kantone zahlen eine Geburtszulage (FamZG Art. 3 Abs. 2 erlaubt sie), darum dieselbe Form wie der
// Mindestlohn: Die Karte zeigt «mit» oder «ohne», die Beträge stehen in der Tabelle.
// Quelle: BSV, «Arten und Ansätze der Familienzulagen 2026», Tabelle 1, Stand 12.12.2025, gelesen 07.12.2026.
// Die Geburtszulage steht schon in familienzulagen.json (`geburt`); hier nur, was dort fehlt: die
// Adoptionszulage (null: der Kanton zahlt keine, SZ) und der zweite Ansatz: VD und VS je Kind bei Mehrlingen
// (Fussnoten 10, 11), GE ab dem dritten Kind (Fussnote 13, allgemein für alle Ansätze). Fachprüfung 07.12.2026:
// GE stand zuerst als «Mehrlinge», das sagt die Fussnote nicht.
export const GEBURT_ADOPTION = {
  LU: { adoption: 1075 }, UR: { adoption: 1200 }, SZ: { adoption: null }, FR: { adoption: 1500 },
  VD: { adoption: 1617, mehrlinge: 3234 }, VS: { adoption: 2142, mehrlinge: 3213 }, NE: { adoption: 1200 },
  GE: { adoption: 2073, abDrittemKind: 3073 }, JU: { adoption: 1500 },
};
const geburtszulage = (k) => ATLAS_DATEN.famz[k].geburt || 0;
for (const k of KANTONE) if (!!geburtszulage(k) !== !!GEBURT_ADOPTION[k]) throw new Error(`Kantonsatlas: Geburtszulage ${k} passt nicht zu familienzulagen.json`);
// Der Satz im Abschnitt Familie nennt «Neun Kantone» ausgeschrieben; ändert sich die Zahl, hier anhalten.
if (KANTONE.filter((k) => geburtszulage(k)).length !== 9) throw new Error('Kantonsatlas: Satz «Neun Kantone zahlen … Geburt» nachführen');
export const GEBURT_STUFE = (k) => (geburtszulage(k) ? 4 : 1);
const tausender = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "'");
const geburtText = (k) => (geburtszulage(k)
  ? `Geburtszulage ${tausender(geburtszulage(k))} Fr.${GEBURT_ADOPTION[k].adoption ? `, Adoptionszulage ${tausender(GEBURT_ADOPTION[k].adoption)} Fr.` : ', keine Adoptionszulage'}`
  : 'keine Geburts- und keine Adoptionszulage');

function karteGeburt(ctx) {
  ctx.abb += 1;
  const key = 'geburt';
  const id = 'karte-geburt';
  const titel = 'Geburts- und Adoptionszulage';
  const mit = KANTONE.filter((k) => geburtszulage(k));
  const flaechen = KANTONE.map((k) => `<g><title>${esc(`${de.cantons[k]}: ${geburtText(k)}`)}</title><use href="#ka-${k}" class="k${GEBURT_STUFE(k)}"/></g>`).join('');
  const seen = GEO.lakes.map((_, i) => `<use href="#ka-see-${i}" class="see"/>`).join('');
  const beschreibung = `Die 26 Kantone in zwei Gruppen: ${mit.length} Kantone zahlen eine Geburtszulage (${mit.map((k) => de.cantons[k]).join(', ')}), die übrigen nicht. Die Beträge stehen in der Tabelle bei der Karte.`;
  const svg = `<svg viewBox="0 0 ${GEO.w} ${GEO.h}" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false">` +
    `<title id="${id}-t">Karte: ${titel}</title><desc id="${id}-d">${esc(beschreibung)}</desc>${flaechen}${seen}</svg>`;
  const brillen = BRILLEN.filter((b) => b.karten.includes(key));
  const zeilen = mit.map((k) => {
    const g = GEBURT_ADOPTION[k];
    const hinweis = [
      g.mehrlinge ? `bei Mehrlingen ${tausender(g.mehrlinge)} Fr. je Kind` : '',
      g.abDrittemKind ? `ab dem dritten Kind ${tausender(g.abDrittemKind)} Fr.` : '',
      g.adoption === null ? 'keine Adoptionszulage' : '',
    ].filter(Boolean).join(' · ');
    return `              <tr><th scope="row">${de.cantons[k]}</th><td class="n">${tausender(geburtszulage(k))}</td><td class="n">${g.adoption ? tausender(g.adoption) : KEIN_WERT}</td><td>${hinweis}</td></tr>`;
  }).join('\n');
  return `
        <figure class="abb atlas" id="${id}" data-brillen="${brillen.map((b) => b.id).join(' ')}">
          <p class="atlas-zu">${titel}: zugeklappt, gehört nicht zur gewählten Brille. <a href="#${id}">Karte zeigen<span class="sr-only">: ${titel}</span></a></p>
          <div class="abb-karte f-${KARTEN_FRUCHT[key]}">
            <p class="abb-kopf" aria-hidden="true"><span>Abb. ${ctx.abb}</span><span>${titel}</span></p>
            <div class="abb-bild">${svg}</div>
            <p class="atlas-einheit">Kanton mit oder ohne Geburtszulage</p>
            <ul class="atlas-legende" role="list"><li><i class="k4" aria-hidden="true"></i>mit Geburtszulage (${mit.length})</li><li><i class="k1" aria-hidden="true"></i>ohne (${KANTONE.length - mit.length})</li></ul>
          </div>
          <figcaption><strong>Abb. ${ctx.abb}.</strong> ${LEGENDE.geburt}</figcaption>
          <details class="atlas-werte">
            <summary>Geburts- und Adoptionszulage je Kanton als Tabelle</summary>
            <div class="tabelle zahlen" tabindex="0" role="region" aria-label="${titel} 2026"><table>
              <caption>${titel} 2026, einmalig je Kind, in Franken, Kantone mit Geburtszulage, alphabetisch</caption>
              <tr><th scope="col">Kanton</th><th scope="col" class="n">Geburt</th><th scope="col" class="n">Adoption</th><th scope="col">Hinweis</th></tr>
${zeilen}
            </table></div>
          </details>
        </figure>`;
}

// ─── Gesundheit: Taxpunktwert mit Lücken, Mammografie in zwei Arten ─────────
// Gebaut 07.12.2026 (Entscheid Stebler Studios 06.12.2026: «alle vier Karten»). Beide Werte führt die App
// (src/data/kvgLeistungen.js), dort am Volltext der Quellen geprüft; die Seite liest sie, nichts ist abgetippt.
//
// Taxpunktwert: Für TAXPUNKTWERT_UNBELEGT_2026 fand Maloja keinen amtlichen Beleg für 2026; die App führt dort
// den Wert 2025 als «provisorisch». Die Karte färbt diese Kantone darum nicht ein, sondern schraffiert sie, und
// die Stufen werden nur aus den belegten Kantonen gerechnet. Ein Kanton ohne Beleg wird so nie in eine Stufe
// gezogen, deren Wert er nicht belegt hat.
const TPW_BELEGT = KANTONE.filter((k) => !TAXPUNKTWERT_UNBELEGT_2026.includes(k));
for (const k of KANTONE) if (TAXPUNKTWERT[k] == null) throw new Error(`Kantonsatlas: Taxpunktwert ${k} fehlt`);
for (const k of TPW_BELEGT) if (!TAXPUNKTWERT_QUELLEN[k]) throw new Error(`Kantonsatlas: Taxpunktwert ${k} ohne Quelle`);
export function stufenTaxpunkt() {
  const reihe = TPW_BELEGT.map((k) => ({ k, v: TAXPUNKTWERT[k] })).sort((a, b) => a.v - b.v);
  const stufe = {};
  reihe.forEach(({ k, v }) => { const erster = reihe.findIndex((r) => r.v === v); stufe[k] = Math.floor((erster * 4) / reihe.length) + 1; });
  for (const k of TAXPUNKTWERT_UNBELEGT_2026) stufe[k] = 0;
  const spannen = [1, 2, 3, 4].map((s) => {
    const vs = reihe.filter(({ k }) => stufe[k] === s).map((r) => r.v);
    return vs.length ? { s, min: Math.min(...vs), max: Math.max(...vs), n: vs.length } : null;
  }).filter(Boolean);
  return { stufe, spannen };
}
const tpw = (n) => Number(n).toFixed(2);
// Fachprüfung 07.12.2026: BL und JU sind auch als Wert 2025 nicht gesichert (Kommentar in kvgLeistungen.js:
// Zweitquellen nennen andere Zahlen, offene Anfrage K30).
const TPW_UNSICHER = ['BL', 'JU'];
// Herausgeber, wo der Link nicht auf die Stelle selbst führt (Fachprüfung 07.12.2026).
const TPW_HERAUSGEBER = {
  LU: 'Bundesverwaltungsgericht, Urteil C-437/2026, gibt den Beschluss des Regierungsrats Luzern wieder',
  UR: 'Bundesverwaltungsgericht, Urteil C-409/2026, gibt den Beschluss des Regierungsrats Uri wieder',
  OW: 'Ärztegesellschaften der Zentralschweiz (Tarifpartner, keine Behörde)',
  NW: 'Ärztegesellschaften der Zentralschweiz (Tarifpartner, keine Behörde)',
  SZ: 'Ärztegesellschaften der Zentralschweiz (Tarifpartner, keine Behörde)',
};
// SO: 0.84 gilt laut Beleg für santéservices und CSS, nur HSK hat 0.85 (Kommentar in kvgLeistungen.js).
const TPW_GRUPPE = { SO: 'santéservices und CSS, für HSK 0.85' };
const tpwText = (k) => (TAXPUNKTWERT_UNBELEGT_2026.includes(k) ? `${tpw(TAXPUNKTWERT[k])} Fr., Stand 2025, für 2026 nicht belegt` : `${tpw(TAXPUNKTWERT[k])} Fr.`);
const tpwGruppe = (k) => { const g = TPW_GRUPPE[k] || (TAXPUNKTWERT_QUELLEN[k] && TAXPUNKTWERT_QUELLEN[k].gruppe); return g ? `gilt für ${g}` : ''; };
// Schraffur für «kein Beleg», damit die Form nicht nur über die Farbe spricht (1.4.1). Steht im SVG der Taxpunkt-Karte
// selbst, nicht in den gemeinsamen <defs>: Die erste Karte ist bei gewählter Brille ausgeblendet, und ein Muster in
// einem ausgeblendeten SVG wird nicht aufgelöst (a11y-Prüfung 07.12.2026).
const SCHRAFFUR = '<pattern id="ka-schraffur" patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)"><rect width="7" height="7" class="k0-grund"/><line x1="0" y1="0" x2="0" y2="7" class="k0-linie"/></pattern>';

function karteTaxpunkt(ctx) {
  ctx.abb += 1;
  const key = 'taxpunkt';
  const id = 'karte-taxpunkt';
  const titel = KARTEN_NAME_ATLAS.taxpunkt;
  const { stufe, spannen } = stufenTaxpunkt();
  const ohne = TAXPUNKTWERT_UNBELEGT_2026;
  const flaechen = KANTONE.map((k) => `<g><title>${esc(`${de.cantons[k]}: ${tpwText(k)}`)}</title><use href="#ka-${k}" class="k${stufe[k]}"/></g>`).join('');
  const seen = GEO.lakes.map((_, i) => `<use href="#ka-see-${i}" class="see"/>`).join('');
  const spanne = (x) => (x.min === x.max ? `${tpw(x.min)} Fr.` : `${tpw(x.min)} bis ${tpw(x.max)} Fr.`);
  const tiefK = TPW_BELEGT.find((k) => TAXPUNKTWERT[k] === spannen[0].min);
  const hochK = TPW_BELEGT.find((k) => TAXPUNKTWERT[k] === spannen[spannen.length - 1].max);
  const beschreibung = `${TPW_BELEGT.length} Kantone mit belegtem Wert 2026, eingefärbt in ${spannen.length} Stufen nach dem Taxpunktwert, von den tieferen zu den höheren Zahlen; am tiefsten im Kanton ${de.cantons[tiefK]} mit ${tpw(spannen[0].min)} Franken, am höchsten im Kanton ${de.cantons[hochK]} mit ${tpw(spannen[spannen.length - 1].max)} Franken. Schraffiert und ohne Stufe: ${ohne.length} Kantone ohne amtlichen Beleg für 2026 (${ohne.map((k) => de.cantons[k]).join(', ')}). Die Werte jedes Kantons stehen in der Tabelle bei der Karte.`;
  const svg = `<svg viewBox="0 0 ${GEO.w} ${GEO.h}" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false">` +
    `<title id="${id}-t">Karte: ${esc(titel)}</title><desc id="${id}-d">${esc(beschreibung)}</desc>${SCHRAFFUR}${flaechen}${seen}</svg>`;
  const brillen = BRILLEN.filter((b) => b.karten.includes(key));
  // Sozio-Prüfung 07.12.2026: Werte 2025 (alter Tarif TARMED) nicht in dieselbe Reihe wie die Werte 2026 sortieren,
  // sonst entstünde eine stille Rangliste aus nicht vergleichbaren Zahlen. Die Kantone ohne Beleg stehen darum unten.
  const nachWert = (ks) => [...ks].sort((a, b) => TAXPUNKTWERT[a] - TAXPUNKTWERT[b] || de.cantons[a].localeCompare(de.cantons[b], 'de'));
  const zeile = (k, hinweis) => `              <tr><th scope="row">${de.cantons[k]}</th><td class="n">${tpw(TAXPUNKTWERT[k])}</td><td>${hinweis}</td></tr>`;
  const zeilen = [
    '              <tbody>',
    ...nachWert(TPW_BELEGT).map((k) => zeile(k, [tpwGruppe(k), `[[q:tpw${k}]]`].filter(Boolean).join(' '))),
    '              </tbody><tbody>',
    `              <tr><th scope="rowgroup" colspan="3">Ohne amtlichen Beleg für 2026: Wert 2025, noch nach dem alten Tarif TARMED, mit den übrigen nicht vergleichbar</th></tr>`,
    ...[...ohne].sort((a, b) => de.cantons[a].localeCompare(de.cantons[b], 'de')).map((k) => zeile(k, TPW_UNSICHER.includes(k) ? 'letzter bekannter Wert, nicht gesichert: andere Quellen nennen andere Zahlen' : 'Stand 2025')),
    '              </tbody>',
  ].join('\n');
  const W = KARTE_WERKZEUG[key];
  return `
        <figure class="abb atlas" id="${id}" data-brillen="${brillen.map((b) => b.id).join(' ')}">
          <p class="atlas-zu">${esc(titel)}: zugeklappt, gehört nicht zur gewählten Brille. <a href="#${id}">Karte zeigen<span class="sr-only">: ${esc(titel)}</span></a></p>
          <div class="abb-karte f-${KARTEN_FRUCHT[key]}">
            <p class="abb-kopf" aria-hidden="true"><span>Abb. ${ctx.abb}</span><span>${esc(titel)}</span></p>
            <div class="abb-bild">${svg}</div>
            <p class="atlas-einheit">Fr. je Taxpunkt, Arztpraxis, 2026</p>
            <ul class="atlas-legende" role="list">${spannen.map((x, i) => `<li><i class="k${x.s}" aria-hidden="true"></i><span class="sr-only">Stufe ${i + 1} von ${spannen.length}${i === 0 ? ', tiefste Zahlen' : i === spannen.length - 1 ? ', höchste Zahlen' : ''}: </span>${spanne(x)}</li>`).join('')}<li><i class="k0" aria-hidden="true"></i>kein Beleg für 2026 (${ohne.length})</li></ul>
          </div>
          <figcaption><strong>Abb. ${ctx.abb}.</strong> ${LEGENDE.taxpunkt}</figcaption>${W ? `
          <p class="atlas-weiter"><a href="${appBeispiel(W.view)}">Mit Ihren Angaben rechnen: ${esc(W.name)}</a> <span>Ohne Zugangscode öffnet sich das Beispiel.</span></p>` : ''}
          <details class="atlas-werte">
            <summary>Taxpunktwert je Kanton als Tabelle</summary>
            <div class="tabelle zahlen" tabindex="0" role="region" aria-label="Taxpunktwert je Kanton"><table>
              <caption>Taxpunktwert für ärztliche Leistungen in der Arztpraxis, in Franken; belegte Kantone nach Wert sortiert, die übrigen darunter; Datenstand ${TAXPUNKTWERT_DATA_VERSION.split('-').reverse().join('.')}</caption>
              <thead><tr><th scope="col">Kanton</th><th scope="col" class="n">Fr. je Taxpunkt</th><th scope="col">Beleg</th></tr></thead>
${zeilen}
            </table></div>
          </details>
        </figure>`;
}

// Mammografie: zwei Arten wie beim Mindestlohn. Quelle ist der Dachverband der kantonalen Programme, keine Behörde.
// 21.12.2026: «per Brief» gestrichen (nur beim Programm donna wörtlich belegt); «ab 50, alle zwei Jahre, obere Grenze je
// Programm» steht so bei Swiss Cancer Screening («Alle Frauen zwischen 50 und 69/74 Jahren», Seite «Teilnahme»).
const MAMMO_MIT = (k) => !MAMMO_KANTONE_OHNE_PROGRAMM.includes(k);
export const MAMMO_STUFE = (k) => (MAMMO_MIT(k) ? 4 : 1);
function karteMammografie(ctx) {
  ctx.abb += 1;
  const key = 'mammografie';
  const id = 'karte-mammografie';
  const titel = KARTEN_NAME_ATLAS.mammografie;
  const mit = KANTONE.filter(MAMMO_MIT);
  const ohne = KANTONE.filter((k) => !MAMMO_MIT(k));
  const flaechen = KANTONE.map((k) => `<g><title>${esc(`${de.cantons[k]}: ${MAMMO_MIT(k) ? 'mit organisiertem Programm' : 'ohne organisiertes Programm'}`)}</title><use href="#ka-${k}" class="k${MAMMO_STUFE(k)}"/></g>`).join('');
  const seen = GEO.lakes.map((_, i) => `<use href="#ka-see-${i}" class="see"/>`).join('');
  const beschreibung = `Die 26 Kantone in zwei Gruppen: ${mit.length} Kantone mit organisiertem Programm zur Früherkennung von Brustkrebs, ${ohne.length} ohne (${ohne.map((k) => de.cantons[k]).join(', ')}).`;
  const svg = `<svg viewBox="0 0 ${GEO.w} ${GEO.h}" role="img" aria-labelledby="${id}-t ${id}-d" focusable="false">` +
    `<title id="${id}-t">Karte: ${esc(titel)}</title><desc id="${id}-d">${esc(beschreibung)}</desc>${flaechen}${seen}</svg>`;
  const brillen = BRILLEN.filter((b) => b.karten.includes(key));
  const zeilen = KANTONE.map((k) => `              <tr><th scope="row">${de.cantons[k]}</th><td>${MAMMO_MIT(k) ? 'ja' : 'nein'}</td></tr>`).join('\n');
  return `
        <figure class="abb atlas" id="${id}" data-brillen="${brillen.map((b) => b.id).join(' ')}">
          <p class="atlas-zu">${esc(titel)}: zugeklappt, gehört nicht zur gewählten Brille. <a href="#${id}">Karte zeigen<span class="sr-only">: ${esc(titel)}</span></a></p>
          <div class="abb-karte f-${KARTEN_FRUCHT[key]}">
            <p class="abb-kopf" aria-hidden="true"><span>Abb. ${ctx.abb}</span><span>${esc(titel)}</span></p>
            <div class="abb-bild">${svg}</div>
            <p class="atlas-einheit">Kanton mit oder ohne organisiertes Programm</p>
            <ul class="atlas-legende" role="list"><li><i class="k4" aria-hidden="true"></i>mit Programm (${mit.length})</li><li><i class="k1" aria-hidden="true"></i>ohne (${ohne.length})</li></ul>
          </div>
          <figcaption><strong>Abb. ${ctx.abb}.</strong> ${LEGENDE.mammografie}</figcaption>
          <details class="atlas-werte">
            <summary>Programm je Kanton als Tabelle</summary>
            <div class="tabelle zahlen" tabindex="0" role="region" aria-label="Organisiertes Mammografie-Programm je Kanton"><table>
              <caption>Organisiertes Programm zur Früherkennung von Brustkrebs, Stand ${MAMMO_GEO_STAND.replace(/^(\d+)\./, (m, mo) => ['', 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][Number(mo)] + ' ')}, alphabetisch</caption>
              <tr><th scope="col">Kanton</th><th scope="col">Programm</th></tr>
${zeilen}
            </table></div>
          </details>
        </figure>`;
}
const KEIN_WERT = '<span aria-hidden="true">–</span><span class="sr-only">keine</span>';

// Alimente: Kantone, deren Höchstbetrag laut Daten an die höchste AHV-Waisenrente gekoppelt ist (Feld `bezug`),
// nicht bloss gleich hoch (Fachprüfung 16.11.2026: vorher über chf === 1008 gezählt).
export const ALIMENTE_GEKOPPELT = KANTONE.filter((k) => /waise|orphelin/i.test(ATLAS_DATEN.alimente[k].bezug) && ATLAS_DATEN.alimente[k].chf === 1008);
const und = (xs) => (xs.length > 1 ? `${xs.slice(0, -1).join(', ')} und ${xs[xs.length - 1]}` : xs[0]);

// ─── Feiertage: Tabelle statt Karte ─────────────────────────────────────────
// 23 Kantone haben neun dem Sonntag gleichgestellte Feiertage, drei haben acht (Atlas, SECO-Stand
// 12.12.2024): Eine Karte zeigte fast nur eine Farbe. Darum ein Satz und eine aufklappbare Tabelle.
const F = ATLAS_DATEN.feiertage;
export function feiertageBlock() {
  const anzahl = [...new Set(KANTONE.map((k) => F[k].n))].sort((a, b) => a - b);
  const mit = (n) => KANTONE.filter((k) => F[k].n === n);
  // Grösste Gruppe zuerst: «23 Kantone haben 9 solche Feiertage, Appenzell Ausserrhoden, Graubünden und Neuenburg 8».
  const gruppen = anzahl.map((n) => ({ n, ks: mit(n) })).sort((a, b) => b.ks.length - a.ks.length);
  // Zahlen im Fliesstext ausgeschrieben (Copy-Prüfung 16.11.2026).
  const WORT = { 6: 'sechs', 7: 'sieben', 8: 'acht', 9: 'neun' };
  const wort = (n) => WORT[n] || String(n);
  const wer = (ks) => (ks.length > 3 ? `${ks.length} Kantone` : und(ks.map((k) => de.cantons[k])));
  const satz = `${wer(gruppen[0].ks)} ${wort(gruppen[0].n)} solche Feiertage${gruppen.slice(1).map((g) => `; ${wer(g.ks)} ${g.ks.length > 1 ? 'haben' : 'hat'} ${wort(g.n)}`).join('')}`;
  const hinweis = (k) => [
    F[k].uneinheitlich ? 'nicht im ganzen Kanton gleich' : '',
    F[k].n26 !== F[k].n ? `2026: ${F[k].n26}, weil einzelne Feiertage nur an bestimmten Wochentagen gelten` : '',
    F[k].sicher === false ? '<strong>nicht gesichert</strong>' : '',
  ].filter(Boolean).join(' · ');
  const zeilen = KANTONE.map((k) => `              <tr><th scope="row">${de.cantons[k]}</th><td class="n">${F[k].n}</td><td>${hinweis(k)}</td></tr>`).join('\n');
  return `
        <p>Im Geltungsbereich des Arbeitsgesetzes ist der 1. August dem Sonntag gleichgestellt; dazu dürfen die Kantone höchstens acht weitere Feiertage den Sonntagen gleichstellen. [[q:arg]] Gezählt mit dem 1. August haben ${satz}. An diesen Tagen gelten für die Arbeit die Regeln für den Sonntag. Welche Tage es sind, unterscheidet sich stärker als ihre Zahl. [[q:secoFeiertage]]</p>
        <details class="atlas-werte">
          <summary>Feiertage je Kanton als Tabelle</summary>
          <div class="tabelle zahlen" tabindex="0" role="region" aria-label="Dem Sonntag gleichgestellte Feiertage je Kanton"><table>
            <caption>Dem Sonntag gleichgestellte Feiertage je Kanton, mit dem 1. August, ohne Sonderregeln einzelner Gebiete, alphabetisch</caption>
            <tr><th scope="col">Kanton</th><th scope="col" class="n">Anzahl</th><th scope="col">Hinweis</th></tr>
${zeilen}
          </table></div>
        </details>`;
}

// ─── Eine Karte als eigenes Bild ─────────────────────────────────────────────
// Für die Vorstellungsseite (Entscheid Stebler Studios 10.11.2026, Skizze A–C → «C: als eigenes Bild»):
// dieselben Formen und Stufen wie im Atlas, aber als Datei, die erst beim Hinscrollen lädt. Eine Datei
// als <img> erbt kein CSS der Seite, darum stehen Farben und Rand hier fest, hell und dunkel.
export const KARTE_MASS = { w: GEO.w, h: GEO.h };
const RAND = { hell: '#6A6E74', dunkel: '#A8A5A0' }; // --leise der Seiten: Rand 3:1 gegen den Grund (1.4.11)
export function karteBild(key) {
  const E = EBENEN[key];
  const f = FRUCHT_STUFEN[KARTEN_FRUCHT[key]];
  if (!E || !f) throw new Error(`Kantonsatlas: keine Karte «${key}» für das Bild`);
  const { stufe } = stufen(key);
  const farben = (s, see, rand) => `use{stroke:${rand};stroke-width:.6}${s.map((c, i) => `.k${i + 1}{fill:${c}}`).join('')}.see{fill:${see};stroke:none}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${GEO.w} ${GEO.h}" width="${GEO.w}" height="${GEO.h}">` +
    `<title>${esc(`Karte: ${E.titel}`)}</title>` +
    `<style>${farben(f.hell, SEE.hell, RAND.hell)}@media (prefers-color-scheme:dark){${farben(f.dunkel, SEE.dunkel, RAND.dunkel)}}</style>` +
    `<defs>${KANTONE.map((k) => `<path id="ka-${k}" d="${GEO.cantons[k].d}"/>`).join('')}${GEO.lakes.map((d, i) => `<path id="ka-see-${i}" d="${d}"/>`).join('')}</defs>` +
    KANTONE.map((k) => `<use href="#ka-${k}" class="k${stufe[k]}"/>`).join('') +
    GEO.lakes.map((_, i) => `<use href="#ka-see-${i}" class="see"/>`).join('') +
    `</svg>\n`;
}

// Karte → Werkzeug der App, das dieselbe Frage mit den eigenen Angaben rechnet (C, Brückenstück 09.11.2026).
// Die Umkehrung von KANTONSKARTE in src/components/ErklaerseiteLink.jsx (Wächter: atlasBruecke.test.js).
// Leerwohnungen, Kinderzulage und Kita-Abzug haben kein eigenes Werkzeug: dort steht kein Weg.
export const KARTE_WERKZEUG = {
  praemie: { view: 'praemien', name: 'Prämie und Franchise' },
  lastNachIpv: { view: 'premium', name: 'Prämienverbilligung' },
  steuer: { view: 'tax', name: 'Steuern' },
  miete: { view: 'mietzins', name: 'Mietbeiträge' },
  alq: { view: 'alv', name: 'Arbeitslosentaggeld' },
  sozialhilfe: { view: 'sozialhilfe', name: 'Sozialhilfe' },
  el: { view: 'ergaenzungsleistungen', name: 'Ergänzungsleistungen' },
  mindestlohn: { view: 'stundenlohn', name: 'Stundenlohn' }, // 14.11.2026
  // Gesundheit (07.12.2026): nur der Taxpunktwert hat ein Werkzeug, das damit rechnet (Arztrechnung).
  taxpunkt: { view: 'kvg', name: 'KVG-Leistungen, Arztrechnung' },
  stipendien: { view: 'stipendien', name: 'Stipendien' }, // 10.12.2026
};
// Namen der Karten ohne eigene Ebene in EBENEN (Sonderformen), für Brillen, Titel und App.
export const KARTEN_NAME_ATLAS = { mindestlohn: 'Kantonaler Mindestlohn', geburt: 'Geburts- und Adoptionszulage', taxpunkt: 'Taxpunktwert in der Arztpraxis', mammografie: 'Mammografie-Programm' };

// Die Werte zu einer Karte: dieselbe Tabelle wie auf /kantone-im-vergleich/,
// zugeklappt, damit die Karten auf dem Handy nahe beieinander stehen.
const werteTabelle = (tab, text) => `
        <details class="atlas-werte">
          <summary>${text}</summary>${BLOECKE_VERGLEICH[`TAB:${tab}`]()}
        </details>`;

// Legenden der Karten, die auch die App zeigt (scripts/app-verstehen.mjs, 09.11.2026): eine Quelle für
// Jahr, Rahmung und Belege, damit Seite und App nie Verschiedenes sagen.
export const LEGENDE = {
  praemie: 'Mittlere Monatsprämie für Erwachsene 2027, mit allen Franchisen und Modellen. [[q:praemienKantone]]',
  lastNachIpv: 'Prämienlast einer unverheirateten Person mit Medianeinkommen nach der durchschnittlichen Verbilligung im Kanton, gerechnet mit der Prämie 2026, dem Einkommen 2022 und der Verbilligung 2025. Ein Rechenwert über alle Versicherten, nicht die Last einer bestimmten Person. [[q:estvStatistik]] [[q:bagOkp]]',
  steuer: 'Steuern an Bund, Kanton und Gemeinde im Kantonshauptort bei 80\'000 Franken Bruttolohn, ledig, ohne Kinder und ohne Konfession, Steuerjahr 2026. [[q:estvSteuerrechner]]',
  miete: 'Durchschnittliche Nettomiete einer 3-Zimmer-Wohnung 2024, über alle vermieteten Wohnungen, auch langjährige Verträge. [[q:bfsMiete]]',
  // Seit 07.12.2026 auch in der App (Ablauf «Wohnung gekündigt», Schritt «Nächste Wohnung»; Entscheid Stebler Studios 06.12.2026).
  leer: 'Leerwohnungsziffer am 1. Juni 2026: Anteil der Wohnungen und Einfamilienhäuser, die leer stehen und zur Miete oder zum Kauf angeboten sind. [[q:bfsLeer]]',
  alq: 'Anteil der Erwerbspersonen, die im September 2026 beim RAV als arbeitslos gemeldet waren. [[q:seco]]',
  sozialhilfe: 'Anteil der Bevölkerung, der 2025 wirtschaftliche Sozialhilfe, also Geld vom Sozialdienst, bezog. [[q:bfsSozialhilfe]]',
  el: 'Anteil der Menschen mit Altersrente, die im Dezember 2025 Ergänzungsleistungen (EL) bezogen. [[q:bsvEl]]',
  // Seit 14.11.2026 auch in der App (Abläufe «Kind», «Trennung», Werkzeug Stundenlohn).
  kinderzulage: 'Kinderzulage 2026 je Kind und Monat, erster Ansatz für Arbeitnehmende. Viele Kantone zahlen ab einem bestimmten Alter oder ab dem dritten Kind mehr; das zeigt die Karte nicht. Kantone mit gleichem Betrag stehen in derselben Stufe, darum sind die Stufen nicht gleich gross. [[q:bsvFamz]]',
  kita: `Höchster Steuerabzug für die Betreuung von Kindern durch Dritte, Steuerjahr 2026, je Kind. Für ${KITA_NICHT_VERGLICHEN.map((k) => de.cantons[k]).join(' und ')} ist nur der Wert 2025 ausgewiesen; dort ist der Abzug auf die Elternbeiträge an die Betreuung begrenzt, die Zahl ist also kein fester Höchstbetrag. [[q:estvKantonsblaetter]] [[q:estvDrittbetreuung]]`,
  alimente: `Höchster Betrag, den der Kanton je Kind und Monat vorschiesst, wenn Kinderalimente nicht bezahlt werden. ${ALIMENTE_GEKOPPELT.length} Kantone koppeln den Betrag an die höchste AHV-Waisenrente und stehen darum gleich hoch (${EBENEN.alimente.fmt(1008)} Franken, Stand 2026); bei mehreren steht der Betrag nicht im Gesetz, sondern folgt aus dieser Kopplung. Ob und wie viel jemand erhält, hängt in den meisten Kantonen von Einkommen und Vermögen ab; die Regeln sind je Kanton verschieden. ${KANTONE.filter((x) => ATLAS_DATEN.alimente[x].einheit).map((x) => `${de.cantons[x]} rechnet ${ATLAS_DATEN.alimente[x].einheit.replace(/^pro /, 'je ').replace(/ und Monat$/, '')}, nicht je Kind. `).join('')}${KANTONE.filter((x) => ATLAS_DATEN.alimente[x].sicher === false).length ? `Nicht gesichert ist der Betrag für ${und(KANTONE.filter((x) => ATLAS_DATEN.alimente[x].sicher === false).map((x) => `den Kanton ${de.cantons[x]}`))}.` : ''}`.trim(),
  geburt: 'Einmalige Zulage bei der Geburt oder Adoption eines Kindes, 2026. Der Bund schreibt sie nicht vor; die Kantone dürfen sie vorsehen. Für die Adoption des Kindes der Partnerin oder des Partners gibt es keine Adoptionszulage (FamZG Art. 3 Abs. 3). Die Farbe zeigt nur, ob der Kanton eine Geburtszulage zahlt, nicht, wie hoch sie ist. [[q:bsvFamz]]',
  // 10.12.2026 (Erklärseite /stipendien/): Ausbildungszulage aus derselben BSV-Tabelle wie die Kinderzulage.
  ausbildungszulage: 'Ausbildungszulage 2026 je Kind und Monat, erster Ansatz für Arbeitnehmende. Sie ersetzt ab dem Beginn einer Ausbildung nach der obligatorischen Schule die Kinderzulage, längstens bis zum Ende des Monats, in dem das Kind fünfundzwanzig wird. Das Bundesgesetz legt ein Minimum fest, die Kantone dürfen mehr zahlen. Manche zahlen ab einem bestimmten Alter oder ab dem dritten Kind mehr; das zeigt die Karte nicht. Kantone mit gleichem Betrag stehen in derselben Stufe, darum sind die Stufen nicht gleich gross. [[q:bsvFamz]]',
  // 10.12.2026, mit Lesehilfe nach dem Konzept (Fachprüfung 06.12.2026): Quote ist nicht Grosszügigkeit.
  stipendien: 'Anteil der Personen in einer Ausbildung nach der obligatorischen Schule (Lehre, Mittelschule, Hochschule, höhere Berufsbildung), die 2025 ein kantonales Stipendium bezogen haben, nach Wohnkanton. Die Karte zeigt, wie häufig Stipendien sind, nicht, wie viel jemand erhält und nicht, wie grosszügig ein Kanton ist: Manche Kantone geben vielen Menschen kleinere Beträge, andere wenigen grössere. Darum steht in der Tabelle der Median des Stipendiums daneben. Gezählt werden Lernende mit Wohnort in der Schweiz und Studierende, die vor dem Studium in der Schweiz wohnten. Darlehen sind nicht enthalten. Amtliche Kennzahl des BFS. [[q:bfsStip]]',
  // Behörden (10.12.2026). Jede Legende sagt, was die Zahl nicht zeigt (Konzept Aufenthalt, e und G4b).
  auslaender: 'Anteil der ständigen Wohnbevölkerung ohne Schweizer Pass, Ende 2025. Mitgezählt sind auch Asylsuchende und vorläufig Aufgenommene, die seit mindestens zwölf Monaten hier leben. [[q:bfsStatpop]]',
  niederlassung: 'Anteil der ständigen ausländischen Wohnbevölkerung mit Niederlassungsbewilligung C, am 31. Oktober 2026. Die Zahl hängt auch davon ab, wie lange die Menschen schon hier leben und woher sie kommen. [[q:semAuslaender]]',
  einbuergerung: 'Einbürgerungen 2025 von Menschen mit Wohnsitz in der Schweiz, je 100 Personen der ständigen ausländischen Wohnbevölkerung Ende 2024. Die Karte zeigt nicht, wie leicht oder schwer die Einbürgerung in einem Kanton ist: Wie viele die Voraussetzungen erfüllen und ein Gesuch stellen, ist überall anders. [[q:semEinbuergerung]] [[q:bfsStatpop]]',
  ausweisF: 'Anteil der 18- bis 64-Jährigen mit Ausweis F, die am 31. Oktober 2026 erwerbstätig waren. Mitgezählt sind vorläufig aufgenommene Flüchtlinge. In kleinen Kantonen leben nur wenige Menschen mit Ausweis F, die Zahl schwankt dort stark. Warum die Anteile verschieden sind, zeigt die Karte nicht. [[q:semAsyl]]',
  mindestlohn: 'Kantone mit einem gesetzlichen Mindestlohn, Stand 2026. Die Farbe zeigt nur, ob es einen gibt, nicht, wie hoch er ist. Ausnahmen, etwa für Lernende, regelt jeder Kanton selbst.',
  // 08.12.2026, Fassung 2 nach dem sozio-pruefer (docs/entscheide/atlas-betreibungen-2026-12.md): kein Anteil
  // der Menschen, keine Ursache, keine Deutung über Zahlungsmoral, nur eingeschränkt mit Vorjahren vergleichbar.
  betreibungen: 'Zahlungsbefehle, die die Betreibungsämter 2025 ausgestellt haben, je 1000 Einwohnerinnen und Einwohner (ständige Wohnbevölkerung am 31. Dezember 2025). Die Zahl sagt nicht, wie viele Menschen betrieben wurden: Eine Person kann mehrere Zahlungsbefehle bekommen, und auch Firmen sind enthalten, werden aber nicht zur Bevölkerung gezählt. Sie sagt auch nichts darüber, ob Menschen in einem Kanton ihre Rechnungen zuverlässiger bezahlen oder mehr Geldsorgen haben. Seit 2025 erhebt das BFS die Zahlen anders; mit früheren Jahren lassen sie sich nur eingeschränkt vergleichen. Eigene Rechnung aus zwei Tabellen des BFS. [[q:bfsBetreibung]] [[q:bfsStatpop]]',
  // Gesundheit (07.12.2026).
  ivQuote: 'Anteil der Menschen, die im Dezember 2025 eine Rente der Invalidenversicherung bezogen, an der versicherten Bevölkerung. Gezählt sind Menschen, die in der Schweiz wohnen und das AHV-Alter noch nicht erreicht haben, mit der Bevölkerungszahl des Vorjahres; Renten ins Ausland fehlen. Die Quote steigt stark mit dem Alter. Die Kantone sind nicht gleich alt; das und anderes ist in der Karte nicht herausgerechnet. [[q:bsvIvStat]]',
  okpKosten: 'Was die Leistungen der Grundversicherung 2024 im Durchschnitt je versicherte Person im Kanton kosteten, einschliesslich des Teils, den die Versicherten selbst tragen (Franchise, Selbstbehalt, Spitalbeitrag), aber ohne den Anteil, den der Kanton direkt dem Spital zahlt. [[q:kvg]] Gezählt nach Wohnkanton, ohne Versicherte mit Wohnsitz im Ausland. Die Kosten steigen stark mit dem Alter. Die Kantone sind nicht gleich alt; das und anderes ist in der Karte nicht herausgerechnet. [[q:efind]]',
  taxpunkt: 'Taxpunktwert für ärztliche Leistungen in der Arztpraxis, 2026: Für die ärztlichen Leistungen auf der Rechnung gilt Zahl der Taxpunkte mal dieser Wert; Medikamente, Labor und Material werden anders abgerechnet. Die meisten Werte 2026 hat die Kantonsregierung vorläufig festgesetzt, sie können sich rückwirkend ändern. Mehrere Werte gelten nur für eine Versicherergruppe. Für die schraffierten Kantone hat Maloja für 2026 keinen amtlichen Beleg gefunden; die Tabelle nennt dort den Wert 2025. Die Stufen sind nur aus den belegten Kantonen gerechnet.',
  mammografie: 'Kantone mit einem organisierten Programm zur Früherkennung von Brustkrebs: Es lädt Frauen ab 50 Jahren alle zwei Jahre zur Mammografie ein; bis zu welchem Alter, legt jedes Programm selbst fest. [[q:swissCancerScreeningTeilnahme]] Die Liste stammt vom Dachverband der kantonalen Programme, keiner Behörde, und ändert sich, wenn ein Kanton ein Programm einführt. [[q:swissCancerScreening]]',
};

// Stufenfarben je Frucht, hell und dunkel, mit der Farbe der Seen. Im dunklen Modus ist die höchste Stufe
// die hellste. Aus FRUCHT_STUFEN erzeugt; auch die App liest sie (über scripts/app-verstehen.mjs), nicht
// von Hand kopiert. Welche Frucht eine Karte trägt: KARTEN_FRUCHT.
const SEE = { hell: '#F2F2F0', dunkel: '#22211F' };
const alsSatz = (s, see) => ({ 1: s[0], 2: s[1], 3: s[2], 4: s[3], see });
export const STUFEN_FARBEN = Object.fromEntries(Object.entries(FRUCHT_STUFEN).map(([f, s]) =>
  [f, { hell: alsSatz(s.hell, SEE.hell), dunkel: alsSatz(s.dunkel, SEE.dunkel) }]));
const cssStufen = (f) => `--k1:${f[1]}; --k2:${f[2]}; --k3:${f[3]}; --k4:${f[4]}; --k-see:${f.see}`;

const BLOECKE_ATLAS = {
  'FIG:praemie': (ctx) => karte(ctx, 'praemie', {
    legende: LEGENDE.praemie,
    nachher: werteTabelle('vpraemie', 'Prämie je Kanton als Tabelle') }),
  'FIG:lastnachipv': (ctx) => karte(ctx, 'lastNachIpv', {
    legende: LEGENDE.lastNachIpv,
    nachher: werteTabelle('vlast', 'Prämienlast vor und nach Verbilligung als Tabelle') }),
  'FIG:steuer': (ctx) => karte(ctx, 'steuer', {
    legende: LEGENDE.steuer,
    nachher: werteTabelle('vsteuer', 'Steuern je Kanton als Tabelle, mit der Spanne der Gemeinden') }),
  'FIG:miete': (ctx) => karte(ctx, 'miete', {
    legende: LEGENDE.miete,
    nachher: werteTabelle('vmiete', 'Miete je Kanton als Tabelle') }),
  'FIG:leer': (ctx) => karte(ctx, 'leer', {
    legende: LEGENDE.leer,
    nachher: werteTabelle('vleer', 'Leerwohnungsziffer je Kanton als Tabelle') }),
  'FIG:kinderzulage': (ctx) => karte(ctx, 'kinderzulage', {
    legende: LEGENDE.kinderzulage,
    nachher: werteTabelle('vfamilie', 'Kinderzulage je Kanton als Tabelle') }),
  'FIG:kita': (ctx) => karte(ctx, 'kita', {
    legende: LEGENDE.kita,
    nachher: werteTabelle('vkita', 'Kita-Abzug je Kanton als Tabelle') }),
  'FIG:alimente': (ctx) => karte(ctx, 'alimente', {
    legende: LEGENDE.alimente,
    nachher: werteTabelle('valimente', 'Vorschuss je Kanton als Tabelle, mit Stand und Quelle') }),
  'FIG:ausbildungszulage': (ctx) => karte(ctx, 'ausbildungszulage', {
    legende: LEGENDE.ausbildungszulage,
    nachher: werteTabelle('vausbildungszulage', 'Ausbildungszulage je Kanton als Tabelle') }),
  'FIG:stipendien': (ctx) => karte(ctx, 'stipendien', {
    legende: LEGENDE.stipendien,
    nachher: werteTabelle('vstipendien', 'Stipendienquote und Median je Kanton als Tabelle') }),
  'FIG:mindestlohn': (ctx) => karteMindestlohn(ctx),
  'FIG:geburt': (ctx) => karteGeburt(ctx),
  'FIG:feiertage': () => feiertageBlock(),
  'FIG:alq': (ctx) => karte(ctx, 'alq', {
    legende: LEGENDE.alq,
    nachher: werteTabelle('valq', 'Arbeitslosenquote je Kanton als Tabelle') }),
  'FIG:sozialhilfe': (ctx) => karte(ctx, 'sozialhilfe', {
    legende: LEGENDE.sozialhilfe }),
  // Gesundheit (07.12.2026).
  'FIG:ivquote': (ctx) => karte(ctx, 'ivQuote', {
    legende: LEGENDE.ivQuote,
    nachher: werteTabelle('vivquote', 'IV-Rentenquote je Kanton als Tabelle') }),
  'FIG:okpkosten': (ctx) => karte(ctx, 'okpKosten', {
    legende: LEGENDE.okpKosten,
    nachher: werteTabelle('vokpkosten', 'Kosten je versicherte Person als Tabelle') }),
  'FIG:taxpunkt': (ctx) => karteTaxpunkt(ctx),
  'FIG:mammografie': (ctx) => karteMammografie(ctx),
  'FIG:el': (ctx) => karte(ctx, 'el', {
    legende: LEGENDE.el,
    nachher: werteTabelle('vunterstuetzung', 'Sozialhilfe und Ergänzungsleistungen je Kanton als Tabelle') }),
  'FIG:betreibungen': (ctx) => karte(ctx, 'betreibungen', {
    legende: LEGENDE.betreibungen,
    nachher: werteTabelle('vbetreibung', 'Zahlungsbefehle und Verlustscheine je Kanton als Tabelle') }),
  // Behörden (10.12.2026).
  'FIG:auslaender': (ctx) => karte(ctx, 'auslaender', {
    legende: LEGENDE.auslaender, nachher: werteTabelle('vauslaender', 'Ausländische Wohnbevölkerung je Kanton als Tabelle') }),
  'FIG:niederlassung': (ctx) => karte(ctx, 'niederlassung', {
    legende: LEGENDE.niederlassung, nachher: werteTabelle('vniederlassung', 'Niederlassung C je Kanton als Tabelle') }),
  'FIG:einbuergerung': (ctx) => karte(ctx, 'einbuergerung', {
    legende: LEGENDE.einbuergerung, nachher: werteTabelle('veinbuergerung', 'Einbürgerungen je Kanton als Tabelle') }),
  'FIG:ausweisf': (ctx) => karte(ctx, 'ausweisF', {
    legende: LEGENDE.ausweisF, nachher: werteTabelle('vausweisf', 'Ausweis F und Arbeit je Kanton als Tabelle') }),
};

const QUELLEN_AUS_VERGLEICH = ['praemienKantone', 'estvStatistik', 'bagOkp', 'estvSteuerrechner', 'bfsMiete', 'bfsLeer', 'bsvFamz', 'estvKantonsblaetter', 'seco', 'bfsSozialhilfe', 'bsvEl', 'estvDrittbetreuung', 'dbg'];

// ─── Befunde (E3, Entscheid Stebler Studios 06.11.2026) ─────────────────────
// Ein Befund ist eine Beobachtung, keine Forderung. Nur belegte Befunde stehen
// hier: B2 (Kita-Abzug, aus den Daten gerechnet) und B3 (Genfer Elternzeit, an
// den Seiten von Kanton und Parlament gelesen am 06.11.2026). B1 (Alimente VD)
// erst nach der Antwort des BRAPA; K1 (Prämienlast) hielt der Nachrechnung vom
// 04.11.2026 nicht stand. Bewusst ohne «mögliches Instrument»: Die Seite sagt,
// was die Zahlen zeigen und wer die Regel festlegt, nicht, was man unternehmen soll.
// Keine selbst gewählte Schwelle (Rechtsprüfung 07.11.2026: wirkte wie eine Rangliste).
const BEFUNDE_ABSCHNITT = {
  id: 'befunde',
  titel: '12. Befunde',
  html: `
        <p>Manchmal zeigen die Zahlen selbst einen Unterschied: eine grosse Spanne oder eine beschlossene Regel, die noch nicht in Kraft ist. Hier stehen solche Befunde. Ein Befund ist eine Beobachtung, keine Forderung. Er nennt, was belegt ist, woher es kommt und wer die Regel festlegt. Was jemand daraus macht, steht nicht auf dieser Seite.</p>
        <article class="befund" aria-labelledby="befund-kita">
          <h3 id="befund-kita">Abzug für Kinderbetreuung: grosse Spanne zwischen den Kantonen</h3>
          <dl>
            <dt>Art</dt><dd>grosse Spanne</dd>
            <dt>Belegt</dt><dd>ja</dd>
            <dt>Was die Zahlen zeigen</dt><dd>Bei der direkten Bundessteuer lassen sich im Steuerjahr {{v.kita.bundJahr}} bis zu {{v.kita.bund}} Franken je Kind abziehen. [[q:dbg]] Bei den Kantons- und Gemeindesteuern reichen die Grenzen von {{v.kita.tief}} Franken {{v.kita.tiefName}} bis {{v.kita.hoch}} Franken {{v.kita.hochName}}. {{v.kita.unterBund}} Kantone liegen unter dem Betrag des Bundes, {{v.kita.abBund}} auf oder darüber. [[q:estvKantonsblaetter]] Alle Werte stehen in der Tabelle zur Karte im Abschnitt Familie.</dd>
            <dt>Wer die Regel festlegt</dt><dd>Den Abzug und seine Bedingungen schreibt das Bundesrecht vor, die Höhe bei den Kantons- und Gemeindesteuern legt jeder Kanton in seinem Steuergesetz fest. [[q:sthg]]</dd>
            <dt>Vorbehalt</dt><dd>Ein tiefer Abzug sagt noch nicht, was Betreuung kostet: Das hängt auch davon ab, wie stark Kanton und Gemeinde die Plätze verbilligen, und vom Steuertarif. {{v.kita.nichtVerglichenName}} ist nicht mitgezählt, weil für den Kanton nur der Wert für 2025 vorliegt.</dd>
          </dl>
        </article>
        <article class="befund" aria-labelledby="befund-ge">
          <h3 id="befund-ge">Genf: Elternurlaub in der Verfassung, Ausführungsgesetz in Arbeit</h3>
          <dl>
            <dt>Art</dt><dd>Stand der Umsetzung</dd>
            <dt>Belegt</dt><dd>ja</dd>
            <dt>Was belegt ist</dt><dd>Die Genfer Stimmberechtigten haben am 18. Juni 2023 einen Elternurlaub in die Kantonsverfassung geschrieben: zu den 16 Wochen Mutterschaftsurlaub 8 Wochen für den anderen Elternteil, die heutigen 2 Wochen nach Bundesrecht eingerechnet. Das Bundesparlament hat die Verfassungsänderung am 22. September 2026 bestätigt (gewährleistet); ausgenommen ist die Bestimmung zu Pflegefamilien. [[q:parlamentGe]] Möglich wird das durch eine Änderung des Erwerbsersatzgesetzes (EOG) vom 19. Dezember 2025: Sie erlaubt den Kantonen, den Urlaub des anderen Elternteils zu verlängern, und tritt am 1. Juli 2027 in Kraft. [[q:as2026433]] Das kantonale Ausführungsgesetz ist laut Kanton noch in Arbeit, ein Datum für den Start nennt er nicht. [[q:geElternurlaub]]</dd>
            <dt>Wer die Regel festlegt</dt><dd>Staatsrat und Grosser Rat des Kantons Genf. Laut Kanton wirken vorher auch das Bundesamt für Sozialversicherungen und allenfalls der Bundesrat mit.</dd>
            <dt>Vorbehalt</dt><dd>Bis das Genfer Ausführungsgesetz in Kraft ist, gibt es den längeren Urlaub für den anderen Elternteil nicht; es gelten die bisherigen Regeln. Ob und wie viel Sie erhalten, hängt von Ihrer Situation ab. Massgebend ist die Auskunft der Ausgleichskasse.</dd>
          </dl>
        </article>`,
};

// ─── Brillen (Entscheid Stebler Studios 24.10.2026, bestätigt 06.11.2026) ────
// Gleiche Karten, anderer Blick: Jede Brille nennt ihre Frage und führt zu den
// Karten, die sie beantworten. Ohne Skript, als Sprungmarken. Ebenen ohne
// eigene Karte auf dieser Seite (Feiertage, nur Tabelle) und die
// Spenden-Werte der Atlas-Vorschau fehlen bewusst — die Seite verspricht nichts,
// was es (noch) nicht gibt. Mindestlohn und Alimente seit 14.11.2026.
export const BRILLEN = [
  { id: 'person', name: 'Person', frage: 'Was bedeutet der Wohnkanton für mich?',
    text: 'Prämie, Steuern, was Familien erhalten oder abziehen können und ob der Kanton zur Mammografie einlädt. Die Karten zeigen Durchschnitte je Kanton, nicht Ihre eigene Lage; die rechnet Maloja mit Ihren Angaben.',
    karten: ['praemie', 'lastNachIpv', 'steuer', 'kinderzulage', 'ausbildungszulage', 'geburt', 'kita', 'alimente', 'mammografie'] },
  { id: 'firma', name: 'Firma', frage: 'Wie sieht es für die Mitarbeitenden am Standort aus?',
    text: 'Miete, Wohnungsmarkt, Arbeitslosenquote, Mindestlohn sowie Kinderzulage und Kita-Abzug. Es sind Werte je Kanton; einen Standortentscheid ersetzen sie nicht.',
    karten: ['miete', 'leer', 'alq', 'mindestlohn', 'kinderzulage', 'kita'] },
  { id: 'kanton', name: 'Kanton oder Gemeinde', frage: 'Wie schwer wiegt die Prämie, wie häufig sind Sozialleistungen und Renten?',
    text: 'Prämienlast nach der Verbilligung, Sozialhilfe, Ergänzungsleistungen (EL), Arbeitslosigkeit, Leerwohnungen, IV-Renten, Kosten der Grundversicherung und Taxpunktwert im Kanton, dazu, wie oft die Betreibungsämter Zahlungsbefehle ausstellen (Fälle, nicht Menschen), ausserdem Aufenthalt und Einbürgerung. Dazu die <a href="#befunde">Befunde</a>.',
    karten: ['lastNachIpv', 'sozialhilfe', 'el', 'alq', 'leer', 'betreibungen', 'ivQuote', 'okpKosten', 'taxpunkt', 'auslaender', 'niederlassung', 'einbuergerung', 'ausweisF'] },
  { id: 'stiftung', name: 'Stiftung oder Verein', frage: 'Wo beziehen viele Menschen Sozialleistungen oder Renten?',
    // Ohne Zahlungsbefehle (sozio-pruefer 08.12.2026): sie zählen Fälle, nicht Menschen, und zeigen nicht, wo
    // Menschen Unterstützung beziehen.
    text: 'Sozialhilfe, Ergänzungsleistungen, Renten der Invalidenversicherung, Arbeitslosenquote, Prämienlast nach der Verbilligung und Stipendien. Ein hoher Anteil zeigt, wo mehr Menschen eine Leistung beziehen, nicht, wo sie mehr nützt.',
    karten: ['sozialhilfe', 'el', 'ivQuote', 'alq', 'lastNachIpv', 'stipendien'] },
];

// ─── Brillen als Filter, ohne Skript (A, Brückenstück 09.11.2026) ────────────
// Jede Brille hat eine eigene Adresse (#fuer-firma …), damit man sie verlinken und teilen kann, auch von der
// Startseite aus. Gewählt ist, was im Adressfeld steht (:target): Die Karten der Brille bleiben offen, die
// übrigen klappen auf eine Zeile zu. «Karte zeigen» und «Alle Karten» ändern die Adresse und heben den Filter
// auf. Ohne :has() (ältere Browser) bleiben einfach alle Karten offen. Die Seite hat kein Skript (CSP).
const BRILLEN_CSS = [
  // Ohne :has() kann die Seite nicht filtern: dann gibt es weder Knöpfe noch den Satz dazu, die Brillen bleiben
  // Wegweiser wie vor dem 09.11.2026 (a11y- und Copy-Prüfung: kein Knopf, der nichts tut).
  '    .brillen-wahl, .nur-mit-filter, .brillen-status, .gewaehlt{ display:none }',
  '    .atlas-zu{ display:none; margin:0; padding:12px 16px; border:1px dashed var(--rand); border-radius:16px; color:var(--leise); font-size:15px }',
  '    .atlas-zu a, .brillen-status a{ display:inline-block; padding:10px 0; color:var(--heidel-text) }',
  '    @supports selector(:has(*)){',
  '    .nur-mit-filter{ display:inline }',
  '    .brillen-wahl{ display:block; margin:14px 0 6px }',
  '    .brillen-wahl ul{ list-style:none; padding:0; margin:0; display:flex; flex-wrap:wrap; gap:8px }',
  // Rand in --leise: trägt 3:1 gegen den Grund (1.4.11), --rand hätte 1,2:1.
  '    .brillen-wahl a{ display:inline-flex; align-items:center; min-height:44px; padding:0 16px; border:1px solid var(--leise); border-radius:999px; font-size:15px; color:var(--heidel-text); text-decoration:none; background:var(--flaeche) }',
  '    .brillen-wahl a:hover{ border-color:var(--heidel-text) }',
  '    .brillen-wahl a:focus-visible{ outline:2px solid var(--text); outline-offset:2px }',
  // Der Statussatz ist das Sprungziel: er wird beim Wählen zuerst gelesen (a11y-Prüfung, Soll 2).
  '    .brillen-status{ font-size:15px; scroll-margin-top:24px }',
  '    .brillen-status:target{ display:block }',
  '    .brillen-status:focus{ outline:none }',
  // Gewählt: Rand und Grund in Heidelbeere, fett und «(gewählt)» für Screenreader (nicht nur Farbe).
  '    body:not(:has(.brillen-status:target)) .brillen-wahl .wahl-alle,',
  ...BRILLEN.map((b, i) => `    body:has(#fuer-${b.id}:target) .brillen-wahl a[href="#fuer-${b.id}"]${i < BRILLEN.length - 1 ? ',' : ''}`),
  '      { border-color:var(--heidel-text); background:var(--heidel-hauch); color:var(--text); font-weight:600 }',
  '    body:not(:has(.brillen-status:target)) .wahl-alle .gewaehlt,',
  ...BRILLEN.map((b, i) => `    body:has(#fuer-${b.id}:target) a[href="#fuer-${b.id}"] .gewaehlt${i < BRILLEN.length - 1 ? ',' : ''}`),
  '      { display:inline }',
  ...BRILLEN.flatMap((b) => [
    `    body:has(#fuer-${b.id}:target) .brille:not([data-brille="${b.id}"]){ display:none }`,
    `    body:has(#fuer-${b.id}:target) .atlas:not([data-brillen~="${b.id}"]) > :not(.atlas-zu){ display:none }`,
    `    body:has(#fuer-${b.id}:target) .atlas:not([data-brillen~="${b.id}"]) > .atlas-zu{ display:block }`,
    `    body:has(#fuer-${b.id}:target) .kantonsseiten:not([data-brillen~="${b.id}"]){ display:none }`,
  ]),
  '    }',
  // Weg in die App unter der Karte (C).
  '    .atlas-weiter{ margin:10px 0 0; font-size:15px }',
  // Eigenständiger Weg, kein Link im Fliesstext: 44 px hoch wie jedes Bedienelement.
  '    .atlas-weiter a{ display:inline-block; padding:11px 0; color:var(--heidel-text); font-weight:600; text-underline-offset:3px }',
  '    .atlas-weiter span{ color:var(--leise); margin-left:6px }',
].join('\n');

const BRILLEN_ABSCHNITT = {
  id: 'brillen',
  titel: '2. Vier Brillen: wer welche Karten braucht',
  html: `
        <p>Je nachdem, wer fragt, zählen andere Karten. Eine Person fragt, was der Wohnort für sie bedeutet. Eine Firma schaut auf den Standort ihrer Mitarbeitenden. Die Karten selbst sind für alle dieselben und frei zugänglich. Wir ordnen sie hier aus vier Blickwinkeln, als «Brillen».<span class="nur-mit-filter"> Wählen Sie eine: Deren Karten bleiben offen, die übrigen klappen zu. Keine Karte verschwindet.</span></p>
${BRILLEN.map((b) => `        <p class="brillen-status" id="fuer-${b.id}" tabindex="-1">Gewählt: Brille «${b.name}». ${b.karten.length} von ${Object.keys(KARTEN_FRUCHT).length} Karten sind offen, die übrigen zugeklappt. <a href="#brillen">Alle Karten zeigen</a></p>`).join('\n')}
        <nav class="brillen-wahl" aria-label="Karten nach Brille zeigen">
          <ul role="list">
            <li><a href="#brillen" class="wahl-alle">Alle Karten<span class="gewaehlt sr-only"> (gewählt)</span></a></li>
${BRILLEN.map((b) => `            <li><a href="#fuer-${b.id}">${b.name}<span class="gewaehlt sr-only"> (gewählt)</span></a></li>`).join('\n')}
          </ul>
        </nav>
        <div class="brillen">
${BRILLEN.map((b) => `          <section class="brille" data-brille="${b.id}" aria-labelledby="brille-${b.id}">
            <h3 id="brille-${b.id}">${b.name}: ${b.frage}</h3>
            <p>${b.text}</p>
            <ul role="list">${b.karten.map((k) => `<li><a href="#karte-${k.toLowerCase()}">${KARTEN_NAME_ATLAS[k] || EBENEN[k].titel}</a></li>`).join('')}</ul>
          </section>`).join('\n')}
        </div>`,
};

// ─── Kantonsseiten (Kantonswege, 29.11.2026) ─────────────────────────────────
// Die Karte zeigt die Prämienlast je Kanton, aber bis jetzt führte vom Atlas kein Weg zu den 26 Seiten
// /praemienverbilligung/<kanton>/, die sagen, ob man selbst einen Antrag stellen muss. Dieselbe Liste und
// Reihenfolge wie auf der Hauptseite (KANTONSSEITEN, Bundesverfassung Art. 1), ohne Weg-Gruppen: Hier ist
// nur der Wegweiser, die Auskunft steht auf der Kantonsseite.
// Gehört zur Karte darüber: dieselben Brillen, und bei einer anderen Brille klappt der Block mit der Karte weg
// (a11y-Prüfung 29.11.2026: sonst stand er bei «Firma» als fremder Block zwischen zugeklappten Karten).
const KANTONSSEITEN_BRILLEN = BRILLEN.filter((b) => b.karten.includes('lastNachIpv')).map((b) => b.id);
const KANTONSSEITEN_BLOCK = `        <div class="kantonsseiten" data-brillen="${KANTONSSEITEN_BRILLEN.join(' ')}">
        <h3 id="kantonsseiten">Prämienverbilligung je Kanton</h3>
        <p>Ob Sie einen Antrag stellen müssen und welche Stelle zuständig ist, steht für jeden Kanton auf einer eigenen Seite.</p>
        <ul class="weiter kantone">
${KANTONSSEITEN.map((k) => `          <li><a href="/${k.pfad}/">${k.name}</a></li>`).join('\n')}
        </ul>
        </div>`;

export const KANTONSATLAS = {
  pfad: 'kantonsatlas',
  titel: 'Kantonsatlas: die 26 Kantone auf der Karte',
  beschreibung:
    'Prämie, Steuern, Miete, Familie, Arbeit, Ausbildung, Unterstützung, Betreibungen, Gesundheit und Aufenthalt: vierundzwanzig Karten der Schweizer Kantone, mit Quelle und Stand, ohne Rangliste.',
  brotkrume: 'Kantonsatlas',
  kicker: 'Kantonsatlas',
  inhaltTitel: 'Inhalt',
  stand: KANTONE_IM_VERGLEICH.stand,
  // Gleiche Zahlen wie /kantone-im-vergleich/, also dasselbe Prüfdatum.
  pruefenBis: KANTONE_IM_VERGLEICH.pruefenBis,
  hinweis:
    'Orientierung, keine Rechts- oder Finanzberatung. Eine Karte zeigt einen Wert je Kanton; für einen einzelnen Haushalt kann es ganz anders aussehen.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Statistiken, kantonaler Erlasse und Geodaten — keine Rechts-, Versicherungs- oder Finanzberatung</strong>. Die Karten zeigen Durchschnitte oder gesetzliche Beträge, die verschieden erhoben werden und verschieden alt sind. Sie bewerten die Kantone nicht: Eine dunkle Fläche heisst nur, dass die Zahl höher ist. Massgebend sind der Erlass und die zuständigen Stellen.',
  vorspann:
    'Wie hoch ist die Prämie, wie viel kostet eine Wohnung, wie viele Menschen beziehen Unterstützung? Das hängt in der Schweiz oft vom Kanton ab. Dieser Atlas zeigt die Zahlen als Karten, damit sichtbar wird, wo sich etwas ähnelt und wo nicht. Die genauen Werte stehen zu jeder Karte in einer aufklappbaren Tabelle.',
  inhaltsverzeichnis: true,
  abschnitte: [
    {
      id: 'lesen',
      titel: '1. Wie die Karten zu lesen sind',
      html: `
        <p>Jede Karte teilt die 26 Kantone nach ihrer Zahl in vier etwa gleich grosse Gruppen. Die Farbe einer Karte zeigt nur das Thema, wie in Maloja überall: Blau für Versicherungen, Grün für Wohnen, Braun für Arbeit, Violett für Vorsorge, Grau für das, was über ein Amt läuft. <span class="nur-hell">Hell sind die Kantone mit den tieferen Zahlen, dunkel die mit den höheren.</span><span class="nur-dunkel">Im dunklen Modus sind die Kantone mit den tieferen Zahlen dunkel, die mit den höheren hell.</span> Unter der Karte steht, welche Spanne jede Stufe umfasst; die Werte jedes Kantons stehen in einer aufklappbaren Tabelle bei der Karte. Nahe an einer Stufengrenze können fast gleiche Werte verschieden gefärbt sein.</p>
        <p class="merke"><strong>Kurz gesagt:</strong> <span class="nur-hell">Dunkel</span><span class="nur-dunkel">Hell</span> heisst «höhere Zahl», nicht «besser» oder «schlechter». Eine hohe Miete kann mit hohen Löhnen zusammengehen, eine tiefe Quote damit, dass eine Leistung wenig bekannt ist. Was hinter den Unterschieden steckt, zeigen die Karten nicht.</p>
        <p>Dieselben Zahlen stehen auf der Seite <a href="/kantone-im-vergleich/">Kantone im Vergleich</a> im Text und nebeneinander, dort auch mit ihren Zusammenhängen.</p>`,
    },
    BRILLEN_ABSCHNITT,
    {
      id: 'krankenkasse',
      titel: '3. Krankenkasse',
      html: `
        <p>Die mittlere Prämie für Erwachsene liegt {{jahr}} zwischen {{v.praemie.tief}} Franken {{v.praemie.tiefName}} und {{v.praemie.hoch}} Franken {{v.praemie.hochName}}. Wie die Prämie zustande kommt, erklärt die Seite <a href="/krankenkasse/">Krankenkasse erklärt</a>.</p>
<!--FIG:praemie-->
        <p>Wie schwer die Prämie wiegt, hängt auch vom Einkommen und von der Prämienverbilligung ab. Ob Sie Anspruch auf Verbilligung haben, steht auf der Seite <a href="/praemienverbilligung/">Prämienverbilligung</a>.</p>
<!--FIG:lastnachipv-->
${KANTONSSEITEN_BLOCK}`,
    },
    {
      id: 'steuern',
      titel: '4. Steuern',
      html: `
        <p>Bei 80'000 Franken Bruttolohn zahlt eine ledige Person ohne Kinder im Kantonshauptort an Bund, Kanton und Gemeinde zwischen {{v.steuer.tief}} des Lohns {{v.steuer.tiefName}} und {{v.steuer.hoch}} {{v.steuer.hochName}}. Auch innerhalb eines Kantons zählt die Gemeinde; die Tabelle unter der Karte zeigt die Spanne innerhalb jedes Kantons.</p>
<!--FIG:steuer-->`,
    },
    {
      id: 'wohnen',
      titel: '5. Wohnen',
      html: `
        <p>Eine 3-Zimmer-Wohnung kostete 2024 im Durchschnitt zwischen {{v.miete.tief}} Franken im Monat {{v.miete.tiefName}} und {{v.miete.hoch}} Franken {{v.miete.hochName}}. Wie leicht man eine Wohnung findet, zeigt die Karte zur Leerwohnungsziffer.</p>
<!--FIG:miete-->
<!--FIG:leer-->`,
    },
    {
      id: 'familie',
      titel: '6. Familie',
      html: `
        <p>Die Kinderzulage beträgt 2026 in allen Kantonen mindestens {{v.kinderzulage.tief}} Franken im Monat. Bei den Steuern lassen sich die Kosten für Kita, Tagesfamilie oder Hort bis zu einer Grenze abziehen, die fast jeder Kanton selbst festlegt.</p>
<!--FIG:kinderzulage-->
        <p>Neun Kantone zahlen bei der Geburt eines Kindes zusätzlich eine einmalige Zulage, die meisten davon auch bei einer Adoption.</p>
<!--FIG:geburt-->
        <p>Sobald ein Kind nach der obligatorischen Schule eine Ausbildung beginnt, etwa eine Lehre, tritt die Ausbildungszulage an die Stelle der Kinderzulage. Sie beträgt 2026 in allen Kantonen mindestens {{v.ausbildungszulage.tief}} Franken im Monat. Was sonst noch Geld für die Ausbildung bringt, erklärt die Seite <a href="/stipendien/">Stipendien</a>.</p>
<!--FIG:ausbildungszulage-->
<!--FIG:kita-->
        <p class="leise">Ein tiefer Abzug sagt noch nicht, was Betreuung kostet: Das hängt auch davon ab, wie stark Kanton und Gemeinde die Plätze verbilligen.</p>
        <p>Werden Kinderalimente nicht bezahlt, kann der Kanton sie vorschiessen und das Geld danach beim Elternteil einfordern, der sie schuldet. Wie viel er höchstens vorschiesst, legt jeder Kanton selbst fest.</p>
<!--FIG:alimente-->`,
    },
    {
      id: 'arbeit',
      titel: '7. Arbeit',
      html: `
        <p>Im September 2026 waren zwischen {{v.alq.tief}} der Erwerbspersonen {{v.alq.tiefName}} und {{v.alq.hoch}} {{v.alq.hochName}} als arbeitslos gemeldet.</p>
<!--FIG:alq-->
        <p class="leise">Wer keine Stelle hat, aber nicht beim RAV gemeldet ist, fehlt in dieser Zahl. Es ist ein Monatswert, der saisonal schwankt.</p>
        <p>Einen Mindestlohn für die ganze Schweiz gibt es nicht. ${Object.keys(MINDESTLOHN).length} Kantone haben einen eigenen festgelegt.</p>
<!--FIG:mindestlohn-->
        <p>Reicht das Geld der Familie für eine Ausbildung nicht, helfen die Kantone mit Stipendien. 2025 bezogen in der ganzen Schweiz {{v.stipendien.ch}} der Personen in einer Ausbildung nach der obligatorischen Schule ein Stipendium, zwischen {{v.stipendien.tief}} {{v.stipendien.tiefName}} und {{v.stipendien.hoch}} {{v.stipendien.hochName}}. [[q:bfsStip]]</p>
<!--FIG:stipendien-->
        <p class="leise"><strong>Vorbehalt:</strong> Die Quote zeigt, wer ein Stipendium bezieht, nicht, wer Anspruch hätte; wer kein Gesuch stellt, fehlt. Woran die Unterschiede zwischen den Kantonen liegen, ist hier nicht untersucht. Wer ein Stipendium bekommen kann und welcher Kanton zuständig ist, erklärt die Seite <a href="/stipendien/">Stipendien</a>.</p>
<!--FIG:feiertage-->`,
    },
    {
      id: 'unterstuetzung',
      titel: '8. Unterstützung',
      html: `
        <p>Sozialhilfe und Ergänzungsleistungen helfen, wenn das eigene Geld nicht reicht. Die Karten zeigen, wie viele Menschen sie beziehen.</p>
<!--FIG:sozialhilfe-->
<!--FIG:el-->
        <p class="leise"><strong>Vorbehalt:</strong> Die Quoten zeigen, wer bezieht, nicht, wer Anspruch hätte. Wer eine Leistung nicht beantragt, fehlt. Eine hohe Quote kann auf mehr Bedarf hindeuten, aber auch darauf, dass die Leistung bekannter ist oder leichter beantragt wird. Was Ihnen zustehen könnte, zeigt die Seite <a href="/was-steht-mir-zu/">Was steht mir zu?</a></p>`,
    },
    {
      // 08.12.2026, docs/entscheide/atlas-betreibungen-2026-12.md. Link auf /schulden/ seit 21.12.2026 (Zweig auf #952 gestapelt).
      id: 'betreibungen',
      titel: '9. Betreibungen',
      html: `
        <p>Wer Geld fordert, kann beim Betreibungsamt die Betreibung verlangen. Das Amt stellt dann einen Zahlungsbefehl zu. 2025 waren es zwischen {{v.betreibungen.tief}} je 1000 Einwohnerinnen und Einwohner {{v.betreibungen.tiefName}} und {{v.betreibungen.hoch}} {{v.betreibungen.hochName}}, in der ganzen Schweiz {{v.betreibungen.ch}}. Das sind Zahlungsbefehle, nicht Personen: Wer mehrere bekommt, zählt mehrfach. [[q:bfsBetreibung]] [[q:bfsStatpop]]</p>
<!--FIG:betreibungen-->
        <p class="leise"><strong>Vorbehalt:</strong> Gezählt werden Zahlungsbefehle, nicht Menschen, und die Werte gelten je Kanton, nicht je Gemeinde. Woran die Unterschiede zwischen den Kantonen liegen, ist nicht untersucht; ebenso wenig, ob es einen Zusammenhang mit der Sozialhilfe gibt. Wo Schuldnerinnen und Schuldner ohne Wohnsitz in der Schweiz gezählt werden, ist nicht geklärt. Ein Zahlungsbefehl ist noch kein Urteil: Wer einen bekommt, kann in der Regel innert 10 Tagen nach der Zustellung beim Betreibungsamt Rechtsvorschlag erheben, also widersprechen, ohne Begründung (SchKG Art. 74 Abs. 1 und Art. 75 Abs. 1). [[q:schkg]] Was die einzelnen Stufen bedeuten und wo es Hilfe gibt, zeigt die Seite <a href="/schulden/">Schulden und Betreibung</a>.</p>`,
    },
    {
      // Gesundheit (Entscheid Stebler Studios 06.12.2026, gebaut 07.12.2026).
      id: 'gesundheit',
      titel: '10. Gesundheit',
      html: `
        <p>Die Bundesgesetze über Kranken-, Unfall- und Invalidenversicherung gelten in der ganzen Schweiz gleich; einzelne Angebote wie ein Programm zur Mammografie hängen vom Kanton ab. Wie häufig eine Leistung bezogen wird und was die Behandlung kostet, unterscheidet sich aber von Kanton zu Kanton. Wer zahlt, wenn Sie krank oder verunfallt sind, erklärt die Seite <a href="/krank-oder-verunfallt/">Krank oder verunfallt</a>.</p>
        <p>Im Dezember 2025 bezogen zwischen {{v.ivQuote.tief}} der versicherten Bevölkerung {{v.ivQuote.tiefName}} und {{v.ivQuote.hoch}} {{v.ivQuote.hochName}} eine Rente der Invalidenversicherung; in der ganzen Schweiz waren es {{v.ivQuote.ch}}.</p>
<!--FIG:ivquote-->
        <p>Was die Leistungen der Grundversicherung je versicherte Person kosten, reichte 2024 von {{v.okpKosten.tief}} Franken {{v.okpKosten.tiefName}} bis {{v.okpKosten.hoch}} Franken {{v.okpKosten.hochName}}. Warum die Kosten verschieden sind, ist nicht abschliessend geklärt; was man dazu weiss, steht auf der Seite <a href="/krankenkasse/">Krankenkasse erklärt</a>.</p>
<!--FIG:okpkosten-->
        <p>Der Preis einer ärztlichen Leistung entsteht aus Taxpunkten und dem Taxpunktwert. Die Tarifstruktur mit den Taxpunkten gilt in der ganzen Schweiz; den Taxpunktwert vereinbaren Ärztegesellschaften und Versicherer in der Regel je Kanton. Die Kantonsregierung genehmigt diese Vereinbarung; einigen sich die beiden nicht, setzt sie den Wert selbst fest (KVG Art. 43 Abs. 4 und 5, 46 Abs. 1 und 4, 47 Abs. 1 und 3). [[q:kvg]]</p>
<!--FIG:taxpunkt-->
        <p>Ob Sie zur Mammografie eingeladen werden, hängt davon ab, in welchem Kanton Sie wohnen.</p>
<!--FIG:mammografie-->
        <p class="leise"><strong>Vorbehalt:</strong> Die Karten zeigen nicht, ob die Menschen in einem Kanton kränker sind, ob Renten anders zugesprochen werden oder ob mehr behandelt wird. Die IV-Rente ist eine Versicherungsleistung, keine Sozialhilfe. Die Quote zeigt, wer eine Rente bezieht, nicht, wer Anspruch hätte.</p>`,
    },
    // Behörden (10.12.2026, Konzept Aufenthalt G4). Ohne Rangliste und ohne Ursache: die Legenden sagen, was die Zahl nicht zeigt.
    {
      id: 'aufenthalt',
      titel: '11. Aufenthalt und Einbürgerung',
      html: `
        <p>Wie viele Menschen ohne Schweizer Pass in einem Kanton leben, wie viele davon eine Niederlassungsbewilligung haben und wie viele sich einbürgern lassen, ist von Kanton zu Kanton verschieden. Was die Ausweise bedeuten und wie die Einbürgerung abläuft, erklärt die Seite <a href="/aufenthalt/">Aufenthalt in der Schweiz</a>, dort auch mit den Wohnsitzfristen aller Kantone.</p>
<!--FIG:auslaender-->
<!--FIG:niederlassung-->
<!--FIG:einbuergerung-->
<!--FIG:ausweisf-->
        <p class="leise"><strong>Vorbehalt:</strong> Die Zahlen kommen von zwei Ämtern (BFS und SEM). Diese zählen an verschiedenen Stichtagen und teilweise anders; darum lassen sich die Zahlen nicht genau miteinander verrechnen. Eine hohe oder tiefe Zahl ist keine Bewertung des Kantons.</p>`,
    },
    BEFUNDE_ABSCHNITT,
  ],
  zahlen: () => ({ ...zahlenKrankenkasse(), ...vergleichZahlen(), }),
  bloecke: BLOECKE_ATLAS,
  quellen: [
    ...QUELLEN_AUS_VERGLEICH.map((key) => {
      const q = KANTONE_IM_VERGLEICH.quellen.find((x) => x.key === key);
      if (!q) throw new Error(`Kantonsatlas: Quelle ${key} fehlt auf /kantone-im-vergleich/`);
      return q;
    }),
    { key: 'parlamentGe', herausgeber: 'Keystone-ATS, veröffentlicht auf parlament.ch', titel: 'Le Parlement donne son feu vert au congé parental genevois', datum: '22.09.2026', url: 'https://www.parlament.ch/fr/services/news/Pages/2026/20260922084151244194158159026_bsf021.aspx', belegt: 'Gewährleistung durch das Parlament am 22.09.2026, ohne die Bestimmung zu Pflegefamilien; Inhalt: 8 Wochen für den anderen Elternteil zu 16 Wochen Mutterschaft', amtlich: false },
    { key: 'as2026433', herausgeber: 'Bundeskanzlei (Fedlex), AS 2026 433', titel: 'Bundesgesetz über den Erwerbsersatz (Erwerbsersatzgesetz, EOG) (Angleichung der EO-Leistungen), Änderung vom 19. Dezember 2025', datum: 'in Kraft ab 1.7.2027', url: 'https://www.fedlex.admin.ch/eli/oc/2026/433/de', belegt: 'Art. 16m^bis EOG: Kantone dürfen die Entschädigung des anderen Elternteils verlängern; Inkrafttreten 1.7.2027', amtlich: true },
    { key: 'sthg', herausgeber: 'Bundeskanzlei (Fedlex), SR 642.14', titel: 'Bundesgesetz über die Harmonisierung der direkten Steuern der Kantone und Gemeinden (StHG), Art. 9 Abs. 2 Bst. m', datum: 'Fassung vom 1.1.2025', url: 'https://www.fedlex.admin.ch/eli/cc/1991/1256_1256_1256/de', belegt: 'Abzug für die Drittbetreuung von Kindern, Höhe nach kantonalem Recht', amtlich: true },
    { key: 'geElternurlaub', herausgeber: 'République et canton de Genève', titel: 'Congé parental : les étapes de la mise en œuvre', datum: 'ohne Datum, gelesen 06.11.2026', url: 'https://www.ge.ch/dossier/cohesion-sociale-geneve/domaines-developpement/conge-parental-etapes-mise-oeuvre', belegt: 'Abstimmung 18.06.2023, Änderung der Erwerbsersatzordnung vom 19.12.2025 mit Inkrafttreten 1.7.2027, fehlendes Ausführungsgesetz, kein Startdatum', amtlich: true },
    // Rechtsprüfung 06.11.2026: Die BFS-Geodaten stehen unter «OPEN-BY» (freie Nutzung,
    // Quellenangabe mit Autor, Titel und Link Pflicht). swiss-maps (BSD-3-Clause) hat sie
    // aufbereitet. swisstopo nicht nennen: als Rechteinhaber nicht belegt.
    // Betreibungen (08.12.2026): Tabelle und Bevölkerung per curl gemessen, Werte aus der xlsx erzeugt
    // (docs/entscheide/atlas-betreibungen-2026-12.md). Beide OPEN-BY bzw. BFS-Daten, Quellenangabe Pflicht.
    { key: 'bfsBetreibung', herausgeber: 'Bundesamt für Statistik (BFS)', titel: 'Betreibungs- und Konkursstatistik: Betreibungsverfahren nach Kanton, 2025 (T 06.02.03.16)', datum: '2025, publiziert 21.05.2026; freie Nutzung, Quellenangabe Pflicht (OPEN-BY)', url: 'https://statistik.admin.ch/de/asset/36588897', belegt: 'Zahlungsbefehle und Pfändungsverlustscheine je Kanton; Bern mit, Jura ohne Gemeinde Moutier; neuer Fragebogen seit 2025 (Weisung Nr. 10 der Oberaufsicht SchKG)', amtlich: true },
    { key: 'bfsStatpop', herausgeber: 'Bundesamt für Statistik (BFS), STATPOP', titel: 'Ständige und nichtständige Wohnbevölkerung nach institutionellen Gliederungen, Staatsangehörigkeit (Kategorie), Geschlecht und Alter, 2010-2025 (STAT-TAB px-x-0102010000_101)', datum: 'Jahr 2025, aktualisiert 20.08.2026', url: 'https://www.pxweb.bfs.admin.ch/pxweb/de/px-x-0102010000_101/', belegt: 'ständige Wohnbevölkerung je Kanton am 31.12.2025, Nenner für «je 1000 Einwohnerinnen und Einwohner»', amtlich: true },
    { key: 'schkg', herausgeber: 'Bundeskanzlei (Fedlex), SR 281.1', titel: 'Bundesgesetz über Schuldbetreibung und Konkurs (SchKG), Art. 74 und 75', datum: 'geltende Fassung', url: 'https://www.fedlex.admin.ch/eli/cc/11/529_488_529/de#art_74', belegt: 'Rechtsvorschlag innert 10 Tagen nach Zustellung des Zahlungsbefehls, mündlich oder schriftlich (Art. 74 Abs. 1); er muss nicht begründet werden (Art. 75 Abs. 1)', amtlich: true },
    // Stipendien (10.12.2026): xlsx per curl geladen (SHA-256 0750c6f7…), Werte erzeugt, nicht abgetippt;
    // Blatt T2 «Stipendien nach Wohnkanton, 2025», Stand 06.11.2026 (docs/entscheide/erklaerseite-stipendien-2026-12.md).
    { key: 'bfsStip', herausgeber: 'Bundesamt für Statistik (BFS), Bildungsindikatoren', titel: 'Stipendien: Daten des Indikators, Tabelle T2 «Stipendien nach Wohnkanton»', datum: '2025, Stand 06.11.2026', url: 'https://statistik.admin.ch/de/asset/36830465', belegt: 'Bezügerinnen und Bezüger von Stipendien in % der Personen in nachobligatorischer Ausbildung und Median des Stipendiums je Bezügerin und Bezüger, je Kanton und Schweiz; Quellen BFS STIP, SDL, SHIS-studex', amtlich: true },
    { key: 'karte', herausgeber: 'Bundesamt für Statistik (BFS), GEOSTAT', titel: 'Generalisierte Gemeindegrenzen: Geodaten', datum: 'Stand 2021; freie Nutzung, Quellenangabe Pflicht (OPEN-BY)', url: 'https://statistik.admin.ch/de/asset/15724821', belegt: 'Grenzen der Kantone und der grossen Seen, Grundlage der Karten', amtlich: true },
    // Mindestlohn (14.11.2026): Beträge aus src/data/lohnCheck.js, Quellen wie in der Atlas-Vorschau.
    { key: 'mlGe', herausgeber: 'République et canton de Genève', titel: 'Montant et calcul du salaire minimum', datum: 'gelesen 14.11.2026', url: 'https://www.ge.ch/appliquer-salaire-minimum-genevois/montant-calcul-du-salaire-minimum', belegt: '24.59 Fr. pro Stunde seit 1.1.2026, jährliche Anpassung an die Teuerung', amtlich: true },
    { key: 'mlNe', herausgeber: 'République et canton de Neuchâtel, Service de l\'emploi', titel: 'Service de l\'emploi: salaire minimum', datum: 'Stand 2026', url: 'https://www.ne.ch/autorites/DECS/SEMP/Pages/accueil.aspx', belegt: '21.35 Fr. pro Stunde 2026, jährliche Anpassung an die Teuerung', amtlich: true },
    { key: 'mlBs', herausgeber: 'Kanton Basel-Stadt, Amt für Wirtschaft und Arbeit', titel: 'Merkblatt und FAQ zum kantonalen Mindestlohn', datum: 'Stand 1.1.2026', url: 'https://media.bs.ch/original_file_download/e7ce0ad1ebb1a946f5c6aab2ce99db95762ecfa2/2026-01-01-merkblatt-faq-homepage-deutsch.docx', belegt: '22.20 Fr. pro Stunde 2026, jährliche Anpassung an einen Mischindex aus Teuerung und Löhnen', amtlich: true },
    { key: 'mlJu', herausgeber: 'République et Canton du Jura', titel: 'Salaires minimaux', datum: 'Stand 2026', url: 'https://www.jura.ch/fr/Autorites/Administration/DES/Economie-et-Emploi-SEE/Conditions-de-travail/Conditions-de-travail/Salaires-minimaux.html', belegt: '21.40 Fr. pro Stunde seit 1.7.2024; Anpassung liegt im Ermessen der Regierung', amtlich: true },
    { key: 'mlTi', herausgeber: 'Repubblica e Cantone Ticino', titel: 'Decreto esecutivo sui salari minimi, 11 dicembre 2025', datum: 'in Kraft 1.1.2026', url: 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/pdfatto/atto/11921', belegt: '20.00 bis 20.50 Fr. pro Stunde je nach Branche', amtlich: true },
    { key: 'arg', herausgeber: 'Bundeskanzlei (Fedlex), SR 822.11', titel: 'Bundesgesetz über die Arbeit in Industrie, Gewerbe und Handel (Arbeitsgesetz, ArG), Art. 20a Abs. 1', datum: 'geltende Fassung', url: 'https://www.fedlex.admin.ch/eli/cc/1966/57_57_57/de', belegt: 'Bundesfeiertag dem Sonntag gleichgestellt, Kantone höchstens acht weitere Feiertage', amtlich: true },
    { key: 'secoFeiertage', herausgeber: 'Staatssekretariat für Wirtschaft (SECO)', titel: 'Feiertage in der Schweiz: Anhang zur Wegleitung zum Arbeitsgesetz', datum: 'Stand 12.12.2024', url: 'https://www.seco.admin.ch/dam/de/sd-web/x5LtHPJdNis5/Anhang-Feiertage-Schweiz-Auszug-ArG-ArGV1-5-SECO-SB-2024-DE.pdf', belegt: 'dem Sonntag gleichgestellte Feiertage je Kanton und Gebiet', amtlich: true },
    // Alimente: je Kanton die Quelle aus dem Atlas (alimente.json), in der Tabelle verlinkt.
    ...KANTONE.map((k) => {
      const a = ATLAS_DATEN.alimente[k];
      // Rechtsprüfung 16.11.2026: Wo der Betrag aus der Kopplung folgt, belegt die Quelle die Regel, nicht die Zahl;
      // LexFind ist eine Sammlung, keine amtliche Publikation.
      const abgeleitet = /abgeleitet/i.test(a.notiz || '');
      const lexfind = /lexfind\.ch/.test(a.url);
      return { key: `alimente${k}`, herausgeber: lexfind ? `LexFind (Sammlung der Erlasse), Kanton ${de.cantons[k]}` : `Kanton ${de.cantons[k]}`, titel: `Alimentenbevorschussung: ${a.recht.split(';')[0]}`, datum: `Stand ${a.jahr}`, url: a.url,
        belegt: abgeleitet ? `Kopplung an die höchste AHV-Waisenrente; der Betrag ${a.chf} Fr. ist daraus abgeleitet, nicht im Erlass genannt` : `höchster Vorschuss ${a.chf} Fr. ${a.einheit ? a.einheit.replace(/^pro /, 'pro ') : 'je Kind und Monat'}${a.sicher === false ? '; ob seither angepasst, nicht gesichert' : ''}`, amtlich: !lexfind };
    }),
    // Gesundheit (07.12.2026).
    { key: 'bsvIvStat', herausgeber: 'Bundesamt für Sozialversicherungen', titel: 'Statistik der Invalidenversicherung: Anteil der IV-Rentenbezüger/innen an der versicherten Bevölkerung nach Kanton, Dezember 2025; IV-Statistik 2025', datum: 'Datensatz abgerufen 07.12.2026', url: 'https://www.bsv.admin.ch/de/statistik-iv', belegt: 'Quote je Kanton, Schweiz 4,17 %, Definition der versicherten Bevölkerung (ständige Wohnbevölkerung bis AHV-Alter, Vorjahreswerte), Zunahme mit dem Alter', amtlich: true },
    { key: 'efind', herausgeber: 'Bundesamt für Gesundheit', titel: 'EFIND 2024: Leistungen je versicherte Person nach Kanton, Alter, Geschlecht, Tabelle 1.1', datum: 'Stichtag 30.04.2025', url: 'https://www.bag.admin.ch/dam/de/sd-web/Rf0wOvVWkGNj/EFIND2024_d_Kosten_pro_Versicherte_nach_Kanton_Alter_Geschlecht_Spitalaufenthalt_PCGs.pdf', belegt: 'Bruttoleistungen je versicherte Person nach Wohnkanton und für die Schweiz', amtlich: true },
    ...TPW_BELEGT.map((k) => ({ key: `tpw${k}`, herausgeber: TPW_HERAUSGEBER[k] || (TAXPUNKTWERT_QUELLEN[k].art === 'tarifpartner' ? `Ärztegesellschaft, Kanton ${de.cantons[k]} (Tarifpartner, keine Behörde)` : `Kanton ${de.cantons[k]}`), titel: `Taxpunktwert für ärztliche Leistungen 2026, Kanton ${de.cantons[k]}`, datum: TAXPUNKTWERT_QUELLEN[k].stand ? `Stand ${TAXPUNKTWERT_QUELLEN[k].stand}` : `Datenstand Maloja ${TAXPUNKTWERT_DATA_VERSION.split('-').reverse().join('.')}`, url: TAXPUNKTWERT_QUELLEN[k].url, belegt: `${tpw(TAXPUNKTWERT[k])} Fr. je Taxpunkt${tpwGruppe(k) ? `, ${tpwGruppe(k)}` : ''}`, amtlich: TAXPUNKTWERT_QUELLEN[k].art !== 'tarifpartner' })),
    { key: 'kvg', herausgeber: 'Bundeskanzlei (Fedlex), SR 832.10', titel: 'Bundesgesetz über die Krankenversicherung (KVG), Art. 43, 46, 47 und 49a', datum: 'Fassung vom 1.7.2026, am Volltext gelesen 07.12.2026', url: 'https://www.fedlex.admin.ch/eli/cc/1995/1328_1328_1328/de', belegt: 'Tarifstruktur für die ganze Schweiz, Tarifverträge, Genehmigung und Festsetzung durch die Kantonsregierung; Kantonsanteil am Spital, den der Kanton dem Spital zahlt', amtlich: true },
    { key: 'swissCancerScreening', herausgeber: 'Swiss Cancer Screening (Dachverband der kantonalen Krebs-Früherkennungsprogramme, keine Behörde)', titel: 'Angebote in Ihrem Kanton: Früherkennungsprogramme Brustkrebs', datum: `Stand ${MAMMO_GEO_STAND}`, url: MAMMO_GEO_URL, belegt: 'Kantone mit organisiertem Programm', amtlich: false },
    { key: 'swissCancerScreeningTeilnahme', herausgeber: 'Swiss Cancer Screening (Dachverband der kantonalen Krebs-Früherkennungsprogramme, keine Behörde)', titel: 'Früherkennung Brustkrebs: Teilnahme', datum: 'abgerufen 21.12.2026', url: 'https://www.swisscancerscreening.ch/de/krebs-frueherkennung/brust/teilnahme', belegt: 'Frauen zwischen 50 und 69/74 Jahren; nach unauffälligem Befund nach 2 Jahren erneut eine Einladung', amtlich: false },
    // Behörden (10.12.2026).
    { key: 'bfsStatpop', herausgeber: 'Bundesamt für Statistik (BFS)', titel: 'Statistik der Bevölkerung und der Haushalte (STATPOP): ständige Wohnbevölkerung nach Kanton und Staatsangehörigkeit (Kategorie), Tabelle px-x-0102010000_101', datum: 'Jahre 2024 und 2025, abgerufen 10.12.2026', url: 'https://www.pxweb.bfs.admin.ch/pxweb/de/px-x-0102010000_101/-/px-x-0102010000_101.px/', belegt: 'ständige Wohnbevölkerung und davon ohne Schweizer Pass je Kanton, Ende 2024 und Ende 2025', amtlich: true },
    { key: 'semAuslaender', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Ausländerstatistik Oktober 2026, Tabelle 2-10: Bestand nach Kanton und Ausländergruppe', datum: 'Stand 31.10.2026', url: 'https://www.sem.admin.ch/dam/de/sd-web/Dq9Osjr0d87N/2-10-best-tot-kat-2026-10-d.xlsx', belegt: 'ständige ausländische Wohnbevölkerung und davon mit Niederlassungsbewilligung C je Kanton', amtlich: true },
    { key: 'semEinbuergerung', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Einbürgerungen vom 1.1.2025 bis 31.12.2025 nach Kanton', datum: 'Jahr 2025', url: 'https://www.sem.admin.ch/dam/de/sd-web/ylaWut7yqOvn/einbuergerungen-kanton.xlsx', belegt: 'Einbürgerungen je Kanton, davon von Personen mit Wohnsitz in der Schweiz; ohne Einbürgerungen durch Feststellung oder Adoption', amtlich: true },
    { key: 'semAsyl', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Asylstatistik Oktober 2026, Tabelle 6-20: Bestand im Asylprozess mit Erwerb nach Kanton', datum: 'Stand 31.10.2026', url: 'https://www.sem.admin.ch/dam/de/sd-web/3XIaAvWOLLco/6-20-best-asylprozess-erwerb-2026-10-d.xlsx', belegt: 'Erwerbstätigenquote der 18- bis 64-Jährigen mit Ausweis F, mit vorläufig aufgenommenen Flüchtlingen, ohne Status S', amtlich: true },
    { key: 'swissmaps', herausgeber: 'Interactive Things, swiss-maps 4.5.0', titel: 'swiss-maps: Geodaten der Schweiz als TopoJSON', datum: 'Version 4.5.0, BSD-3-Clause', url: 'https://github.com/interactivethings/swiss-maps', belegt: 'Aufbereitung der BFS-Grenzen, für diese Karten zusätzlich vereinfacht', amtlich: false },
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Alle Zahlen stammen aus diesen Quellen; steht eine Karte auch auf der Seite «Kantone im Vergleich», sind es dort dieselben Zahlen.',
  eigeneRechnungen: [
    'Stufen: Die 26 Kantone sind nach ihrer Zahl sortiert und in vier etwa gleich grosse Gruppen geteilt. Kantone mit gleichem Wert stehen in derselben Stufe. Die Stufen sind für jede Karte neu gerechnet und lassen sich zwischen den Karten nicht vergleichen.',
    ...KANTONE_IM_VERGLEICH.eigeneRechnungen.slice(0, 1),
  ],
  // Belegstellen der Karte stehen in der Legende jeder Abbildung, ausser der
  // Kartengrundlage: die gehört zu allen Karten und steht im ersten Abschnitt.
  stilZusatz: `
    /* ─── Kantonsatlas: je Karte die Frucht ihres Lebensbereichs, vier Stufen ─── */
    /* :root trägt die Heidelbeere als Grundwert; jede Karte setzt ihre Frucht (KARTEN_FRUCHT). */
    :root{ ${cssStufen(STUFEN_FARBEN.heidelbeere.hell)} }
${FRUCHT_CSS_HELL}
    /* Lesart folgt dem Modus: im dunklen Modus ist die höchste Stufe die hellste. Versteckt per display,
       damit Vorlese-Programme jeden Satz genau einmal lesen (Befund 09.11.2026, aus der App-Karte #780). */
    .nur-dunkel{ display:none }
    @media (prefers-color-scheme: dark){ .nur-hell{ display:none } .nur-dunkel{ display:inline } }
    @media (prefers-color-scheme: dark){
      :root{ ${cssStufen(STUFEN_FARBEN.heidelbeere.dunkel)} }
${FRUCHT_CSS_DUNKEL}
    }
    .atlas .abb-bild svg{ max-height:420px }
    .atlas svg use{ stroke:var(--leise); stroke-width:.6 }
    .atlas svg .k1, .atlas-legende i.k1{ fill:var(--k1); background:var(--k1) }
    .atlas svg .k2, .atlas-legende i.k2{ fill:var(--k2); background:var(--k2) }
    .atlas svg .k3, .atlas-legende i.k3{ fill:var(--k3); background:var(--k3) }
    .atlas svg .k4, .atlas-legende i.k4{ fill:var(--k4); background:var(--k4) }
    .atlas svg .see{ fill:var(--k-see); stroke:none }
    /* Gesundheit (07.12.2026): «kein Beleg» als Schraffur, nicht als fünfte Farbe. */
    .atlas svg .k0{ fill:url(#ka-schraffur) }
    .atlas svg .k0-grund{ fill:var(--flaeche) }
    .atlas svg .k0-linie{ stroke:var(--leise); stroke-width:1.6 }
    .atlas-legende i.k0{ background:repeating-linear-gradient(45deg, var(--leise) 0 1.6px, var(--flaeche) 1.6px 5px) }
    .atlas-einheit{ margin:6px 0 0; font-size:13px; color:var(--leise) }
    .atlas-legende{ list-style:none; padding:0; display:flex; flex-wrap:wrap; gap:6px 16px; margin:6px 0 4px; font-size:13px; color:var(--leise); font-variant-numeric:tabular-nums }
    .atlas-legende li{ display:inline-flex; align-items:center; gap:6px }
    .atlas-legende i{ display:inline-block; width:14px; height:14px; border-radius:3px; border:1px solid var(--rand);
      -webkit-print-color-adjust:exact; print-color-adjust:exact }
    /* Karte und Legende behalten zusammen ihre Stufen, sonst zeigte die Legende vier Farben und die Karte eine. */
    @media (forced-colors:active){ .atlas-legende i, .atlas svg{ forced-color-adjust:none } }
    .atlas-werte{ margin:10px 0 0 }
    .atlas-werte summary{ cursor:pointer; color:var(--heidel-text); font-size:15px; padding:10px 0 }
    .befund{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:16px 18px; margin:18px 0 }
    .befund h3{ margin:0 0 10px }
    .befund dl{ display:grid; grid-template-columns:max-content 1fr; gap:6px 14px; font-size:15px }
    .befund dt{ color:var(--leise) } .befund dd{ margin:0 }
    @media (max-width:600px){ .befund dl{ grid-template-columns:1fr } .befund dt{ margin-top:6px } }
    .brillen{ display:grid; grid-template-columns:repeat(auto-fit,minmax(240px,1fr)); gap:12px; margin:14px 0 }
    .brille{ background:var(--flaeche); border:1px solid var(--rand); border-radius:16px; padding:14px 16px; display:grid; gap:8px; align-content:start }
    .brille h3{ margin:0; font-size:17px }
    .brille p{ font-size:15px; color:var(--leise) }
    .brille ul{ list-style:none; padding:0; margin:0; display:flex; flex-wrap:wrap; gap:6px }
    .brille li a{ display:inline-block; padding:4px 10px; border:1px solid var(--rand); border-radius:999px; font-size:14px; color:var(--heidel-text); text-underline-offset:3px }
    .brille li a:hover{ border-color:var(--heidel-text) }
    .brille li a:focus-visible{ outline:2px solid var(--text); outline-offset:2px }
${BRILLEN_CSS}
    .atlas-werte summary:focus-visible{ outline:2px solid var(--text); outline-offset:2px }`,
};

// Die Kartengrundlage wird im ersten Abschnitt belegt, damit sie in der
// Quellenliste eine Rückverweis-Stelle hat.
KANTONSATLAS.abschnitte[0].html += `
        <p class="leise">Kartengrundlage: Kantonsgrenzen und Seen des BFS, Stand 2021, aufbereitet mit swiss-maps und vereinfacht. Spätere Gebietswechsel zwischen Kantonen sind nicht eingezeichnet. [[q:karte]] [[q:swissmaps]]</p>`;
