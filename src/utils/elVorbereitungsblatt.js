// Vorbereitungsblatt EL (Punkt A, docs/entscheide/weplus-luecken-2026-12.md, Entscheid 21.12.2026).
//
// Maloja füllt kein amtliches Formular aus. Es ordnet, was schon in Maloja steht, auf ein eigenes
// Blatt: Die Person überträgt es ins Formular ihres Kantons, legt die Belege bei und unterschreibt
// selbst. Darum:
//   - Werte nur so, wie sie eingetragen sind. Keine Summe, keine Umrechnung, kein Betrag einer EL,
//     keine Anspruchsrechnung (Regel vom 03.11.2026 in checkELEligibility).
//   - Was fehlt, bleibt eine leere Linie zum Ausfüllen von Hand — nie eine 0.
//   - Das Blatt schreibt nichts: kein Speicher, kein Netz. Es liest `data` und gibt HTML zurück.
//     Der Beispiel-Modus kann damit nie in den echten Speicher schreiben.
//
// Belegliste: nur Belege, die in den amtlichen Listen von BE, JU und VD vorkommen
// (docs/sources/el-stellen-kantone-2026.md), je nach Lage gezeigt; das Formular der Stelle ist
// massgebend und sagt das auch.

import { getFullName } from '../config/constants.js';
import { escapeHtml as esc } from './helpers.js';
import { betragEcht, mitEchtenBetraegen } from './geld.js';
import { htmlSprache } from './htmlSprache.js';
import { feldNameOhneEinheit } from './feldName.js';
import { elStelleFuer, EL_STELLEN_QUELLEN } from '../data/elStellen.js';

const DRUCK = {
  tinte: '#1C1A17', papier: '#F5F2EE', blatt: '#fff', rand: '#DDD8D0', linie: '#EAE5DD',
  zeile: '#F0EDE8', grau: '#6B6560', hell: '#A89F94', sand: '#B8956A', aufSand: '#2A2620',
};

const leer = (v) => v == null || String(v).trim() === '';

const datum = (v) => {
  if (leer(v)) return '';
  const p = String(v).split('-');
  return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : String(v);
};

// Betrag genau wie eingetragen, mit Rappen, wenn welche erfasst sind (Qualitätsprüfung 21.12.2026: vorher
// gerundet). 0 und leer bleiben eine Linie. Was sich nicht als Zahl lesen lässt («1'000»), steht wörtlich da,
// statt still zu verschwinden.
const franken = (v) => {
  if (leer(v)) return '';
  const n = Number(v);
  if (!Number.isFinite(n)) return String(v).trim();
  if (n <= 0) return '';
  return betragEcht(n, { stellen: Number.isInteger(n) ? 0 : 2 });
};

// Feldname wie im Kapitel, ohne «CHF» (feldName.js). Selects tragen ihn unter `.label`, andere Felder direkt.
const feldLabel = (t, kapitel, k) => {
  const pfad = 'chapters.' + kapitel + '.fields.' + k;
  const mitLabel = t(pfad + '.label');
  const roh = mitLabel && mitLabel !== pfad + '.label' ? mitLabel : t(pfad);
  return feldNameOhneEinheit(typeof roh === 'string' ? roh : '', 'currency');
};
// Auswahl als Text. Ein Wert, den es nicht (mehr) gibt, wird eine leere Linie, nie der rohe Schlüssel.
const option = (t, kapitel, k, v, sel = k) => {
  if (leer(v)) return '';
  const pfad = 'chapters.' + kapitel + '.fields.' + sel + '.options.' + v;
  const text = t(pfad);
  return typeof text === 'string' && text && text !== pfad ? text : '';
};

// Eine Zeile: Beschriftung + Wert (leer = Linie im Blatt).
const zeile = (label, wert, zusatz = '') => ({ label, wert: wert || '', zusatz: wert ? zusatz : '' });

