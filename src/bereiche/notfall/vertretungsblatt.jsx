import React, { useState } from 'react';
import { text, weight, space, radius, leading, visuallyHiddenStyle } from '../../config/tokens.js';
import { knopfStil, PrimaryButton } from '../../components/PrimaryButton.jsx';
import { PageTitle } from '../../components/Heading.jsx';
import { Brotkrume } from '../../components/Brotkrume.jsx';
import { Icon, hinweisZeichen } from '../../IconSystem.jsx';
import { getFullName } from '../../config/constants.js';
import { openPrintWindow, formatDE, inDays } from '../../utils/helpers.js';
import { useVorlaeufig } from '../../hooks/vorlaeufigContext.js';
import { vertretungLesen, vertretungBereinigt, vertretungHatInhalt, vertretungDruckHtml, VERTRETUNG_MAX } from './vertretung.js';

// «Wer übernimmt, wenn ich ausfalle?» (Entscheid Stebler Studios 21.12.2026, Variante A): fünfte Notfall-Unterlage im
// Kapitel Gesundheit. Vier Fragen: wen ich betreue · was täglich nötig ist · wer einspringt · wo die Unterlagen
// liegen. Gespeichert in data.notfall.vertretung, nur auf dem Gerät; im Beispiel und beim Ausprobieren bleibt
// nichts (main.jsx `updateData` schreibt dann nicht). Druck als eigenes Blatt, leere Teile als Linien.

const leereBetreut = () => ({ name: '', beziehung: '', ort: '' });
const leereEinspringen = () => ({ name: '', telefon: '', wofuer: '' });

