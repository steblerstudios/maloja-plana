// Vorbereitungsblatt Hilflosenentschädigung — eine Beilage zum amtlichen Formular, kein Formular.
//
// Entscheid Stebler Studios 21.12.2026 (docs/entscheide/weplus-luecken-2026-12.md): Maloja füllt keine amtlichen
// PDFs aus. Es ordnet, was schon in Maloja steht; die Person überträgt es ins amtliche Formular, reicht es
// selbst ein und kann dieses Blatt beilegen. Erzeugt wird alles hier auf dem Gerät, nichts wird gesendet.
// Grundlage und Quellen: docs/entscheide/he-vorbereitungsblatt-2026-12.md (gelesen 21.12.2026).
//
// Stehende Regeln (jede hat einen Test, data/__tests__/heVorbereitungsblatt.test.js):
//   · Nichts erfunden: fehlt eine Angabe, bleibt eine leere Linie. Keine Bankangaben.
//   · Für eine andere Person (oder ein Kind) kommen Name, Adresse und Ärztinnen/Ärzte NICHT aus dem eigenen
//     Profil — das wären die falschen Angaben. Beim Kind stehen die eigenen Angaben unter «Eltern».
//   · Die Themen zur Hilfe im Alltag folgen der Reihenfolge der amtlichen Formulare 009.002 / 001.004 /
//     001.005; der Formulartext ist nicht übernommen, nur die Gliederung (eigene Worte).
//   · Grad und Betrag stehen nur auf dem Begleitblatt («nur für Sie»), nicht auf der Beilage: den Grad legt
//     die IV-Stelle fest (AHVG Art. 43bis Abs. 5, IVV Art. 37). Der Betrag ist eine Schätzung mit Jahr.
//   · Das Blatt liest nur. Es schreibt nichts in den Speicher (auch nicht im Beispiel).

import { escapeHtml as esc } from '../utils/helpers.js';
import { druckSeite, druckFeld, leer, datumCH } from './patientenverfuegung.js';
import { mitEchtenBetraegen, betragEcht } from '../utils/geld.js';
import { zivilstandLabel } from '../utils/zivilstand.js';
import { berechneHilflosenentschaedigung } from './hilflosenentschaedigung.js';

// Amtliche Formulare (Liste ahv-iv.ch, gelesen 21.12.2026). /p/<nr>.<d|f|i> führt aufs Online-Formular.
export const HE_FORMULAR = Object.freeze({ ahv: '009.002', iv: '001.004', kind: '001.005' });
const FORMULAR_SPRACHE = { de: 'd', fr: 'f', it: 'i' }; // en und rm: deutsche Fassung (keine eigene)
export const formularLink = (person, lang) => 'https://www.ahv-iv.ch/p/' + HE_FORMULAR[person] + '.' + (FORMULAR_SPRACHE[lang] || 'd');

// Reihenfolge wie in Abschnitt «Angaben zur Hilflosigkeit» aller drei Formulare.
export const VERRICHTUNGEN = Object.freeze(['ankleiden', 'aufstehen', 'essen', 'koerperpflege', 'notdurft', 'fortbewegung']);
// Danach, je Formular (009.002: 4.2–4.6 · 001.004: 4.2–4.5 · 001.005: 5.3–5.5).
const WEITERE = { ahv: ['pflege', 'ueberwachung', 'bett', 'hilfsmittel'], iv: ['pflege', 'ueberwachung', 'bett', 'hilfsmittel'], kind: ['pflege', 'ueberwachung', 'hilfsmittel'] };
// Nur 001.004, Abschnitt 5: lebenspraktische Begleitung, Erwachsene zu Hause.
const BEGLEITUNG = ['wohnen', 'aussen', 'isolation', 'fachstelle'];

const PERSONEN = ['iv', 'ahv', 'kind'];
const txt = (v) => (leer(v) ? '' : String(v).trim());