export function elBlattAbschnitte(data, t) {
  const b = data?.basis || {};
  const w = data?.wohnen || {};
  const f = data?.finanzen || {};
  const v = data?.versicherungen || {};
  const proMonat = t('elBlatt.proMonat');
  const haushalt = b.household || {};
  const kinder = Array.isArray(haushalt.children) ? haushalt.children.length : null;

  const lohnArt = f.incomeType === 'netto' || f.incomeType === 'brutto' ? t('elBlatt.' + f.incomeType) : '';

  const abschnitte = [
    { key: 'person', titel: t('elBlatt.abschnitt.person'), zeilen: [
      zeile(t('elBlatt.name'), getFullName(b)),
      zeile(feldLabel(t, 'basis', 'dateOfBirth'), datum(b.dateOfBirth)),
      zeile(feldLabel(t, 'basis', 'ahv'), b.ahv),
      // Konkubinat ist kein Zivilstand im Sinn des Formulars (Fachprüfung 21.12.2026): dann eine Linie.
      zeile(feldLabel(t, 'basis', 'maritalStatus'), b.maritalStatus === 'cohabiting' ? '' : option(t, 'basis', 'maritalStatus', b.maritalStatus)),
      zeile(feldLabel(t, 'basis', 'nationality'), option(t, 'basis', 'nationality', b.nationality)),
      zeile(feldLabel(t, 'basis', 'phone'), b.phone),
    ] },
    { key: 'adresse', titel: t('elBlatt.abschnitt.adresse'), zeilen: [
      zeile(feldLabel(t, 'wohnen', 'address'), w.address),
      zeile(t('elBlatt.plzOrt'), [w.postalCode, w.city].filter((x) => !leer(x)).join(' ')),
      zeile(t('elBlatt.wohnkanton'), b.canton ? t('cantons.' + b.canton) : ''),
      zeile(t('elBlatt.erwachseneImHaushalt'), haushalt.adults ? String(haushalt.adults) : ''),
      zeile(t('elBlatt.kinderImHaushalt'), kinder ? String(kinder) : ''),
    ] },
    { key: 'renten', titel: t('elBlatt.abschnitt.renten'), zeilen: [
      zeile(feldLabel(t, 'finanzen', 'ahvRente'), franken(f.ahvRente)),
      zeile(feldLabel(t, 'finanzen', 'ivRente'), franken(f.ivRente)),
      zeile(feldLabel(t, 'finanzen', 'bvgRente'), franken(f.bvgRente)),
      zeile(feldLabel(t, 'finanzen', 'ivBezug'), option(t, 'finanzen', 'ivBezug', f.ivBezug)),
    ] },
    { key: 'einkommen', titel: t('elBlatt.abschnitt.einkommen'), zeilen: [
      zeile(feldLabel(t, 'finanzen', 'monthlyIncome'), franken(f.monthlyIncome), lohnArt),
      zeile(feldLabel(t, 'finanzen', 'sideIncome'), franken(f.sideIncome)),
      zeile(feldLabel(t, 'finanzen', 'familienzulagen'), franken(f.familienzulagen)),
      zeile(feldLabel(t, 'finanzen', 'alimenteReceived'), franken(f.alimenteReceived)),
    ] },
    { key: 'vermoegen', titel: t('elBlatt.abschnitt.vermoegen'), hinweis: t('elBlatt.stichtag'), zeilen: [
      zeile(feldLabel(t, 'finanzen', 'savingsAccount'), franken(f.savingsAccount)),
      zeile(feldLabel(t, 'finanzen', 'securitiesValue'), franken(f.securitiesValue)),
      zeile(feldLabel(t, 'finanzen', 'otherAssets'), franken(f.otherAssets)),
      zeile(feldLabel(t, 'finanzen', 'pension3aBalance'), franken(f.pension3aBalance)),
      zeile(feldLabel(t, 'finanzen', 'pension3bBalance'), franken(f.pension3bBalance)),
      zeile(feldLabel(t, 'wohnen', 'propertyValue'), franken(w.propertyValue), t('elBlatt.steuerwert')),
    ] },
    { key: 'wohnen', titel: t('elBlatt.abschnitt.wohnen'), zeilen: [
      zeile(feldLabel(t, 'wohnen', 'rentAmount'), franken(w.rentAmount), proMonat),
      zeile(feldLabel(t, 'wohnen', 'utilities'), franken(w.utilities), proMonat),
      zeile(feldLabel(t, 'wohnen', 'rooms'), w.rooms),
      zeile(feldLabel(t, 'versicherungen', 'kkInsurer'), v.kkInsurer),
      zeile(feldLabel(t, 'versicherungen', 'kkPremium'), franken(v.kkPremium)),
    ] },
  ];
  return abschnitte;
}

// Belege je Lage. Reihenfolge wie in den amtlichen Listen: Renten, Einkommen, Vermögen, Ausgaben, Übriges.
export function elBelege(data) {
  const b = data?.basis || {};
  const w = data?.wohnen || {};
  const f = data?.finanzen || {};
  const hatLohn = Number(f.monthlyIncome) > 0 || Number(f.sideIncome) > 0;
  const eigentum = Number(w.propertyValue) > 0 || Number(w.mortgagePayment) > 0 || ['fixedRate', 'variable'].includes(w.mortgageStatus);
  const auslaendisch = !leer(b.nationality) && b.nationality !== 'swiss';
  return [
    'renten',
    hatLohn && 'lohn',
    'konten',
    'vorsorge',
    'krankenkasse',
    !eigentum && 'miete',
    eigentum && 'eigentum',
    'steuern',
    auslaendisch && 'bewilligung',
  ].filter(Boolean);
}

