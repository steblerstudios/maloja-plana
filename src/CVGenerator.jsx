import React, { useState } from 'react';
import { PageTitle } from './components/Heading.jsx';
import { generateCVTemplate, PERSOENLICH_FELDER, generateCVHTML, generateJSONResume, downloadCVAsHTML, downloadCVAsJSON } from './cvGenerator.js';
import { Icon, hinweisZeichen } from './IconSystem.jsx';
import { ExportVorschau } from './components/ExportVorschau.jsx';
import { LebenslaufBlatt, lebenslaufInhalt } from './components/LebenslaufVorschau.jsx';
import { text, radius, space, weight } from './config/tokens.js';
import { CHAPTER_KEYS } from './config/constants.js';
import { ZielHinweis } from './components/ExternerLink.jsx';
import { ansichtIkon } from './config/ansichtenRegister.js';
import { openPrintWindow } from './utils/helpers.js';
import PrimaryButton, { knopfStil, linkStil } from './components/PrimaryButton.jsx';

// Lebenslauf (F7-R5, 31.10.2026): das Blatt aus dem Kapitel Ausbildung, «Als PDF drucken» als Hauptweg, HTML und
// JSON klein unter «Weitere Formate». Vorher eine Datenmaske mit drei gleich lauten Knöpfen.
export const CVGenerator = ({ palette, t, data, onNavigate }) => {
  // Export-Vorschau (K20): null | 'druck' | 'html' | 'json' — erst zeigen, was im Dokument steht. Das Blatt zeigt
  // weniger als der Druck (Geburtsdatum, Nationalität, Zivilstand — abwählbar, s. u.): darum auch vor dem Drucken.
  const [vorschau, setVorschau] = useState(null);
  const [alsDatei, setAlsDatei] = useState(false);
  const zweitKnopf = knopfStil(palette, 'neben');

  // Kapitel 5, K: Geburtsdatum, Nationalität, Zivilstand sind freiwillig — abwählbar, Standard an (wie bisher).
  const [persoenlich, setPersoenlich] = useState({});
  const cv = generateCVTemplate(data, t, persoenlich);
  const vorhanden = generateCVTemplate(data, t).personal;
  const wahlFelder = PERSOENLICH_FELDER.filter((f) => vorhanden[f] && String(vorhanden[f]).trim());
  const wahlLabel = { dateOfBirth: 'cv.labelDob', nationality: 'cv.labelNationality', maritalStatus: 'cv.labelMaritalStatus' };
  const inhalt = lebenslaufInhalt(t, data.ausbildung, data);

  // Aus dem App-Fenster drucken (die CSP sperrt Inline-Handler im Druckfenster), wie beim Flyer.
  const drucken = () => {
    const win = openPrintWindow(generateCVHTML(cv, t), { meldet: false }); // sagt es selbst, s. u.
    if (win) {
      const bereit = win.document.fonts ? win.document.fonts.ready : Promise.resolve();
      bereit.then(() => { win.focus(); win.print(); });
    } else setAlsDatei(true); // Druckfenster blockiert: openPrintWindow hat die Datei gespeichert, das sagen.
  };
  const weiter = () => {
    const art = vorschau;
    setVorschau(null);
    if (art === 'json') downloadCVAsJSON(data, t);
    else if (art === 'html') downloadCVAsHTML(cv, t);
    else drucken();
  };
  const ergaenzen = onNavigate && React.createElement('button', {
    type: 'button', className: 'mp-link', onClick: () => onNavigate('chapter', CHAPTER_KEYS.indexOf('ausbildung')),
    // Fassung 9 (M2): führt nur ins Kapitel → Link.
    style: { ...linkStil(palette), display: 'block', minHeight: '44px', marginTop: space.sm + 'px', fontSize: text.sm },
  }, t('cv.ergaenzen') + ' ›');

  return React.createElement('div', { style: { maxWidth: '720px', background: palette.surface, padding: '24px', borderRadius: radius.lg, border: '1px solid ' + palette.border } },
    React.createElement(PageTitle, { palette, icon: React.createElement(Icon, { name: ansichtIkon('cv'), size: 22 }), style: { marginBottom: space.md } }, t('cv.title')),

    !inhalt && React.createElement('div', { 'data-teil': 'lebenslauf-leer' },
      React.createElement('p', { style: { fontSize: text.sm, color: palette.text, margin: 0 } }, t('cv.leer')),
      ergaenzen),

    inhalt && React.createElement(React.Fragment, null,
      React.createElement(LebenslaufBlatt, { palette, inhalt, ebene: 3 }),
      wahlFelder.length > 0 && React.createElement('fieldset', { 'data-teil': 'persoenlich-wahl', style: { border: 0, padding: 0, margin: space.md + 'px 0 0' } },
        React.createElement('legend', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, padding: 0, marginBottom: '2px' } }, t('cv.persoenlichTitel')),
        React.createElement('p', { id: 'cv-persoenlich-hinweis', style: { fontSize: text.xs, color: palette.mid, margin: '0 0 ' + space.xs + 'px' } }, t('cv.persoenlichHinweis')),
        wahlFelder.map((f) => React.createElement('label', { key: f, htmlFor: 'cv-mit-' + f, style: { display: 'flex', alignItems: 'center', gap: '8px', minHeight: '44px', fontSize: text.sm, color: palette.text, cursor: 'pointer' } },
          React.createElement('input', {
            id: 'cv-mit-' + f, type: 'checkbox', checked: persoenlich[f] !== false, 'aria-describedby': 'cv-persoenlich-hinweis',
            onChange: (ev) => setPersoenlich((alt) => ({ ...alt, [f]: ev.target.checked })),
          }),
          t(wahlLabel[f]) + ': ' + vorhanden[f]))),
      React.createElement(PrimaryButton, {
        palette, onClick: () => setVorschau('druck'),
        style: { width: '100%', minHeight: '44px', margin: space.md + 'px 0 ' + space.xs + 'px' },
        icon: React.createElement(Icon, { name: 'drucker', size: 16 }),
      }, t('cv.pdfDrucken')),
      React.createElement('p', { style: { fontSize: text.xs, color: palette.mid, margin: '0 0 ' + space.sm + 'px' } }, t('cv.pdfHinweis')),
      vorschau === 'druck' && vorschauBox(),
      React.createElement('div', { role: 'status', style: { fontSize: text.sm, color: palette.text } }, alsDatei && t('cv.alsDatei')),
      ergaenzen),

    React.createElement('details', { 'data-teil': 'weitere-formate', style: { marginBottom: space.sm + 'px' } },
      React.createElement('summary', { style: { cursor: 'pointer', padding: '12px 0', fontSize: text.sm, color: palette.mid } }, t('cv.weitereFormate')),
      React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: space.sm, marginBottom: space.sm + 'px' } },
        React.createElement('button', { type: 'button', onClick: () => setVorschau('html'), style: zweitKnopf },
          React.createElement(ZielHinweis, { t, art: 'download' }), t('cv.downloadHtml')),
        React.createElement('button', { type: 'button', onClick: () => setVorschau('json'), title: t('cv.downloadJsonHint'), style: zweitKnopf },
          '{ } ' + t('cv.downloadJson'))),
      (vorschau === 'html' || vorschau === 'json') && vorschauBox()),

    React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.md + 'px' } }, hinweisZeichen(), t('trust.localOnly'))
  );

  // Export-Vorschau (K20) direkt unter dem Knopf, der sie geöffnet hat.
  function vorschauBox() {
    return React.createElement('div', { style: { marginBottom: space.md } },
      React.createElement(ExportVorschau, {
        palette, t,
        art: vorschau === 'json' ? 'cvJson' : 'cvHtml',
        quelle: vorschau === 'json' ? { resume: generateJSONResume(data, t) } : { cv, data },
        onWeiter: weiter,
        onZurueck: () => setVorschau(null),
      }));
  }
};

export default CVGenerator;
