// ─── Dossier Generator ────────────────────────────────────
// Pure functions that produce printable HTML from chapter data.
// No external dependencies. Offline-safe. Browser-native print.
//
// Usage:
//   generateLebensmappe(data, chapters, t, documents) → HTML string
//   getLebensMappePreview(data, chapters, t, documents) → structured data for React preview
//   generateNotfallDossier(data, chapters, t) → HTML string
//   getNotfallDossierPreview(data, chapters, t) → structured data for React preview
//   generateBehoerdenDossier(data, chapters, t, calculations) → HTML string
//   getBehoerdenDossierPreview(data, chapters, t, calculations) → structured data for React preview

import { ipvUnterMindestbetrag } from './config/ipvMindestbetrag.js';
import { getFullName } from './config/constants.js';
import { feldNameOhneEinheit } from './utils/feldName.js';
import { keineKontaktperson, keineMedikamente } from './utils/naGruppen.js';
import { annahmenTexte } from './utils/steuerTexte.js';
import { escapeHtml as esc } from './utils/helpers.js';
import { betragEcht as betrag } from './utils/geld.js'; // Export: immer der wahre Betrag, auch bei Sichtschutz
import { vermoegensFelder, vermoegenSumme } from './utils/unterstuetzungseinheit.js';
import { VFB_KANTON_GELESEN } from './data/vermoegensfreibetragKanton.js';

// Vermögen auf Blatt und im JSON aus denselben gerundeten Zeilen: Mit Rappen wich die Summe sonst um einen Franken
// von den Zeilen ab (F8-G4), und das JSON rundete erst die Summe (F8-G5). Negativ zählt als 0.
const vermoegenGerundet = (finanzen, basis) => vermoegenSumme(vermoegensFelder(finanzen, basis).felder);

// Basis des Freibetrags, eine Fassung für Blatt und JSON (F8-G5).
const freibetragBasisText = (canton, t) => (canton
  ? t('sozialhilfe.assetLimitBasisCanton', { name: t('cantons.' + canton), datum: VFB_KANTON_GELESEN })
  : t('sozialhilfe.assetLimitBasisSkos'));

// 3a erfasst, Geburtsdatum fehlt: Ob sie zählt, weiss die App nicht (SKOS-RL D.3.3 Abs. 3). Der Satz steht, sobald der
// Status von der Vermögensgrenze abhängen kann: Betrag, Freibetrag entscheidet, offen. Blatt und JSON dieselbe Regel.
const saeule3aOhneGeburtsdatum = (data, sozialhilfe) => !vermoegensFelder(data.finanzen, data.basis).mit3a
  && !data.basis?.dateOfBirth && Number(data.finanzen?.pension3aBalance) > 0
  && !!(sozialhilfe.eligible || sozialhilfe.efbEntscheidet || sozialhilfe.anspruchOffen);
import { organListe } from './utils/organspende.js';
import { rentenMonat } from './utils/unterstuetzungseinheit.js';
import { hausarztName, hausarztTelefon } from './utils/hausarzt.js';
import { weitereAerzteAusListe } from './utils/weitereAerzte.js';
import { htmlSprache } from './utils/htmlSprache.js';
import { mitEchtenBetraegen } from './utils/geld.js';
import { gespeicherteHaken } from './utils/behoerdenGaenge.js';


// ─── Druckfarben (K53) ────────────────────────────────────
// Die drei Dossiers laufen als eigenes Dokument in einem Druckfenster (document.write,
// openPrintWindow): dort gibt es weder die CSS-Variablen aus tokens.css noch die
// JS-Paletten der App. Feste Hex-Werte sind darum nötig — aber an EINER Stelle statt
// verstreut über die drei Vorlagen. Warmes Papier-Schema, auch im Dark Mode hell,
// weil gedruckt wird. Werte unverändert übernommen. Nur aufSand ist wertgleich mit
// einem App-Token (palette.onSand); bewusst nicht importiert, weil der Import das
// Hauptbundle um einen Export vergrössert (gemessen 17.09.2026: +9 Byte roh).
const DRUCK = {
  tinte: '#1C1A17',    // Fliesstext
  papier: '#F5F2EE',   // Seitenhintergrund, getönte Felder
  blatt: '#fff',       // Karte, Druckseite
  rand: '#DDD8D0',     // Kartenrand, Kopf- und Fusslinie
  linie: '#EAE5DD',    // Linie unter Abschnittstiteln
  zeile: '#F0EDE8',    // Tabellenzeilen
  grau: '#6B6560',     // Beschriftungen, Sekundärtext, Status «nein»
  hell: '#A89F94',     // Datum, Fussnoten
  sand: '#B8956A',     // Druck-Knopf
  aufSand: '#2A2620',  // Text auf dem Druck-Knopf, = palette.onSand
  gruen: '#5C7150',    // Status «ja» im Behörden-Dossier
};

// ─── Helpers ──────────────────────────────────────────────

// Swiss CHF formatting (matches BudgetSync pattern)
function formatCHF(value) {
  const n = parseFloat(value);
  if (isNaN(n) || n === 0) return '';
  const rounded = Math.round(n);
  return betrag(rounded); // utils/geld.js — eine Quelle
}

// formatCHF gibt bei 0 '' zurück; mit Vor- oder Nachsatz blieb dann «− » bzw. «/Mt.» ohne
// Betrag stehen (Fassung 6, Fix 7). Ohne Betrag bleibt der Wert leer, die Zeile fällt weg.
function mit(vor, wert, nach = '') {
  const b = formatCHF(wert);
  return b ? vor + b + nach : '';
}

// Format date for display (DD.MM.YYYY — Swiss convention)
function formatDate(value) {
  if (!value) return '';
  // Handle YYYY-MM-DD format from date inputs
  const parts = value.split('-');
  if (parts.length === 3) {
    return parts[2] + '.' + parts[1] + '.' + parts[0];
  }
  return value;
}

// Resolve a select field value to its translated label
function resolveSelect(chapters, chapterKey, fieldKey, value) {
  if (!value) return '';
  const chapter = chapters.find(c => c.key === chapterKey);
  if (!chapter) return value;
  const field = chapter.fields.find(f => f.k === fieldKey);
  if (field && field.options) {
    const opt = field.options.find(o => o.value === value);
    return opt ? opt.label : value;
  }
  return value;
}

// Get field label from chapter definition
function fieldLabel(chapters, chapterKey, fieldKey) {
  const chapter = chapters.find(c => c.key === chapterKey);
  if (!chapter) return fieldKey;
  const field = chapter.fields.find(f => f.k === fieldKey);
  // F7-S6: ohne «CHF» im Namen — der Wert trägt die Währung (wie im Kapitel).
  return field ? feldNameOhneEinheit(field.label, field.type) : fieldKey;
}

// ─── Lebensmappe Section Definitions ──────────────────────
// Curated fields per section — not a data dump.

