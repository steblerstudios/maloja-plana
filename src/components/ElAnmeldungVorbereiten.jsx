import React from 'react';
import { ExternerLink } from './ExternerLink.jsx';
import { knopfStil } from './PrimaryButton.jsx';
import { hinweisZeichen } from '../IconSystem.jsx';
import { text, weight, leading, space, radius } from '../config/tokens.js';
import { openPrintWindow } from '../utils/helpers.js';
import { htmlSprache } from '../utils/htmlSprache.js';
import { elStelleFuer } from '../data/elStellen.js';
import { elVorbereitungsblatt } from '../utils/elVorbereitungsblatt.js';

// EL-Stelle des Wohnkantons und Vorbereitungsblatt (Punkt A, Plan weplus-luecken-2026-12.md).
// Liest nur `data`, schreibt nichts: kein Speicher, kein Netz. Das Blatt öffnet als Druckfenster.
// Gestaltung: Variante 1 aus dem Vergleich vom 21.12.2026 (Stebler Studios): Stelle in Schritt 3, darunter der Knopf.
export const ElAnmeldungVorbereiten = ({ palette, t, data }) => {
  const canton = data?.basis?.canton || '';
  const stelle = canton ? elStelleFuer(canton, data?.wohnen?.city) : null;
  const lang = htmlSprache(t);
  const klein = { fontSize: text.sm, color: palette.mid, lineHeight: leading.relaxed, margin: 0 };
  const linkStil = { color: palette.text, fontSize: text.sm, fontWeight: weight.medium, textDecoration: 'underline', textUnderlineOffset: '3px' };

  const oeffnen = () => openPrintWindow(elVorbereitungsblatt(data, t, { lang }));

  const stelleBlock = React.createElement('div', {
    'data-el-stelle': canton || 'offen',
    style: { background: palette.up, borderRadius: radius.lg, padding: space.md + 'px', marginTop: space.sm + 'px' },
  },
    React.createElement('p', { style: { ...klein, fontSize: text.xs, letterSpacing: '0.3px' } }, t('elBlatt.screen.stelleTitel')),
    !stelle && React.createElement('p', { style: { ...klein, color: palette.text, marginTop: space.xs + 'px' } }, t('elBlatt.screen.ohneKanton')),
    stelle && React.createElement('p', { style: { margin: space.xs + 'px 0 0', fontSize: text.body, fontWeight: weight.semi, color: palette.text } },
      stelle.gemeinde ? t('elBlatt.screen.gemeinde') : stelle.name),
    stelle && !stelle.gemeinde && stelle.telefon && React.createElement('p', { style: { ...klein, marginTop: '2px' } }, t('elBlatt.telefon') + ' ' + stelle.telefon),
    stelle && React.createElement('p', { style: { margin: space.sm + 'px 0 0' } },
      React.createElement(ExternerLink, { t, href: stelle.formular || stelle.seite, style: linkStil },
        stelle.formular ? t('elBlatt.formular') : t('elBlatt.seite'))),
    stelle && !stelle.gemeinde && React.createElement('p', { style: { ...klein, marginTop: space.xs + 'px' } }, t('elBlatt.einreichen.' + (stelle.einreichen || 'direkt')))
  );

  return React.createElement('div', { style: { marginTop: space.sm + 'px' } },
    stelleBlock,
    React.createElement('button', {
      type: 'button', onClick: oeffnen,
      style: { ...knopfStil(palette, 'neben'), marginTop: space.md + 'px', width: '100%' },
    }, hinweisZeichen('drucker', 16), t('elBlatt.screen.knopf')),
    React.createElement('p', { style: { ...klein, fontSize: text.xs, marginTop: space.xs + 'px' } }, t('elBlatt.screen.knopfHinweis'))
  );
};

export default ElAnmeldungVorbereiten;