// Alles, was das Blatt braucht, an einem Ort (auch für die Vorschau am Bildschirm).
export function elBlattInhalt(data, t) {
  const b = data?.basis || {};
  const stelle = b.canton ? elStelleFuer(b.canton, data?.wohnen?.city) : null;
  return {
    name: getFullName(b),
    stelle,
    abschnitte: elBlattAbschnitte(data, t),
    belege: elBelege(data),
  };
}

const linkZeile = (url, text) => `<a href="${esc(url)}" rel="noopener noreferrer">${esc(text)}</a><div class="el-url">${esc(url)}</div>`;

function stelleHtml(stelle, t, lang) {
  if (!stelle) {
    return `<p>${esc(t('elBlatt.stelleOhneKanton'))}</p>
      <p class="el-klein">${linkZeile(EL_STELLEN_QUELLEN.verzeichnis, t('elBlatt.verzeichnis'))}</p>`;
  }
  const teile = [];
  if (stelle.gemeinde) {
    teile.push(`<p class="el-stellenname">${esc(t('elBlatt.stelleGemeinde'))}</p>`);
  } else {
    teile.push(`<p class="el-stellenname">${esc(stelle.name)}</p>`);
    if (stelle.telefon) teile.push(`<p>${esc(t('elBlatt.telefon'))} ${esc(stelle.telefon)}</p>`);
  }
  teile.push(stelle.formular
    ? `<p>${linkZeile(stelle.formular, t('elBlatt.formular'))}</p>`
    : `<p>${linkZeile(stelle.seite, t('elBlatt.seite'))}</p><p class="el-klein">${esc(t('elBlatt.formularNachfragen'))}</p>`);
  if (stelle.einreichen && !stelle.gemeinde) teile.push(`<p class="el-klein">${esc(t('elBlatt.einreichen.' + stelle.einreichen))}</p>`);
  if (stelle.sprache && stelle.sprache !== lang) teile.push(`<p class="el-klein">${esc(t('elBlatt.formularSprache', { sprache: t('elBlatt.sprache.' + stelle.sprache) }))}</p>`);
  return teile.join('\n');
}