function getSections(data, chapters, t) {
  const d = (chapterKey, fieldKey) => (data[chapterKey] || {})[fieldKey] || '';
  const sel = (chapterKey, fieldKey) => resolveSelect(chapters, chapterKey, fieldKey, d(chapterKey, fieldKey));
  const chf = (chapterKey, fieldKey) => formatCHF(d(chapterKey, fieldKey));
  const dt = (chapterKey, fieldKey) => formatDate(d(chapterKey, fieldKey));
  const lbl = (chapterKey, fieldKey) => fieldLabel(chapters, chapterKey, fieldKey);

  return [
    {
      key: 'basis',
      title: t('chapters.basis.title'),
      rows: [
        { label: t('lebensmappe.name'), value: getFullName(data.basis) },
        { label: lbl('basis', 'dateOfBirth'), value: dt('basis', 'dateOfBirth') },
        { label: lbl('basis', 'gender'), value: sel('basis', 'gender') },
        { label: lbl('basis', 'nationality'), value: sel('basis', 'nationality') },
        { label: lbl('basis', 'canton'), value: sel('basis', 'canton') },
        { label: lbl('basis', 'phone'), value: d('basis', 'phone') },
        { label: lbl('basis', 'email'), value: d('basis', 'email') },
        { label: lbl('basis', 'ahv'), value: d('basis', 'ahv') },
        { label: lbl('basis', 'maritalStatus'), value: sel('basis', 'maritalStatus') },
      ].filter(r => r.value),
    },
    {
      key: 'wohnen',
      title: t('chapters.wohnen.title'),
      rows: [
        { label: t('lebensmappe.address'), value: [d('wohnen', 'address'), [d('wohnen', 'postalCode'), d('wohnen', 'city')].filter(Boolean).join(' ')].filter(Boolean).join(', ') },
        { label: lbl('wohnen', 'moveInDate'), value: dt('wohnen', 'moveInDate') },
        { label: lbl('wohnen', 'rentAmount'), value: chf('wohnen', 'rentAmount') },
        { label: lbl('wohnen', 'utilities'), value: chf('wohnen', 'utilities') },
        { label: lbl('wohnen', 'landlord'), value: d('wohnen', 'landlord') },
        { label: lbl('wohnen', 'landlordPhone'), value: d('wohnen', 'landlordPhone') },
      ].filter(r => r.value),
    },
    {
      key: 'finanzen',
      title: t('chapters.finanzen.title'),
      rows: [
        { label: lbl('finanzen', 'monthlyIncome'), value: chf('finanzen', 'monthlyIncome') },
        { label: lbl('finanzen', 'employer'), value: d('finanzen', 'employer') },
        { label: lbl('finanzen', 'employmentType'), value: sel('finanzen', 'employmentType') },
        { label: lbl('finanzen', 'bankName'), value: d('finanzen', 'bankName') },
      ].filter(r => r.value),
    },
    {
      key: 'versicherungen',
      title: t('chapters.versicherungen.title'),
      rows: [
        { label: lbl('versicherungen', 'kkInsurer'), value: d('versicherungen', 'kkInsurer') },
        { label: lbl('versicherungen', 'kkModel'), value: sel('versicherungen', 'kkModel') },
        { label: lbl('versicherungen', 'kkPremium'), value: chf('versicherungen', 'kkPremium') },
        { label: lbl('versicherungen', 'franchise'), value: formatCHF(String(d('versicherungen', 'franchise')).replace(/\D/g, '')) },
        { label: lbl('versicherungen', 'bvgInsurer'), value: d('versicherungen', 'bvgInsurer') },
      ].filter(r => r.value),
    },
    {
      key: 'ausbildung',
      title: t('chapters.ausbildung.title'),
      rows: [
        { label: lbl('ausbildung', 'educationLevel'), value: sel('ausbildung', 'educationLevel') },
        { label: lbl('ausbildung', 'schoolName'), value: d('ausbildung', 'schoolName') },
        // F8-P3: der Arbeitgeber steht schon unter Finanzen; hier nur, wenn er etwas anderes sagt.
        { label: lbl('ausbildung', 'employer'), value: gleicherText(d('ausbildung', 'employer'), d('finanzen', 'employer')) ? '' : d('ausbildung', 'employer') },
        { label: lbl('ausbildung', 'jobTitle'), value: d('ausbildung', 'jobTitle') },
        { label: lbl('ausbildung', 'employmentStart'), value: dt('ausbildung', 'employmentStart') },
        // Wie im Kapitel (Abnahme F6, 25.10.2026): Schweizer Bürgerrecht → «nicht nötig», nicht die Option als Bewilligung.
        { label: lbl('ausbildung', 'workPermit'), value: data?.ausbildung?.workPermit === 'swiss' ? t('chapterView.bewilligungNichtNoetig') : sel('ausbildung', 'workPermit') },
        { label: lbl('ausbildung', 'languages'), value: d('ausbildung', 'languages') },
      ].filter(r => r.value),
    },
    // F7-S1 (Stebler Studios 27.10.2026): Die Lebensmappe verspricht «Alle Kapitel auf einen Blick», liess aber Behörden &
    // Rechtliches ganz weg (darum «6 Bereiche mit Angaben»). Felder wie im Kapitel, in derselben Reihenfolge.
    {
      key: 'behoerden',
      title: t('chapters.behoerden.title'),
      rows: [
        { label: lbl('behoerden', 'cantoneOfTaxation'), value: sel('behoerden', 'cantoneOfTaxation') },
        { label: lbl('behoerden', 'taxId'), value: d('behoerden', 'taxId') },
        { label: lbl('behoerden', 'taxFilingDeadline'), value: dt('behoerden', 'taxFilingDeadline') },
        { label: lbl('behoerden', 'pendingTaxReturns'), value: String(d('behoerden', 'pendingTaxReturns')) },
        { label: lbl('behoerden', 'registryOffice'), value: d('behoerden', 'registryOffice') },
        { label: lbl('behoerden', 'betreibungsStatus'), value: sel('behoerden', 'betreibungsStatus') },
        { label: lbl('behoerden', 'courtCases'), value: sel('behoerden', 'courtCases') },
        { label: lbl('behoerden', 'legalRepresentative'), value: d('behoerden', 'legalRepresentative') },
        { label: lbl('behoerden', 'representativePhone'), value: d('behoerden', 'representativePhone') },
        { label: lbl('behoerden', 'willMade'), value: sel('behoerden', 'willMade') },
      ].filter(r => r.value),
    },
    {
      key: 'notfall',
      title: t('chapters.notfall.title'),
      rows: [
        { label: lbl('notfall', 'emergencyContact'), value: d('notfall', 'emergencyContact') },
        { label: lbl('notfall', 'emergencyPhone'), value: d('notfall', 'emergencyPhone') },
        { label: lbl('notfall', 'doctor'), value: hausarztName(data.notfall) },
        { label: lbl('notfall', 'doctorPhone'), value: hausarztTelefon(data.notfall) },
        // F8-P3 (Stebler Studios 05.11.2026): keine Gesundheitsdaten in der Mappe, nur der Verweis — sobald welche erfasst sind.
        { label: t('lebensmappe.gesundheitLabel'), value: hatGesundheitsangaben(data.notfall) ? t('lebensmappe.gesundheitHinweis') : '' },
      ].filter(r => r.value),
    },
  ];
}

// F8-P3: gleicher Text ohne Rücksicht auf Gross-/Kleinschreibung und Leerzeichen.
const gleicherText = (a, b) => !!a && !!b && String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
const hatGesundheitsangaben = (nf) => {
  const n = nf || {};
  const liste = (x) => Array.isArray(x) && x.length > 0;
  return !!(n.bloodType || n.allergies || n.medications || n.chronicDiseases || liste(n.medicationsList) || liste(n.chronicDiseasesList));
};

// ─── Preview Data (for React rendering) ──────────────────

export function getLebensMappePreview(data, chapters, t, documents) {
  const sections = getSections(data, chapters, t);
  const filledSections = sections.filter(s => s.rows.length > 0);
  const emptySections = sections.filter(s => s.rows.length === 0);
  const totalRows = sections.reduce((sum, s) => sum + s.rows.length, 0);

  // Document references
  const docRefs = (documents || []).map(doc => ({
    name: doc.fileName || doc.name || '',
    chapter: doc.chapter || '',
    type: doc.type || '',
  })).filter(d => d.name);

  return {
    name: getFullName(data.basis),
    sections: filledSections,
    emptySections,
    totalRows,
    docCount: docRefs.length,
    docRefs,
    generatedAt: new Date().toISOString(),
  };
}

// ─── Standalone HTML Generator (for print) ────────────────

function generateLebensmappeRoh(data, chapters, t, documents) {
  const sections = getSections(data, chapters, t);
  const name = getFullName(data.basis) || t('lebensmappe.untitled');
  const now = new Date();
  const dateStr = [
    String(now.getDate()).padStart(2, '0'),
    String(now.getMonth() + 1).padStart(2, '0'),
    now.getFullYear(),
  ].join('.');

  // Document references
  const docRefs = (documents || []).filter(d => d.fileName || d.name);

  // Build section HTML
  const sectionHtml = sections
    .filter(s => s.rows.length > 0)
    .map(s => `
      <div class="lm-section">
        <h2>${esc(s.title)}</h2>
        <table>
          ${s.rows.map(r => `
            <tr>
              <td class="lm-label">${esc(r.label)}</td>
              <td class="lm-value">${esc(r.value)}</td>
            </tr>
          `).join('')}
        </table>
      </div>
    `).join('');

  // Document references section
  const docHtml = docRefs.length > 0 ? `
    <div class="lm-section">
      <h2>${esc(t('lebensmappe.documents'))}</h2>
      <ul class="lm-docs">
        ${docRefs.map(d => `<li>${esc(d.fileName || d.name)}</li>`).join('')}
      </ul>
    </div>
  ` : '';

  return `<!DOCTYPE html>
<html lang="${htmlSprache(t)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(t('lebensmappe.title'))} — ${esc(name)}</title>
  <style>
    /* ─── Screen + Print Base ─────────────────────── */
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
      font-size: 13px;
      line-height: 1.6;
      color: ${DRUCK.tinte};
      background: ${DRUCK.papier};
      padding: 40px 20px;
    }
    .lm-container {
      max-width: 640px;
      margin: 0 auto;
      background: ${DRUCK.blatt};
      border: 1px solid ${DRUCK.rand};
      border-radius: 8px;
      padding: 40px 36px;
    }
    .lm-header {
      text-align: center;
      margin-bottom: 32px;
      padding-bottom: 20px;
      border-bottom: 1px solid ${DRUCK.rand};
    }
    .lm-header h1 {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.3px;
      margin-bottom: 4px;
    }
    .lm-header .lm-name {
      font-size: 15px;
      color: ${DRUCK.grau};
      margin-bottom: 2px;
    }
    .lm-header .lm-date {
      font-size: 11px;
      color: ${DRUCK.hell};
    }
    .lm-section {
      margin-bottom: 24px;
    }
    .lm-section h2 {
      font-size: 13px;
      font-weight: 600;
      color: ${DRUCK.grau};
      letter-spacing: 0.3px;
      margin-bottom: 10px;
      padding-bottom: 4px;
      border-bottom: 1px solid ${DRUCK.linie};
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    tr { border-bottom: 1px solid ${DRUCK.zeile}; }
    tr:last-child { border-bottom: none; }
    td { padding: 5px 0; vertical-align: top; }
    .lm-label {
      width: 45%;
      font-size: 12px;
      color: ${DRUCK.grau};
    }
    .lm-value {
      font-size: 12px;
      font-weight: 500;
    }
    .lm-docs {
      list-style: none;
      padding: 0;
    }
    .lm-docs li {
      font-size: 12px;
      padding: 3px 0;
      color: ${DRUCK.grau};
    }
    .lm-docs li::before {
      content: '\\25CB ';
      color: ${DRUCK.hell};
    }
    .lm-footer {
      margin-top: 32px;
      padding-top: 16px;
      border-top: 1px solid ${DRUCK.rand};
      text-align: center;
      font-size: 10px;
      color: ${DRUCK.hell};
      line-height: 1.6;
    }
    .lm-print-btn {
      display: block;
      margin: 24px auto 0;
      padding: 10px 24px;
      background: ${DRUCK.sand};
      color: ${DRUCK.aufSand};
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
    }
    .lm-print-btn:hover { opacity: 0.9; }

    /* ─── Print Overrides ─────────────────────────── */
    @media print {
      body { background: ${DRUCK.blatt}; padding: 0; }
      .lm-container {
        border: none;
        border-radius: 0;
        padding: 0;
        max-width: none;
      }
      .lm-print-btn { display: none; }
      .lm-section { break-inside: avoid; }
      /* F8-P4 (Druckprobe 05.11.2026): Seitenrand 0, damit der Browser keine eigene Kopf- und
         Fusszeile (Datum, «about:blank») druckt (developer.chrome.com/blog/print-margins).
         Den Rand von 2 cm setzt der Behälter selbst, auf jeder Seite (box-decoration-break). */
      @page { margin: 0; size: A4; }
      .lm-container { padding: 2cm; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
      /* Die Schlusszeile bleibt beim letzten Abschnitt, statt allein eine Seite zu füllen. */
      .lm-footer { break-before: avoid; page-break-before: avoid; margin-top: 16px; }
    }
  </style>
</head>
<body>
  <div class="lm-container">
    <div class="lm-header">
      <h1>${esc(t('lebensmappe.title'))}</h1>
      <div class="lm-name">${esc(name)}</div>
      <div class="lm-date">${esc(t('lebensmappe.generated', { date: dateStr }))}</div>
    </div>

    ${sectionHtml}
    ${docHtml}

    <div class="lm-footer">
      ${esc(t('lebensmappe.footerPrivacy'))}<br>
      ${esc(t('lebensmappe.footerCredit'))}
    </div>

    <button class="lm-print-btn" data-druck onclick="window.print()">
      ${esc(t('lebensmappe.printAction'))}
    </button>
  </div>
</body>
</html>`;
}