export const Vertretungsblatt = ({ palette, t, data, onUpdateData, onNavigate }) => {
  const h = React.createElement;
  const vorlaeufig = useVorlaeufig();
  const [v, setV] = useState(() => {
    const l = vertretungLesen(data?.notfall);
    return {
      ...l,
      betreute: l.betreute.length ? l.betreute : [leereBetreut()],
      einspringen: l.einspringen.length ? l.einspringen : [leereEinspringen()],
    };
  });
  const [druckFehler, setDruckFehler] = useState(false);

  const setze = (neu) => {
    setV(neu);
    if (onUpdateData) onUpdateData('notfall', 'vertretung', vertretungBereinigt(neu));
  };
  const zeileSetzen = (liste, i, feld, wert) => setze({ ...v, [liste]: v[liste].map((z, j) => (j === i ? { ...z, [feld]: wert } : z)) });
  const zeileDazu = (liste, leer) => v[liste].length < VERTRETUNG_MAX && setze({ ...v, [liste]: [...v[liste], leer()] });
  const zeileWeg = (liste, i, leer) => {
    const rest = v[liste].filter((_, j) => j !== i);
    setze({ ...v, [liste]: rest.length ? rest : [leer()] });
    // Der Knopf verschwindet: Fokus auf «Weitere …» derselben Liste, sonst fiele er an den Seitenanfang.
    setTimeout(() => { const k = typeof document !== 'undefined' && document.getElementById('mp-vertretung-' + liste + '-dazu'); if (k) k.focus(); }, 0);
  };

  const drucken = () => {
    const html = vertretungDruckHtml(v, t, { name: getFullName(data?.basis), datum: formatDE(inDays(0)) });
    try { openPrintWindow(html); setDruckFehler(false); } catch { setDruckFehler(true); }
  };

  const leise = { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal, margin: '0 0 ' + space.sm + 'px' };
  const karte = { padding: space.md + 'px', background: palette.surface, color: palette.text, border: '1px solid ' + palette.border, borderRadius: radius.lg, marginBottom: space.md + 'px' };
  const feldStil = { width: '100%', boxSizing: 'border-box', padding: '12px 12px', minHeight: '44px', borderRadius: radius.md, border: '1px solid ' + palette.feldrand, background: palette.up, color: palette.text, fontFamily: 'inherit', fontSize: text.body };
  const labelStil = { display: 'block', fontSize: text.sm, color: palette.mid, margin: space.sm + 'px 0 ' + space.xs + 'px' };
  const nebenKnopf = { ...knopfStil(palette, 'neben'), color: palette.text };
  const frage = (id, key, satzKey, inhalt) => h('section', { 'data-teil': 'vertretung-' + id, 'aria-labelledby': 'mp-vertretung-' + id, style: karte },
    h('h3', { id: 'mp-vertretung-' + id, style: { margin: '0 0 ' + space.xs + 'px', fontSize: text.base, fontWeight: weight.semi, color: palette.text } }, t(key)),
    satzKey && h('p', { style: leise }, t(satzKey)),
    inhalt);
  const eingabe = (id, label, wert, onWert, art = 'text', extra = {}) => h('div', { key: id },
    h('label', { htmlFor: id, style: labelStil }, label),
    h(art === 'textarea' ? 'textarea' : 'input', { id, value: wert, onChange: (e) => onWert(e.target.value),
      ...(art === 'textarea' ? { rows: 4, style: { ...feldStil, resize: 'vertical', lineHeight: leading.normal } } : { type: art, style: feldStil }), ...extra }));

  const listenTeil = (liste, felder, leer, dazuKey, wegKey) => h('div', null,
    v[liste].map((z, i) => h('fieldset', { key: liste + i, 'data-zeile': liste, style: { minWidth: 0, border: 'none', borderTop: i > 0 ? '1px solid ' + palette.border : 'none', margin: 0, padding: (i > 0 ? space.sm : 0) + 'px 0 ' + space.xs + 'px' } },
      h('legend', { style: visuallyHiddenStyle }, t('vertretung.' + liste + '.zeile', { n: i + 1 })),
      felder.map(([feld, art, auto, modus]) => eingabe('mp-vertretung-' + liste + '-' + i + '-' + feld, t('vertretung.feld.' + feld), z[feld], (w) => zeileSetzen(liste, i, feld, w), art, { ...(auto ? { autoComplete: auto } : {}), ...(modus ? { inputMode: modus } : {}) })),
      (v[liste].length > 1 || Object.values(z).some((w) => w.trim())) && h('button', { type: 'button', onClick: () => zeileWeg(liste, i, leer), style: { ...nebenKnopf, marginTop: space.xs + 'px' } },
        t(wegKey, { name: z.name.trim() || t('vertretung.' + liste + '.zeile', { n: i + 1 }) })))),
    v[liste].length < VERTRETUNG_MAX && h('button', { type: 'button', id: 'mp-vertretung-' + liste + '-dazu', onClick: () => zeileDazu(liste, leer), style: { ...nebenKnopf, marginTop: space.sm + 'px' } }, h('span', { 'aria-hidden': 'true' }, '+ '), t(dazuKey)));

  return h('div', { 'data-ansicht': 'vertretung', style: { maxWidth: '560px' } },
    onNavigate && React.createElement(Brotkrume, { palette, t, view: 'vertretung', onNavigate }),
    h(PageTitle, { palette, icon: h(Icon, { name: 'ereignisPflege', size: 22 }), style: { marginBottom: space.sm + 'px' } }, t('vertretung.title')),
    h('p', { style: { ...leise, fontSize: text.body, color: palette.text } }, t('vertretung.intro')),
    vorlaeufig && h('p', { 'data-teil': 'vertretung-vorlaeufig', style: leise }, t('vertretung.vorlaeufig')),

    frage('betreute', 'vertretung.betreute.titel', 'vertretung.betreute.satz',
      listenTeil('betreute', [['name', 'text', 'off'], ['beziehung', 'text'], ['ort', 'text']], leereBetreut, 'vertretung.betreute.dazu', 'vertretung.entfernen')),
    frage('taeglich', 'vertretung.taeglich.titel', 'vertretung.taeglich.satz',
      eingabe('mp-vertretung-taeglich', t('vertretung.taeglich.label'), v.taeglich, (w) => setze({ ...v, taeglich: w }), 'textarea')),
    frage('einspringen', 'vertretung.einspringen.titel', 'vertretung.einspringen.satz',
      listenTeil('einspringen', [['name', 'text', 'off'], ['telefon', 'tel', 'off', 'tel'], ['wofuer', 'text']], leereEinspringen, 'vertretung.einspringen.dazu', 'vertretung.entfernen')),
    frage('unterlagen', 'vertretung.unterlagen.titel', 'vertretung.unterlagen.satz',
      eingabe('mp-vertretung-unterlagen', t('vertretung.unterlagen.label'), v.unterlagen, (w) => setze({ ...v, unterlagen: w }), 'textarea')),

    h('div', { 'data-teil': 'vertretung-druck', style: { margin: space.md + 'px 0' } },
      h(PrimaryButton, { palette, onClick: drucken, icon: h(Icon, { name: 'drucker', size: 16 }), style: { width: '100%', padding: '12px' } }, t('vertretung.drucken')),
      h('p', { style: { ...leise, marginTop: space.sm + 'px' } }, t(vertretungHatInhalt(v) ? 'vertretung.druckSatz' : 'vertretung.druckLeer')),
      druckFehler && h('p', { role: 'alert', style: { ...leise, color: palette.text, fontWeight: weight.semi } }, hinweisZeichen('warning'), ' ', t('vertretung.druckFehler'))),
    h('p', { style: { ...leise, fontSize: text.xs } }, t('trust.localOnly')),
    onNavigate && h('button', { type: 'button', onClick: () => onNavigate('pflege'), style: { ...nebenKnopf, marginBottom: space.lg + 'px' } }, t('vertretung.zumPflegeAblauf') + ' ›')
  );
};

export default Vertretungsblatt;