/**
 * Was aufs Blatt kommt — ohne HTML, damit es testbar ist.
 * @param {Object} p
 * @param {Object} p.daten        Profil (data)
 * @param {Object} p.rechner      { person: 'iv'|'ahv'|'kind', wohnen, grad, besitzstandIV, intensivStunden }
 * @param {'ich'|'andere'} p.fuer Für wen das Blatt ist; beim Kind immer das Kind
 * @param {Function} p.t
 */
export function heBlatt({ daten, rechner = {}, fuer = 'ich', t, stichtag }) {
  const person = PERSONEN.includes(rechner.person) ? rechner.person : 'iv';
  const kind = person === 'kind';
  const eigene = !kind && fuer === 'ich';
  const b = daten?.basis || {};
  const w = daten?.wohnen || {};
  const n = daten?.notfall || {};

  const ich = {
    name: [b.firstName, b.middleName, b.lastName].map(txt).filter(Boolean).join(' '),
    geburt: datumCH(b.dateOfBirth) || '',
    ahv: txt(b.ahv),
    zivilstand: zivilstandLabel(b.maritalStatus, t) || '',
    adresse: [txt(w.address), [txt(w.postalCode), txt(w.city)].filter(Boolean).join(' ')].filter(Boolean).join(', '),
    telefon: txt(b.phone),
  };
  const leerePerson = { name: '', geburt: '', ahv: '', zivilstand: '', adresse: '', telefon: '' };

  const aerzte = eigene
    ? (Array.isArray(n.doctorsList) ? n.doctorsList : [])
      .filter((x) => x && txt(x.name))
      .map((x) => ({
        name: txt(x.name),
        fach: x.specialty ? (t('doctors.specialties.' + x.specialty) || '') : '',
        telefon: txt(x.phone),
        adresse: txt(x.adresse),
      }))
    : [];
  // Altes Einzelfeld als Rückfall (utils/hausarzt.js), nur wenn die Liste leer ist.
  if (eigene && !aerzte.length && txt(n.doctor)) {
    aerzte.push({ name: txt(n.doctor), fach: t('doctors.specialties.hausarzt'), telefon: txt(n.doctorPhone), adresse: '' });
  }

  const r = berechneHilflosenentschaedigung({
    traeger: person === 'ahv' ? 'ahv' : 'iv', grad: rechner.grad ?? null, wohnen: rechner.wohnen || 'zuhause',
    minderjaehrig: kind, besitzstandIV: !!rechner.besitzstandIV, intensivStunden: rechner.intensivStunden || 0, stichtag,
  });

  return {
    person,
    formular: HE_FORMULAR[person],
    angaben: eigene ? ich : leerePerson,
    eltern: kind ? ich : null,
    krankenkasse: eigene ? txt(daten?.versicherungen?.kkInsurer) : '',
    aerzte,
    verrichtungen: VERRICHTUNGEN,
    weitere: WEITERE[person],
    begleitung: person === 'iv' && (rechner.wohnen || 'zuhause') === 'zuhause' ? BEGLEITUNG : [],
    rechnung: r,
    wohnen: r.wohnen,
    grad: r.grad || null,
  };
}

// Schätzung fürs Begleitblatt: nur ein Betrag, wenn der Rechner einen hat; sonst Spanne oder der Grund, warum es
// keinen gibt — dieselben Sätze wie im Rechner. Dazu wie im Rechner, ob die Werte gerechnet (2027: aus den neuen
// Renten, keine amtliche Tabelle) oder noch nicht nachgeführt sind (swiss-precision-pruefer 21.12.2026).
const GRUND_SATZ = { minderjaehrig_heim: 'hilflos.kindHeim', besitzstand_klaeren: 'hilflos.besitzstandKlaeren', ahv_leicht_heim: 'hilflos.ahvLeichtHeim' };
function schaetzungSaetze(r, t) {
  let satz = '';
  if (r.anspruch && r.totalMonat) satz = t('heBlatt.begleit.schaetzung', { betrag: betragEcht(r.totalMonat), jahr: r.jahr });
  else if (r.grund === 'grad_offen' && r.spanne) satz = t('heBlatt.begleit.spanne', { min: betragEcht(r.spanne.min), max: betragEcht(r.spanne.max), jahr: r.jahr });
  else if (GRUND_SATZ[r.grund]) return [t(GRUND_SATZ[r.grund])];
  if (!satz) return [];
  return [satz, r.gerechnet ? t('hilflos.gerechnetNote', { jahr: r.jahr }) : '', r.belegt === false ? t('hilflos.nichtNachgefuehrt') : ''];
}