// ─── Notfall-Dossier Section Definitions ─────────────────
// Curated, reduced set — not a data dump. Focused on what
// someone else needs when they have to help.

// Medikamente und Erkrankungen werden im Kapitel als LISTE erfasst (medicationsList,
// chronicDiseasesList); das alte Textfeld bleibt nur als Rückfall für frühere Einträge.
//
// 🛑 Gefunden am 23.09.2026 beim Bau des Notfallpass-Blatts: diese Funktion las nur das
// Textfeld. Wer Medikamente in der Liste erfasst hatte — der einzige Weg, den das Kapitel
// heute anbietet —, fand sie weder im Dossier noch im QR noch auf der Vorlesekarte.
// Format wie auf der gedruckten Notfallkarte (ChapterView): «Name Dosis Einheit».
// «Ich nehme keine» (seit 25.10.2026): fehlte bis dahin in Dossier, QR und Notfallpass — für Helfende
// ist «keine» etwas anderes als «nicht erfasst».
function medikamenteText(notfall, t) {
  const liste = Array.isArray(notfall?.medicationsList) ? notfall.medicationsList.filter(m => m && m.name) : [];
  if (liste.length) {
    return liste.map(m => [m.name, m.dose ? m.dose + (m.unit ? ' ' + m.unit : '') : ''].filter(Boolean).join(' ')).join(', ');
  }
  if (keineMedikamente(notfall)) return t('naZustand.keineMedikamente');
  return typeof notfall?.medications === 'string' ? notfall.medications : '';
}

// «Weitere Ärzte» (Entscheid Stebler Studios 26.10.2026): Fachärztinnen und Fachärzte aus der Liste, je
// «Name (Fachrichtung), Telefon». «Andere Fachrichtung» und unbekannte Werte ohne Klammer — ein Wort wie
// «Andere Fachrichtung» hilft Helfenden nicht.
function weitereAerzteText(notfall, t) {
  return weitereAerzteAusListe(notfall).map((x) => {
    const spec = String(x.specialty || '').toLowerCase();
    const key = 'doctors.specialties.' + spec;
    const fach = spec && spec !== 'other' && t(key) !== key ? t(key) : '';
    const tel = typeof x.phone === 'string' ? x.phone.trim() : '';
    return x.name.trim() + (fach ? ' (' + fach + ')' : '') + (tel ? ', ' + tel : '');
  }).join('; ');
}

// Für den Notfall-QR: Name und Telefon, keine Fachrichtung (Prüfung rechts-pruefer 26.10.2026, s. NOTFALL_QR_FELDER).
// Je Eintrag eine Zeile, damit bei knappem Platz einzelne wegfallen statt der ganzen Liste.
function weitereAerzteQr(notfall) {
  return weitereAerzteAusListe(notfall).map((x) => ({
    label: x.name.trim(),
    value: typeof x.phone === 'string' ? x.phone.trim() : '',
  }));
}

function erkrankungenText(notfall) {
  const liste = Array.isArray(notfall?.chronicDiseasesList) ? notfall.chronicDiseasesList.filter(x => x && x.name) : [];
  if (liste.length) return liste.map(x => x.name + (x.code ? ' (' + x.code + ')' : '')).join(', ');
  return typeof notfall?.chronicDiseases === 'string' ? notfall.chronicDiseases : '';
}

// Jede Zeile trägt `feld` («kapitel.feld»): so können andere Ausgänge (Notfallpass-Blatt)
// eine Angabe gezielt finden, ohne eine zweite Feldliste zu führen oder über die
// übersetzten Etiketten zu vergleichen.
function getNotfallSections(data, chapters, t) {
  const d = (chapterKey, fieldKey) => (data[chapterKey] || {})[fieldKey] || '';
  const sel = (chapterKey, fieldKey) => resolveSelect(chapters, chapterKey, fieldKey, d(chapterKey, fieldKey));
  const dt = (chapterKey, fieldKey) => formatDate(d(chapterKey, fieldKey));
  const lbl = (chapterKey, fieldKey) => fieldLabel(chapters, chapterKey, fieldKey);
  // «Nur bestimmte Organe» ohne die Organe hilft Angehörigen nicht — die Liste gehört dazu.
  const organWert = () => {
    const liste = d('notfall', 'organDonor') === 'partial' ? organListe(t, data.organDonation) : [];
    return sel('notfall', 'organDonor') + (liste.length ? ': ' + liste.join(', ') : '');
  };
  // Bei «Vertrauensperson» gehört der Name dazu, sonst weiss niemand, wen man fragen soll —
  // als EIGENE Zeile: so entscheidet NOTFALL_QR_FELDER bewusst, ob er in den Notfall-QR darf.
  const vertrauensperson = () => d('notfall', 'organDonor') === 'delegated' ? String(d('notfall', 'organVertrauensperson')).trim() : '';

  const sections = [
    {
      key: 'person',
      title: t('notfallDossier.sectionPerson'),
      rows: [
        { feld: 'basis.name', label: t('lebensmappe.name'), value: getFullName(data.basis) },
        { feld: 'basis.dateOfBirth', label: lbl('basis', 'dateOfBirth'), value: dt('basis', 'dateOfBirth') },
        { feld: 'basis.phone', label: lbl('basis', 'phone'), value: d('basis', 'phone') },
        { feld: 'wohnen.address', label: lbl('wohnen', 'address'), value: [d('wohnen', 'address'), [d('wohnen', 'postalCode'), d('wohnen', 'city')].filter(Boolean).join(' ')].filter(Boolean).join(', ') },
      ].filter(r => r.value),
    },
    {
      key: 'contact',
      title: t('notfallDossier.sectionContact'),
      rows: [
        { feld: 'notfall.emergencyContact', label: lbl('notfall', 'emergencyContact'), value: d('notfall', 'emergencyContact') },
        { feld: 'notfall.emergencyPhone', label: lbl('notfall', 'emergencyPhone'), value: d('notfall', 'emergencyPhone') },
      ].filter(r => r.value),
    },
    {
      key: 'medical',
      title: t('notfallDossier.sectionMedical'),
      rows: [
        { feld: 'notfall.bloodType', label: lbl('notfall', 'bloodType'), value: sel('notfall', 'bloodType') },
        { feld: 'notfall.allergies', label: lbl('notfall', 'allergies'), value: d('notfall', 'allergies') },
        { feld: 'notfall.medications', label: lbl('notfall', 'medications'), value: medikamenteText(data.notfall, t) },
        { feld: 'notfall.chronicDiseases', label: lbl('notfall', 'chronicDiseases'), value: erkrankungenText(data.notfall) },
      ].filter(r => r.value),
    },
    {
      key: 'care',
      title: t('notfallDossier.sectionCare'),
      rows: [
        // Hausarzt aus der Liste, sonst altes Feld (D14, utils/hausarzt.js) — auch für den Notfall-QR.
        { feld: 'notfall.doctor', label: lbl('notfall', 'doctor'), value: hausarztName(data.notfall) },
        { feld: 'notfall.doctorPhone', label: lbl('notfall', 'doctorPhone'), value: hausarztTelefon(data.notfall) },
        { feld: 'notfall.hospital', label: lbl('notfall', 'hospital'), value: d('notfall', 'hospital') },
        // `qrZeilen`: die Fassung für den Notfall-QR — je Ärztin/Arzt eine Zeile, OHNE Fachrichtung (s. NOTFALL_QR_FELDER).
        { feld: 'notfall.weitereAerzte', label: t('notfallDossier.weitereAerzte'), value: weitereAerzteText(data.notfall, t), qrZeilen: weitereAerzteQr(data.notfall) },
      ].filter(r => r.value),
    },
    {
      key: 'provision',
      title: t('notfallDossier.sectionProvision'),
      rows: [
        { feld: 'notfall.organDonor', label: lbl('notfall', 'organDonor'), value: organWert() },
        { feld: 'notfall.organVertrauensperson', label: t('organ.vertrauenspersonKurz'), value: vertrauensperson() },
        { feld: 'notfall.patientenverfuegung', label: lbl('notfall', 'patientenverfuegung'), value: sel('notfall', 'patientenverfuegung') },
        { feld: 'notfall.vorsorgeauftrag', label: lbl('notfall', 'vorsorgeauftrag'), value: sel('notfall', 'vorsorgeauftrag') },
        { feld: 'notfall.bestattungswuensche', label: lbl('notfall', 'bestattungswuensche'), value: sel('notfall', 'bestattungswuensche') },
      ].filter(r => r.value),
    },
    {
      key: 'insurance',
      title: t('notfallDossier.sectionInsurance'),
      rows: [
        { feld: 'versicherungen.kkInsurer', label: lbl('versicherungen', 'kkInsurer'), value: d('versicherungen', 'kkInsurer') },
        { feld: 'versicherungen.kkCardNumber', label: lbl('versicherungen', 'kkCardNumber'), value: d('versicherungen', 'kkCardNumber') },
        { feld: 'basis.ahv', label: lbl('basis', 'ahv'), value: d('basis', 'ahv') },
      ].filter(r => r.value),
    },
  ];

  // K38: Kontaktperson bewusst als «trifft nicht zu» markiert → ruhig benennen statt
  // leer lassen. Nur wenn das Dossier sonst etwas enthält; `platzhalter` hält den
  // Feldnamen aus der Export-Vorschau heraus (es steht kein Wert der Person da).
  const kontakt = sections.find(s => s.key === 'contact');
  if (!kontakt.rows.length && keineKontaktperson(data.notfall) && sections.some(s => s.rows.length)) {
    kontakt.rows.push({ feld: 'notfall.emergencyContact', label: lbl('notfall', 'emergencyContact'), value: t('naZustand.keineKontaktperson'), platzhalter: true });
  }
  return sections;
}