// Kästchen nur in der Belegliste (Variante 1, Entscheid 21.12.2026).
function elVorbereitungsblattRoh(data, t, { lang = 'de', heute = new Date() } = {}) {
  const inhalt = elBlattInhalt(data, t);
  const datumHeute = [String(heute.getDate()).padStart(2, '0'), String(heute.getMonth() + 1).padStart(2, '0'), heute.getFullYear()].join('.');
  const kaestchen = '<span class="el-box" aria-hidden="true"></span>';

  const abschnittHtml = inhalt.abschnitte.map((a) => `
    <section class="el-abschnitt">
      <h2>${esc(a.titel)}</h2>
      ${a.hinweis ? `<p class="el-klein">${esc(a.hinweis)}</p>` : ''}
      <table>${a.zeilen.map((z) => `
        <tr>
          <td class="el-label">${esc(z.label)}</td>
          <td class="el-wert">${z.wert ? esc(z.wert) + (z.zusatz ? ` <span class="el-zusatz">${esc(z.zusatz)}</span>` : '') : '<span class="el-linie"></span>'}</td>
        </tr>`).join('')}
      </table>
    </section>`).join('');

  const belegeHtml = `<ul class="el-belege">${inhalt.belege.map((k) => `<li>${kaestchen}${esc(t('elBlatt.beleg.' + k))}</li>`).join('')}</ul>`;

  return `<!DOCTYPE html>
<html lang="${htmlSprache(t)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(t('elBlatt.titel'))}${inhalt.name ? ' — ' + esc(inhalt.name) : ''}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif; font-size: 13px; line-height: 1.6; color: ${DRUCK.tinte}; background: ${DRUCK.papier}; padding: 32px 16px; }
    .el-blatt { max-width: 640px; margin: 0 auto; background: ${DRUCK.blatt}; border: 1px solid ${DRUCK.rand}; border-radius: 8px; padding: 36px 32px; }
    header { margin-bottom: 24px; padding-bottom: 16px; border-bottom: 1px solid ${DRUCK.rand}; }
    h1 { font-size: 20px; font-weight: 600; letter-spacing: 0.2px; margin-bottom: 4px; }
    .el-sub { color: ${DRUCK.grau}; font-size: 13px; }
    .el-datum { color: ${DRUCK.grau}; font-size: 11px; margin-top: 2px; }
    .el-rahmen { background: ${DRUCK.papier}; border-radius: 6px; padding: 14px 16px; margin-bottom: 24px; }
    .el-rahmen h2 { border: none; margin-bottom: 6px; padding: 0; }
    .el-stellenname { font-weight: 600; }
    .el-wichtig { font-weight: 600; margin-bottom: 6px; }
    .el-klein { font-size: 11px; color: ${DRUCK.grau}; line-height: 1.5; margin-top: 4px; }
    .el-url { font-size: 10px; color: ${DRUCK.grau}; overflow-wrap: anywhere; }
    a { color: ${DRUCK.tinte}; }
    .el-abschnitt { margin-bottom: 22px; break-inside: avoid; }
    h2 { font-size: 13px; font-weight: 600; color: ${DRUCK.grau}; letter-spacing: 0.3px; margin-bottom: 8px; padding-bottom: 4px; border-bottom: 1px solid ${DRUCK.linie}; }
    table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    tr { border-bottom: 1px solid ${DRUCK.zeile}; }
    td { padding: 6px 0; vertical-align: bottom; font-size: 12px; }
    .el-label { width: 50%; color: ${DRUCK.grau}; padding-right: 12px; overflow-wrap: anywhere; }
    .el-wert { font-weight: 500; overflow-wrap: anywhere; }
    .el-zusatz { font-weight: 400; color: ${DRUCK.grau}; font-size: 11px; }
    .el-linie { display: block; border-bottom: 1px solid ${DRUCK.grau}; height: 16px; }
    .el-box { display: inline-block; width: 11px; height: 11px; border: 1px solid ${DRUCK.grau}; border-radius: 2px; margin-right: 8px; vertical-align: -1px; }
    .el-belege { list-style: none; }
    .el-belege li { padding: 4px 0; font-size: 12px; }
    footer { margin-top: 28px; padding-top: 14px; border-top: 1px solid ${DRUCK.rand}; font-size: 10px; color: ${DRUCK.grau}; line-height: 1.6; }
    .el-druck { display: block; margin: 24px auto 0; padding: 10px 24px; background: ${DRUCK.sand}; color: ${DRUCK.aufSand}; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 500; }
    @media (max-width: 480px) { body { padding: 12px 8px; } .el-blatt { padding: 24px 16px; } .el-label { width: 46%; } }
    @media print {
      body { background: ${DRUCK.blatt}; padding: 0; }
      @page { margin: 0; size: A4; }
      .el-blatt { border: none; border-radius: 0; max-width: none; padding: 1.8cm; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
      .el-druck { display: none; }
      .el-url { color: ${DRUCK.tinte}; }
    }
  </style>
</head>
<body>
  <div class="el-blatt">
    <header>
      <h1>${esc(t('elBlatt.titel'))}</h1>
      <div class="el-sub">${esc(inhalt.name || t('elBlatt.ohneName'))}</div>
      <div class="el-datum">${esc(t('elBlatt.erstellt', { date: datumHeute }))}</div>
    </header>

    <div class="el-rahmen">
      <p class="el-wichtig">${esc(t('elBlatt.nichtEinreichen'))}</p>
      <p>${esc(t('elBlatt.zweck'))}</p>
      <p class="el-klein">${esc(t('elBlatt.anspruchAb'))}</p>
    </div>

    <section class="el-abschnitt">
      <h2>${esc(t('elBlatt.abschnitt.stelle'))}</h2>
      ${stelleHtml(inhalt.stelle, t, lang)}
    </section>

    ${abschnittHtml}

    <section class="el-abschnitt">
      <h2>${esc(t('elBlatt.abschnitt.belege'))}</h2>
      <p class="el-klein">${esc(t('elBlatt.belegeHinweis'))}</p>
      ${belegeHtml}
    </section>

    <footer>
      ${esc(t('elBlatt.fussRecht'))}<br>
      ${esc(t('elBlatt.fussLokal'))}<br>
      ${esc(t('elBlatt.quellenText'))}
    </footer>

    <button class="el-druck" data-druck onclick="window.print()">${esc(t('elBlatt.drucken'))}</button>
  </div>
</body>
</html>`;
}

// Blatt verlässt die App: immer mit echten Beträgen (utils/geld.js, Sichtschutz).
export function elVorbereitungsblatt(...args) {
  return mitEchtenBetraegen(() => elVorbereitungsblattRoh(...args));
}