const linien = (anzahl) => '<div class="he-linien">' + '<span></span>'.repeat(anzahl) + '</div>';
// Ankreuzfeld als gezeichnetes Kästchen, nicht als Zeichen ☐ (Glyphen-Wächter, docs/ICON_KONVENTION.md).
const kaestchen = (label) => `<span class="he-box"><span class="he-kasten" aria-hidden="true"></span>${esc(label)}</span>`;

// Hilfe im Alltag als nummerierte Karten (Variante C, Stebler Studios 21.12.2026 im Auswahl-Dialog; A Liste und B Tabelle
// verworfen: die Tabelle lief am Handy über den Rand). Je Verrichtung: ja/nein, welche Hilfe, seit wann, wie oft —
// die Angaben, nach denen die Formulare fragen.
function verrichtungenHtml(blatt, t) {
  const ja = t('heBlatt.ja');
  const nein = t('heBlatt.nein');
  return blatt.verrichtungen.map((v, i) => `<div class="he-karte"><div class="he-karte-kopf"><span class="he-nr">${i + 1}</span>${esc(t('heBlatt.verrichtung.' + v))}<span class="he-rechts">${kaestchen(ja)} ${kaestchen(nein)}</span></div>
<div class="he-zeile"><em>${esc(t('heBlatt.spalte.welche'))}</em>${linien(2)}</div>
<div class="he-paar"><div class="he-zeile"><em>${esc(t('heBlatt.spalte.seit'))}</em>${linien(1)}</div><div class="he-zeile"><em>${esc(t('heBlatt.spalte.wieOft'))}</em>${linien(1)}</div></div></div>`).join('\n');
}