// ─── K123 · Was in den Notfall-QR darf ──────────────────
// Entscheid Stebler Studios 24.09.2026 (Option B, docs/entscheide/K123-ahv-im-qr.md): die
// AHV-Nummer gehört NICHT in den Notfall-QR. Ein Code wird gezeigt, fotografiert, weitergegeben
// und ist nicht widerrufbar; das gedruckte Dossier behält die Nummer. ERLAUBNIS-, nicht
// Verbotsliste: ein neues Dossier-Feld kommt erst in den Code, wenn es hier steht.
// Bewusst NICHT hier (27.09.2026): notfall.organVertrauensperson — Name und Nummer einer
// Drittperson stehen im gedruckten Dossier und im Organspende-QR, nicht im allgemeinen Notfall-QR.
// notfall.weitereAerzte (Entscheid Stebler Studios 26.10.2026): im QR nur Name und Telefon, OHNE
// Fachrichtung. Die Fachrichtung ist selbst eine Gesundheitsangabe (sie zeigt eine Behandlung an,
// z. B. Psychiatrie) und wurde im Kapitel als Adressbuch erfasst, nicht für den Notfall; für Helfende
// reicht Name und Nummer. Das gedruckte Dossier behält die Fachrichtung. Offene Frage dazu: K48 H7.
export const NOTFALL_QR_FELDER = Object.freeze([
  'basis.name', 'basis.dateOfBirth', 'basis.phone', 'wohnen.address',
  'notfall.emergencyContact', 'notfall.emergencyPhone',
  'notfall.bloodType', 'notfall.allergies', 'notfall.medications', 'notfall.chronicDiseases',
  'notfall.doctor', 'notfall.doctorPhone', 'notfall.hospital', 'notfall.weitereAerzte',
  'notfall.organDonor', 'notfall.patientenverfuegung', 'notfall.vorsorgeauftrag', 'notfall.bestattungswuensche',
  'versicherungen.kkInsurer', 'versicherungen.kkCardNumber',
]);

// Abschnitte für den Notfall-QR: Reihenfolge Medizin zuerst (Entscheid 17.09.2026), nur Felder
// aus NOTFALL_QR_FELDER, leere Abschnitte fallen weg.
const NOTFALL_QR_REIHENFOLGE = ['medical', 'contact', 'provision', 'person', 'care', 'insurance'];
// Ganz ans Ende (26.10.2026): «weitere Ärzte» kann lang werden. Der QR füllt sein Budget der Reihe nach;
// stünde die Zeile in «Ärztliche Betreuung», könnte sie Krankenkasse und Kartennummer (danach) verdrängen.
// Eigener Schlussabschnitt mit dem Titel der Zeile und je Ärztin/Arzt einer Zeile aus `qrZeilen`: passt
// nicht alles, fallen einzelne Einträge weg, und «Nicht enthalten» nennt die Zeile, nicht die Namen.
const QR_ZULETZT = ['notfall.weitereAerzte'];
export function notfallQrAbschnitte(sections) {
  const rang = key => { const i = NOTFALL_QR_REIHENFOLGE.indexOf(key); return i === -1 ? NOTFALL_QR_REIHENFOLGE.length : i; };
  const geordnet = [...sections]
    .sort((a, b) => rang(a.key) - rang(b.key))
    .map(s => ({ ...s, rows: s.rows.filter(r => NOTFALL_QR_FELDER.includes(r.feld)) }));
  const zuletzt = geordnet.flatMap(s => s.rows.filter(r => QR_ZULETZT.includes(r.feld)).map(r => ({ r, s })));
  const ohne = geordnet.map(s => ({ ...s, rows: s.rows.filter(r => !QR_ZULETZT.includes(r.feld)) }));
  const schluss = zuletzt.map(({ r }) => ({
    key: 'weitereAerzte',
    title: r.label,
    rows: (r.qrZeilen || []).map(z => ({ feld: r.feld, label: z.label, value: z.value, fehltAls: r.label })),
  }));
  return ohne.concat(schluss).filter(s => s.rows.length > 0);
}

// ─── Notfall Preview Data (for React rendering) ─────────

export function getNotfallDossierPreview(data, chapters, t) {
  const sections = getNotfallSections(data, chapters, t);
  const filledSections = sections.filter(s => s.rows.length > 0);
  const emptySections = sections.filter(s => s.rows.length === 0);

  return {
    name: getFullName(data.basis),
    sections: filledSections,
    emptySections,
    generatedAt: new Date().toISOString(),
  };
}

// ─── Notfall Standalone HTML Generator (for print) ──────

function generateNotfallDossierRoh(data, chapters, t) {
  const sections = getNotfallSections(data, chapters, t);
  const name = getFullName(data.basis) || t('notfallDossier.untitled');
  const now = new Date();
  const dateStr = [
    String(now.getDate()).padStart(2, '0'),
    String(now.getMonth() + 1).padStart(2, '0'),
    now.getFullYear(),
  ].join('.');

  const sectionHtml = sections
    .filter(s => s.rows.length > 0)
    .map(s => `
      <div class="nd-section">
        <h2>${esc(s.title)}</h2>
        <table>
          ${s.rows.map(r => `
            <tr>
              <td class="nd-label">${esc(r.label)}</td>
              <td class="nd-value">${esc(r.value)}</td>
            </tr>
          `).join('')}
        </table>
      </div>
    `).join('');

  return `<!DOCTYPE html>
<html lang="${htmlSprache(t)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(t('notfallDossier.title'))} — ${esc(name)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
      font-size: 13px;
      line-height: 1.6;
      color: ${DRUCK.tinte};
      background: ${DRUCK.papier};
      padding: 40px 20px;
    }
    .nd-container {
      max-width: 640px;
      margin: 0 auto;
      background: ${DRUCK.blatt};
      border: 1px solid ${DRUCK.rand};
      border-radius: 8px;
      padding: 40px 36px;
    }
    .nd-header {
      text-align: center;
      margin-bottom: 32px;
      padding-bottom: 20px;
      border-bottom: 1px solid ${DRUCK.rand};
    }
    .nd-header h1 {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.3px;
      margin-bottom: 4px;
    }
    .nd-header .nd-name {
      font-size: 15px;
      color: ${DRUCK.grau};
      margin-bottom: 2px;
    }
    .nd-header .nd-date {
      font-size: 11px;
      color: ${DRUCK.hell};
    }
    .nd-privacy {
      background: ${DRUCK.papier};
      border-radius: 6px;
      padding: 10px 14px;
      margin-bottom: 24px;
      font-size: 11px;
      color: ${DRUCK.grau};
      line-height: 1.5;
    }
    .nd-section {
      margin-bottom: 24px;
    }
    .nd-section h2 {
      font-size: 13px;
      font-weight: 600;
      color: ${DRUCK.grau};
      letter-spacing: 0.3px;
      margin-bottom: 10px;
      padding-bottom: 4px;
      border-bottom: 1px solid ${DRUCK.linie};
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    tr { border-bottom: 1px solid ${DRUCK.zeile}; }
    tr:last-child { border-bottom: none; }
    td { padding: 5px 0; vertical-align: top; }
    .nd-label {
      width: 45%;
      font-size: 12px;
      color: ${DRUCK.grau};
    }
    .nd-value {
      font-size: 12px;
      font-weight: 500;
    }
    .nd-footer {
      margin-top: 32px;
      padding-top: 16px;
      border-top: 1px solid ${DRUCK.rand};
      text-align: center;
      font-size: 10px;
      color: ${DRUCK.hell};
      line-height: 1.6;
    }
    .nd-print-btn {
      display: block;
      margin: 24px auto 0;
      padding: 10px 24px;
      background: ${DRUCK.sand};
      color: ${DRUCK.aufSand};
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
    }
    .nd-print-btn:hover { opacity: 0.9; }

    @media print {
      body { background: ${DRUCK.blatt}; padding: 0; }
      .nd-container {
        border: none;
        border-radius: 0;
        padding: 0;
        max-width: none;
      }
      .nd-print-btn { display: none; }
      .nd-section { break-inside: avoid; }
      /* F8-P4 (Druckprobe 05.11.2026): Seitenrand 0, damit der Browser keine eigene Kopf- und
         Fusszeile (Datum, «about:blank») druckt (developer.chrome.com/blog/print-margins).
         Den Rand von 2 cm setzt der Behälter selbst, auf jeder Seite (box-decoration-break). */
      @page { margin: 0; size: A4; }
      .nd-container { padding: 2cm; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
      /* Die Schlusszeile bleibt beim letzten Abschnitt, statt allein eine Seite zu füllen. */
      .nd-footer { break-before: avoid; page-break-before: avoid; margin-top: 16px; }
    }
  </style>
</head>
<body>
  <div class="nd-container">
    <div class="nd-header">
      <h1>${esc(t('notfallDossier.title'))}</h1>
      <div class="nd-name">${esc(name)}</div>
      <div class="nd-date">${esc(t('notfallDossier.generated', { date: dateStr }))}</div>
    </div>

    <div class="nd-privacy">
      ${esc(t('notfallDossier.privacyNote'))}
    </div>

    ${sectionHtml}

    <div class="nd-footer">
      ${esc(t('notfallDossier.footerPrivacy'))}<br>
      ${esc(t('notfallDossier.footerCredit'))}
    </div>

    <button class="nd-print-btn" data-druck onclick="window.print()">
      ${esc(t('notfallDossier.printAction'))}
    </button>
  </div>
</body>
</html>`;
}

// ─── Behörden-Dossier ───────────────────────────────────
// Comprehensive dossier for meetings with authorities:
// personal data + all calculation results (Sozialhilfe, IPV, Steuern).

function getBehoerdenSections(data, chapters, t, calculations, vorlaeufig = false) {
  const d = (chapterKey, fieldKey) => (data[chapterKey] || {})[fieldKey] || '';
  const sel = (chapterKey, fieldKey) => resolveSelect(chapters, chapterKey, fieldKey, d(chapterKey, fieldKey));
  const chf = (chapterKey, fieldKey) => formatCHF(d(chapterKey, fieldKey));
  const dt = (chapterKey, fieldKey) => formatDate(d(chapterKey, fieldKey));
  const lbl = (chapterKey, fieldKey) => fieldLabel(chapters, chapterKey, fieldKey);
  const { sozialhilfe, ipv, el, tax } = calculations || {};

  const sections = [
    {
      key: 'person',
      title: t('behoerdenDossier.sectionPerson'),
      rows: [
        { label: t('lebensmappe.name'), value: getFullName(data.basis) },
        { label: lbl('basis', 'dateOfBirth'), value: dt('basis', 'dateOfBirth') },
        { label: lbl('basis', 'ahv'), value: d('basis', 'ahv') },
        { label: lbl('basis', 'nationality'), value: sel('basis', 'nationality') },
        { label: lbl('basis', 'maritalStatus'), value: sel('basis', 'maritalStatus') },
        { label: lbl('basis', 'canton'), value: sel('basis', 'canton') },
        { label: t('lebensmappe.address'), value: [d('wohnen', 'address'), [d('wohnen', 'postalCode'), d('wohnen', 'city')].filter(Boolean).join(' ')].filter(Boolean).join(', ') },
        { label: lbl('basis', 'phone'), value: d('basis', 'phone') },
        { label: lbl('basis', 'email'), value: d('basis', 'email') },
      ].filter(r => r.value),
    },
    {
      key: 'finanzen',
      title: t('behoerdenDossier.sectionFinanzen'),
      rows: [
        { label: lbl('finanzen', 'monthlyIncome'), value: chf('finanzen', 'monthlyIncome') },
        // Renten als eine Summe: Das Amt sieht, was in den Einnahmen steckt, ohne die Art (IV) einzeln (Fach und Recht 376149dc).
        { label: t('behoerdenDossier.rentenSumme'), value: rentenMonat(data.finanzen) > 0 ? formatCHF(rentenMonat(data.finanzen)) : '' },
        { label: lbl('finanzen', 'employmentType'), value: sel('finanzen', 'employmentType') },
        { label: lbl('finanzen', 'employer'), value: d('finanzen', 'employer') },
        { label: lbl('wohnen', 'rentAmount'), value: chf('wohnen', 'rentAmount') },
        { label: lbl('versicherungen', 'kkPremium'), value: chf('versicherungen', 'kkPremium') },
        { label: lbl('versicherungen', 'franchise'), value: formatCHF(String(d('versicherungen', 'franchise')).replace(/\D/g, '')) },
        { label: lbl('finanzen', 'securitiesValue'), value: chf('finanzen', 'securitiesValue') },
        { label: lbl('finanzen', 'otherAssets'), value: chf('finanzen', 'otherAssets') },
        // Ein negativer Saldo zählt im Vermögen als 0: Er stünde sonst neben einer Summe, die ihn nicht enthält (F8-G5).
        { label: lbl('finanzen', 'savingsAccount'), value: Number(d('finanzen', 'savingsAccount')) > 0 ? chf('finanzen', 'savingsAccount') : '' },
      ].filter(r => r.value),
    },
  ];

  if (sozialhilfe) {
    // formatCHF gibt bei 0 '' zurück; mit Vor- oder Nachsatz blieb dann «− » bzw. «/Mt.»
    // ohne Betrag stehen (Fassung 6, Fix 7). Ohne Betrag fällt die Zeile weg.
    const mit = (vor, wert, nach = '') => { const b = formatCHF(wert); return b ? vor + b + nach : ''; };
    const vermoegenGrund = sozialhilfe.betragOffen && sozialhilfe.vermoegenUeberFreibetrag > 0;
    const { mit3a } = vermoegensFelder(data.finanzen, data.basis);
    const vermoegenBlatt = vermoegenGerundet(data.finanzen, data.basis);
    const freibetragBasis = freibetragBasisText(d('basis', 'canton'), t);
    const ohneGeburtsdatum3a = saeule3aOhneGeburtsdatum(data, sozialhilfe);
    const sRows = [
      { label: t('sozialhilfe.basicNeeds') + (sozialhilfe.haushalt > sozialhilfe.einheit ? ' (' + t('sh.gblAnteil', { einheit: sozialhilfe.einheit, haushalt: sozialhilfe.haushalt }) + ')' : ''), value: formatCHF(sozialhilfe.grundbedarf) },
      { label: t('sozialhilfe.housingCosts'), value: formatCHF(sozialhilfe.effectiveRent) },
      { label: t('sozialhilfe.healthInsurance'), value: formatCHF(sozialhilfe.effectiveKK) },
      { label: t('sozialhilfe.totalNeeds'), value: formatCHF(sozialhilfe.totalBedarf), bold: true },
      !sozialhilfe.einkommenFehlt && { label: t('sozialhilfe.deductIncome'), value: mit('− ', sozialhilfe.income) },
      // Freibetrag (SKOS-RL D.2): ohne diese Zeile ginge Bedarf − Einkommen = Lücke nicht auf.
      sozialhilfe.eligible && !sozialhilfe.einkommenFehlt && sozialhilfe.efb > 0 && { label: t('sh.efbLabel'), value: '+ ' + formatCHF(sozialhilfe.efb) },
      !sozialhilfe.einkommenFehlt && !sozialhilfe.betragOffen && { label: t('sozialhilfe.deficit'), value: mit('', sozialhilfe.deficit, t('common.perMonth')), bold: true },
      // Nur wenn das Vermögen der Grund für den offenen Status ist, wie auf der Seite: 3a und 3b stehen sonst nirgends.
      ...(vermoegenGrund ? [
        Number(d('finanzen', 'pension3bBalance')) > 0 && { label: lbl('finanzen', 'pension3bBalance'), value: chf('finanzen', 'pension3bBalance') },
        mit3a && { label: lbl('finanzen', 'pension3aBalance'), value: chf('finanzen', 'pension3aBalance') },
        { label: t('sozialhilfe.vermoegenGesamt'), value: formatCHF(vermoegenBlatt) },
        { label: t('sozialhilfe.vermoegensfreibetrag') + ' (' + freibetragBasis + ')', value: formatCHF(sozialhilfe.vermoegensfreibetrag) },
      ] : []),
    ].filter(r => r && r.value);
    // Was an dieser Rechnung unsicher ist, gehört ins Blatt, das an die Behörde geht.
    const notes = [
      sozialhilfe.eligible && sozialhilfe.efb > 0 && t('sozialhilfe.efbGeschaetzt'),
      sozialhilfe.efbEntscheidet && t('sozialhilfe.efbEntscheidet'),
      sozialhilfe.vfbUnbestaetigt && (vermoegenGrund || sozialhilfe.eligible) && t('sozialhilfe.assetLimitUnconfirmedShort'),
      vermoegenGrund && !d('basis', 'canton') && t('sozialhilfe.assetLimitKeinKanton'),
      ohneGeburtsdatum3a ? t('sozialhilfe.saeule3aOhneGeburtsdatum')
        : vermoegenGrund && !mit3a && Number(d('finanzen', 'pension3aBalance')) > 0 && t('sozialhilfe.saeule3aNichtGezaehlt'),
      sozialhilfe.ansatzTiefer && t('pegel.ansatzTiefer'),
      sozialhilfe.vorBeitraegen && t('pegel.vorBeitraegen'),
      sozialhilfe.ohneFreibetrag && t('pegel.ohneFreibetrag'),
      // Brutto im Profil: die Stelle sieht den Bruttolohn, abgezogen ist der Netto-Richtwert.
      sozialhilfe.einkommenGeschaetzt && !sozialhilfe.einkommenFehlt && t('sozialhilfe.einkommenAusBrutto'),
      ...(sozialhilfe.hinweise || []).map((k) => t(k)),
      sozialhilfe.erwerbsunkostenOffen && t('sozialhilfe.erwerbsunkostenNichtEingerechnet'),
      sozialhilfe.effectiveRent > 0 && t('sozialhilfe.rentLimitDossier'),
      // Grundbedarf eines Vorjahres oder kantonal nicht bestätigt — gehört aufs Blatt an die Behörde.
      sozialhilfe.gblHinweis && t(sozialhilfe.gblHinweis.key, sozialhilfe.gblHinweis.params),
    ].filter(Boolean);
    const status = sozialhilfe.einkommenFehlt ? t(sozialhilfe.renteFehlt ? 'sozialhilfe.renteNichtErfasst' : 'sozialhilfe.einkommenNichtErfasst')
      : sozialhilfe.eligible
      ? t('sozialhilfe.entitled')
      : sozialhilfe.efbEntscheidet ? t('dashboard.anspruchMoeglich')
      : sozialhilfe.anspruchOffen ? t(sozialhilfe.offenText)
      : t('sozialhilfe.notEntitled');
    sections.push({
      key: 'sozialhilfe',
      title: t('behoerdenDossier.sectionSozialhilfe'),
      rows: sRows,
      status,
      // Ohne Einkommen kein Erfolg: Das Blatt nennt dann keinen Betrag und darf nicht grün sein (F8-S4).
      statusColor: sozialhilfe.eligible && !sozialhilfe.einkommenFehlt ? DRUCK.gruen : DRUCK.grau,
      statusOk: sozialhilfe.eligible && !sozialhilfe.einkommenFehlt,
      notes,
    });
  }

  if (ipv) {
    const iRows = [];
    if (ipv.eligible) {
      iRows.push({ label: t('premium.monthlySubsidy'), value: mit('', ipv.amount, t('common.perMonth')), bold: true });
      iRows.push({ label: t('premium.annualSubsidy'), value: mit('', ipv.amount * 12, t('common.perYear')) });
      // 13. Monatslohn offen: ×12 gerechnet — dieselbe Annahme wie bei der Steuer, auch hier sichtbar.
      if (ipv.annahmen?.ohneDreizehnten) iRows.push({ label: t('tax.annahmenLabel'), value: t('behoerdenDossier.jsonTexte.annahmeOhneDreizehnten') });
      if (ipv.annahmen?.partnerOhneDreizehnten) iRows.push({ label: t('tax.annahmenLabel'), value: t('behoerdenDossier.jsonTexte.annahmePartnerOhneDreizehnten') });
    }
    // Brutto im Profil: die Stelle sieht den Bruttolohn, gerechnet ist mit dem Netto-Richtwert — auch ohne Anspruch.
    if (ipv.belegt !== false && ipv.einkommenGeschaetzt) iRows.push({ label: t('tax.annahmenLabel'), value: t('behoerdenDossier.jsonTexte.annahmeAusBrutto') });
    // E9: ohne amtlich belegten Kanton kein «berechtigt»/«nicht berechtigt», nur die Orientierung.
    const status = ipv.eligible
      ? t('premium.eligible')
      : ipv.belegt === false
        ? t('ipv.statusOffen')
        : t(ipvUnterMindestbetrag(ipv) ? 'premium.keineAuszahlung' : 'behoerdenDossier.ipvNein');
    sections.push({
      key: 'ipv',
      title: t('behoerdenDossier.sectionIPV'),
      rows: iRows,
      status,
      // Ein Nein steht auf dem Blatt ans Amt nie ohne Grund (Rechtsprüfung 02.11.2026).
      // Rente nicht enthalten: der Grund steht auf dem Blatt, sonst läse das Amt nur «Beim Kanton prüfen» (Fachprüfung 8ac049b5).
      notes: !ipv.eligible && (ipv.belegt !== false || ipv.renteFehlt) && ipv.noteKey ? [t(ipv.noteKey, ipv.noteParams)] : undefined,
      statusColor: ipv.eligible ? DRUCK.gruen : DRUCK.grau,
      statusOk: ipv.eligible,
    });
  }

  if (el) {
    sections.push({
      key: 'el',
      title: t('behoerdenDossier.sectionEL'),
      rows: [],
      status: el.elPruefen ? t('sozialhilfe.elPruefen') : t('behoerdenDossier.elNotApplicable'),
      // Nie grün: «prüfen lassen» ist eine Bitte, kein Befund (F8-Prüfer, 03.11.2026).
      statusColor: DRUCK.grau,
      statusOk: false,
    });
  }

  // E38: auch bei Bundessteuer 0 zeigen, wenn eine Kantonszahl da ist. Darum hier «CHF 0» statt
  // formatCHF (das bei 0 leer bleibt; vorher stand dann nur «/Jahr», Fassung 6, Fix 7).
  if (tax && (tax.total > 0 || tax.kantonal)) {
    const taxRows = [
      { label: tax.taxableQuelle === 'estv' ? t('tax.taxableIncomeEstimated') : t('tax.taxableIncome'), value: formatCHF(tax.taxableIncome) },
      { label: t('tax.federalTax'), value: betrag(Math.round(Number(tax.total) || 0)) + t('common.perYear') },
    ];
    if (tax.kantonal) {
      // E38: aus der ESTV-Tabelle (Hauptort, ohne Kirchensteuer) — als grobe Schätzung gekennzeichnet.
      taxRows.push(
        { label: t('tax.cantonalAndMunicipal') + ' (' + tax.kantonal.hauptort + ', ' + t('tax.roughEstimateBadge') + ')', value: betrag(Math.round(Number(tax.kantonal.kantonalUndGemeinde) || 0)) + t('common.perYear') },
        { label: t('tax.totalEstimate'), value: betrag(Math.round(Number(tax.kantonal.total) || 0)) + t('common.perYear'), bold: true },
        { label: t('tax.cantonalNoteLabel'), value: t('tax.basedOnHauptort', { year: tax.datenstand || '' }) },
      );
    } else {
      taxRows[taxRows.length - 1].bold = true;
      if (tax.kantonOhneZahl) {
        taxRows.push({ label: t('tax.cantonalAndMunicipal'), value: t('tax.noCantonalFigure') });
      }
    }
    // R4: die Annahmen hinter der Zahl (dieselben wie im Steuerrechner und in der Finanzübersicht).
    // F8-P1: auf dem Blatt fürs Amt ohne App-Anleitung («Angeben lässt sich das im Kapitel …»).
    const annahmen = annahmenTexte(t, tax.annahmen)
      .map((s) => (s === t('tax.annahmeOhneDreizehnten') ? t('tax.annahmeOhneDreizehntenBlatt') : s));
    if (annahmen.length) taxRows.push({ label: t('tax.annahmenLabel'), value: annahmen.join(' ') });
    sections.push({
      key: 'steuern',
      title: t('behoerdenDossier.sectionSteuern'),
      rows: taxRows.filter(r => r.value),
    });
  }

  try {
    const checked = gespeicherteHaken(vorlaeufig);
    if (Object.keys(checked).length > 0) {
      const items = [
        { id: 'betreibungsauszug', key: 'checklist.betreibungsauszug' },
        { id: 'steuererklaerung', key: 'checklist.steuererklaerung' },
        { id: 'wohnsitzbestaetigung', key: 'checklist.wohnsitzbestaetigung' },
        { id: 'ausweisRenewal', key: 'checklist.ausweisRenewal' },
        { id: 'strafregisterauszug', key: 'checklist.strafregisterauszug' },
        { id: 'patientenverfuegung', key: 'checklist.patientenverfuegung' },
      ];
      const rows = items.map(item => ({
        label: t(item.key),
        value: checked[item.id] ? '✓' : '—',
      }));
      const done = items.filter(i => checked[i.id]).length;
      if (done > 0) {
        sections.push({
          key: 'checklist',
          title: t('checklist.title') + ' (' + done + '/' + items.length + ')',
          rows,
        });
      }
    }
  } catch {}

  return sections;
}