function heBlattHtmlRoh({ daten, rechner, fuer, t, lang = 'de', heute = new Date() }) {
  // Beträge gelten am Tag des Drucks — dasselbe Datum wie «Erstellt am».
  const blatt = heBlatt({ daten, rechner, fuer, t, stichtag: heute });
  const p = blatt.person;
  const formularName = t('heBlatt.formular.' + p);
  const link = formularLink(p, lang);
  const ja = t('heBlatt.ja');
  const nein = t('heBlatt.nein');
  // Ortszeit, nicht UTC: zwischen Mitternacht und zwei Uhr stünde sonst der Vortag (toISOString).
  const datum = [String(heute.getDate()).padStart(2, '0'), String(heute.getMonth() + 1).padStart(2, '0'), heute.getFullYear()].join('.');

  const personFelder = (a) => [
    druckFeld(t('heBlatt.feld.name'), a.name),
    druckFeld(t('heBlatt.feld.geburt'), a.geburt),
    druckFeld(t('heBlatt.feld.ahv'), a.ahv),
    druckFeld(t('heBlatt.feld.zivilstand'), a.zivilstand),
    druckFeld(t('heBlatt.feld.adresse'), a.adresse),
  ].join('\n');

  const aerzte = (blatt.aerzte.length
    ? blatt.aerzte.map((x) => `<div class="he-arzt"><strong>${esc(x.name)}</strong>${x.fach ? ' · ' + esc(x.fach) : ''}${x.telefon ? ' · ' + esc(x.telefon) : ''}${x.adresse ? '<br>' + esc(x.adresse) : ''}<div class="he-zeile"><em>${esc(t('heBlatt.feld.wofuerSeit'))}</em>${linien(1)}</div></div>`).join('')
    : '')
    + `<div class="he-arzt"><div class="he-zeile"><em>${esc(t('heBlatt.feld.weitereAerzte'))}</em>${linien(2)}</div></div>`;

  const allgemein = p === 'ahv'
    ? [druckFeld(t('heBlatt.feld.ausgleichskasse'), ''), druckFeld(t('heBlatt.feld.krankenkasse'), blatt.krankenkasse),
      `<p>${esc(t('heBlatt.feld.el'))} ${kaestchen(ja)} ${kaestchen(nein)}</p>`, `<p>${esc(t('heBlatt.feld.heBisher'))} ${kaestchen(ja)} ${kaestchen(nein)}</p>`].join('\n')
    : p === 'kind'
      ? [`<p>${esc(t('heBlatt.feld.frueher'))} ${kaestchen(ja)} ${kaestchen(nein)}</p>`, druckFeld(t('heBlatt.feld.schule'), '')].join('\n')
      : `<p>${esc(t('heBlatt.feld.frueher'))} ${kaestchen(ja)} ${kaestchen(nein)}</p>`;

  const weitere = blatt.weitere.map((k) => `<div class="he-punkt"><div class="he-punkt-kopf">${esc(t('heBlatt.weitere.' + k))} ${kaestchen(ja)} ${kaestchen(nein)}</div>${linien(1)}</div>`).join('\n');
  const begleitung = blatt.begleitung.length
    ? `<section><h2>${esc(t('heBlatt.abschnitt.begleitung'))}</h2><p class="he-klein">${esc(t('heBlatt.begleitungHinweis'))}</p>`
      + blatt.begleitung.map((k) => `<div class="he-punkt"><div class="he-punkt-kopf">${esc(t('heBlatt.begleitung.' + k))} ${kaestchen(ja)} ${kaestchen(nein)}</div>${linien(1)}</div>`).join('\n') + '</section>'
    : '';

  const koerper = `<div class="pv-blatt">
<p class="he-oben">${esc(t('heBlatt.untertitel'))}</p>
<h1>${esc(t('heBlatt.titel'))}</h1>
<p class="he-klein">${esc(t('heBlatt.erstellt', { datum }))}</p>
<div class="he-vorgehen">
<strong>${esc(t('heBlatt.vorgehen.titel'))}</strong>
<ol>
<li>${esc(t('heBlatt.vorgehen.formular', { formular: formularName }))}<br><span class="he-link">${esc(link)}</span></li>
<li>${esc(t('heBlatt.vorgehen.uebertragen'))}</li>
<li>${esc(t('heBlatt.vorgehen.einreichen'))} ${esc(t(p === 'ahv' ? 'heBlatt.wohin.ahv' : 'heBlatt.wohin.iv'))}</li>
</ol>
<p class="he-klein">${esc(t(p === 'ahv' ? 'heBlatt.frist.ahv' : 'heBlatt.frist.iv'))}</p>
</div>
<section><h2>${esc(t(p === 'kind' ? 'heBlatt.abschnitt.kind' : 'heBlatt.abschnitt.person'))}</h2>
${personFelder(blatt.angaben)}
</section>
${blatt.eltern ? `<section><h2>${esc(t('heBlatt.abschnitt.eltern'))}</h2>${personFelder(blatt.eltern)}${druckFeld(t('heBlatt.feld.telefon'), blatt.eltern.telefon)}
<p class="he-unter">${esc(t('heBlatt.feld.zweiterElternteil'))}</p>${personFelder({ name: '', geburt: '', ahv: '', zivilstand: '', adresse: '' })}${druckFeld(t('heBlatt.feld.telefon'), '')}</section>` : ''}
<section><h2>${esc(t('heBlatt.abschnitt.allgemein'))}</h2>
${allgemein}
</section>
<section><h2>${esc(t('heBlatt.abschnitt.gesundheit'))}</h2>
${druckFeld(t('heBlatt.feld.seit'), '')}
<p>${esc(t('heBlatt.feld.ursache'))} ${kaestchen(t('heBlatt.ursache.krankheit'))} ${kaestchen(t('heBlatt.ursache.unfall'))} ${kaestchen(t('heBlatt.ursache.anderes'))}</p>
<p class="he-unter">${esc(t('heBlatt.aerzteTitel'))}</p>
${aerzte}
</section>
<section><h2>${esc(t('heBlatt.abschnitt.alltag'))}</h2>
<p class="he-klein">${esc(t('heBlatt.alltagHinweis'))}</p>
${verrichtungenHtml(blatt, t)}
${weitere}
</section>
${begleitung}
<section><h2>${esc(t('heBlatt.abschnitt.hilfe'))}</h2>
<p class="he-klein">${esc(t('heBlatt.hilfeHinweis'))}</p>
${linien(3)}
</section>
</div>`;

  const r = blatt.rechnung;
  const begleitPunkte = [
    t('heBlatt.begleit.nichtBeilegen'),
    t('heBlatt.begleit.angaben', {
      wer: t('hilflos.wer.' + p),
      wohnen: t('hilflos.wohnen.' + blatt.wohnen),
      grad: blatt.grad ? t('hilflos.grad.' + blatt.grad) : t('hilflos.grad.offen'),
    }),
    ...schaetzungSaetze(r, t),
    t('heBlatt.begleit.gradIvStelle'),
    t('heBlatt.begleit.wer'),
    t('heBlatt.begleit.lokal'),
    t('heBlatt.begleit.keineBeratung'),
  ];

  return druckSeite({
    lang, titel: t('heBlatt.titel'), koerper, begleitTitel: t('heBlatt.begleit.titel'), begleitPunkte, druckLabel: t('heBlatt.drucken'),
    zusatzCss: `  .he-oben { font-family: -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 9.5pt; letter-spacing: .04em; text-transform: uppercase; color: #1C1A17; font-weight: 600; }
  .he-klein { font-size: 10pt; color: #6B6560; }
  .he-unter { margin-top: 10px; font-weight: bold; }
  .he-vorgehen { border: 1px solid #DDD8D0; background: #FAF8F5; border-radius: 6px; padding: 10px 14px; margin: 14px 0 6px; font-family: -apple-system, 'Segoe UI', Arial, sans-serif; font-size: 10.5pt; }
  .he-vorgehen ol { margin: 6px 0 6px 18px; }
  .he-link { font-size: 9.5pt; word-break: break-all; }
  .he-box { white-space: nowrap; margin-left: 10px; font-size: 11pt; }
  .he-kasten { display: inline-block; width: 11px; height: 11px; border: 1px solid #1C1A17; margin-right: 5px; vertical-align: -1px; }
  .he-linien span { display: block; border-bottom: 1px solid #C9C3BA; height: 26px; }
  .he-zeile em { font-style: normal; font-size: 9.5pt; color: #6B6560; display: block; margin-top: 4px; }
  .he-punkt { margin: 10px 0 12px; break-inside: avoid; }
  .he-punkt-kopf { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 4px; }
  .he-arzt { margin: 6px 0 8px; break-inside: avoid; }
  .he-karte { border: 1px solid #DDD8D0; border-radius: 8px; padding: 8px 12px 10px; margin: 10px 0; break-inside: avoid; }
  .he-karte-kopf { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; font-weight: bold; }
  .he-nr { display: inline-block; width: 22px; height: 22px; border-radius: 11px; background: #EFEAE3; text-align: center; font-size: 10pt; line-height: 22px; }
  .he-rechts { margin-left: auto; font-weight: normal; }
  .he-paar { display: flex; gap: 16px; } .he-paar > div { flex: 1; }
  @media (max-width: 480px) { .he-paar { display: block; } }`,
  });
}

// Dokument verlässt die App: immer mit echten Beträgen (utils/geld.js, Sichtschutz).
export function heBlattHtml(optionen) {
  return mitEchtenBetraegen(() => heBlattHtmlRoh(optionen));
}