// E40 (Entscheid 17.09.2026): Die Erläuterungen zur Steuerschätzung tragen eine feste,
// sprachunabhängige Kennung (code) und daneben den Text in der gewählten App-Sprache (text).
// Programme lesen code, Menschen lesen text; textLanguage sagt, in welcher Sprache text steht.
// Dateiformat 1.1 (vorher 1.0: dieselben drei Felder als deutscher Klartext):
//   calculations.tax.taxableIncomeBasis = { code, text, dataVersion? }
//     code 'estv_standardabzuege'  geschätzt: Nettolohn minus Standardabzüge des ESTV-Steuerrechners
//     code 'eingetragen_dbst'      eingetragen: steuerbares Einkommen direkte Bundessteuer
//   calculations.tax.cantonalBasis = { code: 'estv_hauptort_ohne_kirchensteuer', text, dataVersion, hauptort }
//   calculations.tax.assumptions   = [{ code, text }, …]
//     code 'ohne_13_monatslohn'      ohne 13. Monatslohn gerechnet
//     code 'alleinverdiener_ehepaar' Alleinverdiener-Ehepaar (Partnereinkommen 0)
//     code 'einzeln_konkubinat'      K62.1: im Konkubinat für die Person allein gerechnet
//     code 'kinderabzug_ganz_konkubinat'  Gate 24.09.2026: Konkubinat mit Kindern, ganzer Kinderabzug
// Die Kennungen sind Teil des Formats: nie umbenennen, nur neue dazunehmen.
// Die App liest diese Datei nicht wieder ein (Stand 17.09.2026: kein Import-Pfad). Wer später einen
// Leser baut: Dateien 1.0 tragen an denselben Stellen Strings statt Objekte.
// 1.2 (28.09.2026): calculations.sozialhilfe.rentLimit entfällt (unbelegte Kantonstabelle entfernt),
// effectiveRent ist die ganze erfasste Miete mit Nebenkosten, ohne Limite.
export const DOSSIER_JSON_VERSION = '1.2';
// Schlüssel = Name des Textes unter behoerdenDossier.jsonTexte, Wert = Kennung in der Datei.
export const STEUER_KENNUNG = Object.freeze({
  basisEstv: 'estv_standardabzuege',
  basisDirekt: 'eingetragen_dbst',
  kantonBasis: 'estv_hauptort_ohne_kirchensteuer',
  annahmeOhneDreizehnten: 'ohne_13_monatslohn',
  // IPV (25.09.2026): Partnereinkommen ×12, nach dessen 13. Monatslohn fragt die App nicht.
  annahmePartnerOhneDreizehnten: 'partner_ohne_13_monatslohn',
  // IPV (04.11.2026): Lohn brutto im Profil, gerechnet mit dem Netto-Richtwert (ipvFinanzenNetto).
  annahmeAusBrutto: 'lohn_brutto_netto_geschaetzt',
  annahmeAlleinverdiener: 'alleinverdiener_ehepaar',
  annahmeEinzeln: 'einzeln_konkubinat',
  // Gate 24.09.2026: Konkubinat mit Kindern, ganzer Kinderabzug bei der Person (KS 30, Ziff. 14.8.1).
  annahmeKinderabzugKonkubinat: 'kinderabzug_ganz_konkubinat',
  // K93: Einordnung der ganzen Datei (wie der Hinweis im PDF-Dossier), anredefrei.
  disclaimer: 'orientierung',
});

// t ist die Übersetzungsfunktion der App; ohne t (ältere Aufrufer) steht nur die Kennung in der Datei.
function generateBehoerdenJSONRoh(data, calculations, t) {
  const jt = (k, p) => (t ? t('behoerdenDossier.jsonTexte.' + k, p) : undefined);
  const erl = (k, p, extra) => {
    const text = jt(k, p);
    return { code: STEUER_KENNUNG[k], ...(text !== undefined ? { text } : {}), ...extra };
  };
  const basis = data.basis || {};
  const finanzen = data.finanzen || {};
  const wohnen = data.wohnen || {};
  const versicherungen = data.versicherungen || {};
  const { sozialhilfe, ipv, el, tax } = calculations || {};

  const dossier = {
    schema: 'maloja-plana-dossier',
    version: DOSSIER_JSON_VERSION,
    ...(t ? { textLanguage: t('behoerdenDossier.jsonTexte.sprache') } : {}),
    disclaimer: erl('disclaimer'),
    exportedAt: new Date().toISOString(),
    person: {
      firstName: basis.firstName || '',
      lastName: basis.lastName || '',
      dateOfBirth: basis.dateOfBirth || '',
      ahvNumber: basis.ahv || '',
      nationality: basis.nationality || '',
      civilStatus: basis.maritalStatus || '',
      phone: basis.phone || '',
      email: basis.email || '',
    },
    address: {
      street: wohnen.address || '',
      postalCode: wohnen.postalCode || '',
      city: wohnen.city || '',
      canton: basis.canton || '',
      moveInDate: wohnen.moveInDate || '',
    },
    finances: {
      monthlyIncome: parseFloat(finanzen.monthlyIncome) || 0,
      employmentType: finanzen.employmentType || '',
      employer: finanzen.employer || '',
      rent: parseFloat(wohnen.rentAmount) || 0,
      utilities: parseFloat(wohnen.utilities) || 0,
      securities: parseFloat(finanzen.securitiesValue) || 0,
      otherAssets: parseFloat(finanzen.otherAssets) || 0,
      savings: parseFloat(finanzen.savingsAccount) || 0,
    },
    insurance: {
      insurer: versicherungen.kkInsurer || '',
      model: versicherungen.kkModel || '',
      premium: parseFloat(versicherungen.kkPremium) || 0,
      franchise: versicherungen.franchise || '',
    },
    calculations: {},
  };

  if (sozialhilfe) {
    const vermoegenGrund = sozialhilfe.betragOffen && sozialhilfe.vermoegenUeberFreibetrag > 0;
    dossier.calculations.sozialhilfe = {
      eligible: !!sozialhilfe.eligible && !sozialhilfe.einkommenFehlt,
      einkommenFehlt: !!sozialhilfe.einkommenFehlt,
      grundbedarf: sozialhilfe.grundbedarf || 0,
      effectiveRent: sozialhilfe.effectiveRent || 0,
      effectiveKK: sozialhilfe.effectiveKK || 0,
      totalBedarf: sozialhilfe.totalBedarf || 0,
      income: sozialhilfe.einkommenFehlt ? null : sozialhilfe.income || 0,
      // Lohn brutto erfasst: `income` ist der Netto-Richtwert, nicht der erfasste Betrag.
      einkommenGeschaetzt: !!sozialhilfe.einkommenGeschaetzt && !sozialhilfe.einkommenFehlt,
      efb: sozialhilfe.efb || 0,
      efbEntscheidet: !!sozialhilfe.efbEntscheidet,
      anspruchOffen: !!sozialhilfe.anspruchOffen,
      konkubinatBetragOffen: !!sozialhilfe.konkubinatBetragOffen,
      vermoegenZuerst: !!sozialhilfe.vermoegenZuerst,
      vermoegen: vermoegenGrund ? vermoegenGerundet(data.finanzen, data.basis) : undefined,
      // Gerundet wie die Summe, damit die Teile sie ergeben.
      saeule3b: vermoegenGrund && Number(data.finanzen?.pension3bBalance) > 0 ? Math.round(Number(data.finanzen.pension3bBalance)) : undefined,
      saeule3a: vermoegenGrund && vermoegensFelder(data.finanzen, data.basis).mit3a ? Math.round(Number(data.finanzen.pension3aBalance)) : undefined,
      vermoegensfreibetrag: vermoegenGrund ? sozialhilfe.vermoegensfreibetrag : undefined,
      vermoegensfreibetragBasis: vermoegenGrund && t ? freibetragBasisText(data.basis?.canton, t) : undefined,
      // Wie auf dem Blatt: 3a vorhanden, Geburtsdatum fehlt, darum nicht gezählt (F8-G5).
      saeule3aOhneGeburtsdatum: saeule3aOhneGeburtsdatum(data, sozialhilfe),
      // Nur, wo es das Blatt auch sagt: Sonst stünde die Angabe im JSON ohne Grund (F8-G5).
      vermoegensfreibetragUnbestaetigt: !!sozialhilfe.vfbUnbestaetigt && (vermoegenGrund || !!sozialhilfe.eligible),
      offenText: sozialhilfe.betragOffen && t ? t(sozialhilfe.offenText) : undefined,
      hinweise: (sozialhilfe.hinweise || []).map((k) => (t ? t(k) : k)),
      ohneFreibetrag: !!sozialhilfe.ohneFreibetrag,
      deficit: sozialhilfe.betragOffen || sozialhilfe.efbEntscheidet ? null : sozialhilfe.einkommenFehlt ? null : sozialhilfe.deficit || 0,
      householdSize: sozialhilfe.householdSize || 1,
    };
  }
  if (ipv) {
    // E9: ohne amtlich belegten Kanton gehen keine Beträge in die Datei.
    dossier.calculations.ipv = ipv.belegt === false
      ? { eligible: false, belegt: false, einschaetzung: 'beim-kanton-pruefen', ...(ipv.renteFehlt ? { grund: 'rente-nicht-enthalten' } : {}) }
      : {
          eligible: !!ipv.eligible,
          // Ein Nein nie ohne Grund, auch nicht in der Datei (Rechtsprüfung 02.11.2026).
          ...(!ipv.eligible && ipv.noteKey ? { grund: t ? t(ipv.noteKey, ipv.noteParams) : ipv.noteKey, unterMindestbetrag: ipvUnterMindestbetrag(ipv) } : {}),
          monthlyAmount: ipv.amount || 0,
          annualAmount: (ipv.amount || 0) * 12,
          ...(ipv.annahmen?.ohneDreizehnten || ipv.annahmen?.partnerOhneDreizehnten || ipv.einkommenGeschaetzt ? { assumptions: [
            ...(ipv.annahmen?.ohneDreizehnten ? [erl('annahmeOhneDreizehnten')] : []),
            ...(ipv.annahmen?.partnerOhneDreizehnten ? [erl('annahmePartnerOhneDreizehnten')] : []),
            ...(ipv.einkommenGeschaetzt ? [erl('annahmeAusBrutto')] : []),
          ] } : {}),
        };
  }
  if (el) {
    dossier.calculations.el = { pruefen: !!el.elPruefen };
  }
  if (tax && (tax.total > 0 || tax.kantonal)) {
    dossier.calculations.tax = {
      taxableIncome: tax.taxableIncome || 0,
      // E39: woher das steuerbare Einkommen kommt (für Bund und Kanton dasselbe)
      ...(tax.taxableQuelle ? {
        taxableIncomeBasis: tax.taxableQuelle === 'estv'
          ? erl('basisEstv', { year: tax.datenstand || '' }, tax.datenstand ? { dataVersion: tax.datenstand } : {})
          : erl('basisDirekt'),
      } : {}),
      federalTax: tax.total || 0,
      // E38: ohne Tabellenwert null statt 0 — «nicht geschätzt» ist nicht «keine Steuer».
      cantonalAndMunicipal: tax.kantonal ? tax.kantonal.kantonalUndGemeinde : null,
      totalEstimate: tax.kantonal ? tax.kantonal.total : null,
      ...(tax.kantonal ? {
        cantonalBasis: erl('kantonBasis', { year: tax.datenstand || '', hauptort: tax.kantonal.hauptort }, { ...(tax.datenstand ? { dataVersion: tax.datenstand } : {}), hauptort: tax.kantonal.hauptort }),
      } : {}),
      // R4: Annahmen der Schätzung
      assumptions: [
        ...(tax.annahmen?.ohneDreizehnten ? [erl('annahmeOhneDreizehnten')] : []),
        ...(tax.annahmen?.alleinverdiener ? [erl('annahmeAlleinverdiener')] : []),
        ...(tax.annahmen?.einzeln ? [erl('annahmeEinzeln')] : []),
        ...(tax.annahmen?.kinderabzugGanz ? [erl('annahmeKinderabzugKonkubinat')] : []),
      ],
    };
  }

  return dossier;
}

export function getBehoerdenDossierPreview(data, chapters, t, calculations, vorlaeufig = false) {
  const sections = getBehoerdenSections(data, chapters, t, calculations, vorlaeufig);
  const filledSections = sections.filter(s => s.rows.length > 0 || s.status);

  return {
    name: getFullName(data.basis),
    sections: filledSections,
    generatedAt: new Date().toISOString(),
  };
}

// F8-P4 (Druckprobe 05.11.2026): Lange Werte (Hinweise, Annahmen) standen rechtsbündig als
// Textblock neben dem Feldnamen. Ab dieser Länge stehen sie linksbündig unter dem Feldnamen.
export const BD_LANGER_WERT = 60;

function generateBehoerdenDossierRoh(data, chapters, t, calculations, vorlaeufig = false) {
  const sections = getBehoerdenSections(data, chapters, t, calculations, vorlaeufig);
  const name = getFullName(data.basis) || t('lebensmappe.untitled');
  const now = new Date();
  const dateStr = [
    String(now.getDate()).padStart(2, '0'),
    String(now.getMonth() + 1).padStart(2, '0'),
    now.getFullYear(),
  ].join('.');

  const sectionHtml = sections
    .filter(s => s.rows.length > 0 || s.status)
    .map(s => `
      <div class="bd-section">
        <h2>${esc(s.title)}</h2>
        ${s.status ? `<div class="bd-status" style="color:${s.statusColor || DRUCK.grau}">${esc(s.status)}</div>` : ''}
        ${s.rows.length > 0 ? `<table>
          ${s.rows.map(r => String(r.value ?? '').length > BD_LANGER_WERT ? `
            <tr class="bd-lang">
              <td colspan="2"><div class="bd-label">${esc(r.label)}</div><div class="bd-value-lang${r.bold ? ' bd-bold' : ''}">${esc(r.value)}</div></td>
            </tr>
          ` : `
            <tr>
              <td class="bd-label">${esc(r.label)}</td>
              <td class="bd-value${r.bold ? ' bd-bold' : ''}">${esc(r.value)}</td>
            </tr>
          `).join('')}
        </table>` : ''}
        ${(s.notes || []).map(n => `<p class="bd-note">${esc(n)}</p>`).join('')}
      </div>
    `).join('');

  return `<!DOCTYPE html>
<html lang="${htmlSprache(t)}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(t('behoerdenDossier.title'))} — ${esc(name)}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
      font-size: 13px;
      line-height: 1.6;
      color: ${DRUCK.tinte};
      background: ${DRUCK.papier};
      padding: 40px 20px;
    }
    .bd-container {
      max-width: 640px;
      margin: 0 auto;
      background: ${DRUCK.blatt};
      border: 1px solid ${DRUCK.rand};
      border-radius: 8px;
      padding: 40px 36px;
    }
    .bd-header {
      text-align: center;
      margin-bottom: 32px;
      padding-bottom: 20px;
      border-bottom: 1px solid ${DRUCK.rand};
    }
    .bd-header h1 {
      font-size: 20px;
      font-weight: 600;
      letter-spacing: 0.3px;
      margin-bottom: 4px;
    }
    .bd-header .bd-name {
      font-size: 15px;
      color: ${DRUCK.grau};
      margin-bottom: 2px;
    }
    .bd-header .bd-date {
      font-size: 11px;
      color: ${DRUCK.hell};
    }
    .bd-section {
      margin-bottom: 24px;
    }
    .bd-section h2 {
      font-size: 13px;
      font-weight: 600;
      color: ${DRUCK.grau};
      letter-spacing: 0.3px;
      margin-bottom: 10px;
      padding-bottom: 4px;
      border-bottom: 1px solid ${DRUCK.linie};
    }
    .bd-note {
      font-size: 11px;
      color: ${DRUCK.grau};
      margin: 6px 0 0;
      line-height: 1.4;
    }
    .bd-status {
      font-size: 13px;
      font-weight: 600;
      margin-bottom: 8px;
    }
    table { width: 100%; border-collapse: collapse; }
    tr { border-bottom: 1px solid ${DRUCK.zeile}; }
    tr:last-child { border-bottom: none; }
    td { padding: 5px 0; vertical-align: top; }
    .bd-label { width: 55%; font-size: 12px; color: ${DRUCK.grau}; }
    .bd-value { font-size: 12px; font-weight: 500; text-align: right; }
    .bd-bold { font-weight: 700; }
    .bd-lang .bd-label { width: auto; }
    .bd-value-lang { font-size: 12px; font-weight: 500; text-align: left; margin-top: 2px; line-height: 1.5; }
    .bd-disclaimer {
      background: ${DRUCK.papier};
      border-radius: 6px;
      padding: 10px 14px;
      margin-bottom: 24px;
      font-size: 11px;
      color: ${DRUCK.grau};
      line-height: 1.5;
    }
    .bd-footer {
      margin-top: 32px;
      padding-top: 16px;
      border-top: 1px solid ${DRUCK.rand};
      text-align: center;
      font-size: 10px;
      color: ${DRUCK.hell};
      line-height: 1.6;
    }
    .bd-print-btn {
      display: block;
      margin: 24px auto 0;
      padding: 10px 24px;
      background: ${DRUCK.sand};
      color: ${DRUCK.aufSand};
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 13px;
      font-weight: 500;
    }
    .bd-print-btn:hover { opacity: 0.9; }

    @media print {
      body { background: ${DRUCK.blatt}; padding: 0; }
      .bd-container { border: none; border-radius: 0; padding: 0; max-width: none; }
      .bd-print-btn { display: none; }
      .bd-section { break-inside: avoid; }
      /* F8-P4 (Druckprobe 05.11.2026): Seitenrand 0, damit der Browser keine eigene Kopf- und
         Fusszeile (Datum, «about:blank») druckt (developer.chrome.com/blog/print-margins).
         Den Rand von 2 cm setzt der Behälter selbst, auf jeder Seite (box-decoration-break). */
      @page { margin: 0; size: A4; }
      .bd-container { padding: 2cm; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
      /* Die Schlusszeile bleibt beim letzten Abschnitt, statt allein eine Seite zu füllen. */
      .bd-footer { break-before: avoid; page-break-before: avoid; margin-top: 16px; }
    }
  </style>
</head>
<body>
  <div class="bd-container">
    <div class="bd-header">
      <h1>${esc(t('behoerdenDossier.title'))}</h1>
      <div class="bd-name">${esc(name)}</div>
      <div class="bd-date">${esc(t('behoerdenDossier.generated', { date: dateStr }))}</div>
    </div>

    <div class="bd-disclaimer">
      ${esc(t('behoerdenDossier.disclaimer'))}
    </div>

    ${sectionHtml}

    <div class="bd-footer">
      ${esc(t('behoerdenDossier.footerPrivacy'))}<br>
      ${esc(t('behoerdenDossier.footerCredit'))}
    </div>

    <button class="bd-print-btn" data-druck onclick="window.print()">
      ${esc(t('behoerdenDossier.printAction'))}
    </button>
  </div>
</body>
</html>`;
}

// Dokument verlässt die App: immer mit echten Beträgen (utils/geld.js, Sichtschutz).
export function generateLebensmappe(...args) {
  return mitEchtenBetraegen(() => generateLebensmappeRoh(...args));
}
export function generateNotfallDossier(...args) {
  return mitEchtenBetraegen(() => generateNotfallDossierRoh(...args));
}
export function generateBehoerdenDossier(...args) {
  return mitEchtenBetraegen(() => generateBehoerdenDossierRoh(...args));
}
export function generateBehoerdenJSON(...args) {
  return mitEchtenBetraegen(() => generateBehoerdenJSONRoh(...args));
}
