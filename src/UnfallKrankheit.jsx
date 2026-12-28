import React from 'react';
import { text, weight, space, radius, leading } from './config/tokens.js';
import { AblaufContainer, AblaufStep, AblaufLink, AblaufFooter, ablaufStyles, ablaufTexte } from './AblaufSchale.jsx';
import { Beleg } from './components/AblaufBilder.jsx';
import { hinweisZeichen } from './IconSystem.jsx';
import { GlossarText } from './GlossarBegriff.jsx';

// Unfall oder Krankheit — was tun? Der 4. geführte Ablauf auf der Schale.
// Ruhige Orientierung: zuerst der Notfall (Nummern), dann der zentrale Schweizer
// Zusammenhang „wer zahlt?" (UVG bei Unfall vs. KVG bei Krankheit), dann
// Arbeitsunfähigkeit, dann Belege sichern. KEIN medizinischer/rechtlicher Rat.

// Schweizer Notrufnummern — bewusst die medizinisch relevanten zuerst.
const EMERGENCY = [
  { num: '144', key: 'sani' },
  { num: '1414', key: 'rega' },
  { num: '145', key: 'tox' },
  // Kapitel 7, Gestaltung B (10.11.2026): 117 fehlte hier, auf der Kapitelseite steht sie im Ernstfall-Knopf.
  { num: '117', key: 'polizei' },
  { num: '112', key: 'euro' },
];

export const UnfallKrankheit = ({ palette, t, chapters, onNavigate }) => {
  // Kapitel-Index über den Schlüssel auflösen (nicht hartkodieren) — robust gegen Umsortierung.
  const chapterIdx = (key) => (chapters ? chapters.findIndex(ch => ch.key === key) : -1);
  const { warnung, mehr } = ablaufTexte(palette, t);
  const s = {
    ...ablaufStyles(palette),
    cardWrap: { display: 'flex', flexWrap: 'wrap', gap: space.sm + 'px', marginTop: space.sm + 'px' },
    card: { flex: '1 1 240px', padding: space.md + 'px', background: palette.up, borderRadius: radius.lg, border: '1px solid ' + palette.border },
    cardTitle: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text, marginBottom: '4px' },
    cardText: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal },
    telList: { display: 'flex', flexDirection: 'column', gap: '8px', marginTop: space.sm + 'px' },
    // Kapitel 7, Gestaltung B (10.11.2026): Knöpfe von 48 px statt 19 px hoher Textlinks — wer zitternd tippt,
    // soll nicht die Nummer daneben treffen. Rand in palette.mid (3:1 gegen den Grund).
    tel: { display: 'flex', alignItems: 'center', gap: space.sm + 'px', minHeight: '48px', boxSizing: 'border-box', padding: space.sm + 'px ' + space.md + 'px', borderRadius: radius.md, border: '1px solid ' + palette.mid, background: palette.surface, fontSize: text.body, color: palette.text, fontWeight: weight.semi, textDecoration: 'none', fontFamily: 'inherit' },
    telNummer: { minWidth: '3.2em', color: palette.sandDeep, fontVariantNumeric: 'tabular-nums' },
  };

  return React.createElement(AblaufContainer, {
    palette, t, onNavigate, ablauf: 'unfallkrankheit', icon: 'ereignisUnfall',
    title: t('unfallKrankheit.title'),
    intro: t('unfallKrankheit.intro'),
  },
    // ── Schritt 1 — Im Notfall zuerst ──
    React.createElement(AblaufStep, { palette, title: t('unfallKrankheit.step1Title') },
      React.createElement('p', { style: s.stepText }, t('unfallKrankheit.step1Text')),
      React.createElement('div', { style: s.telList },
        EMERGENCY.map(e => React.createElement('a', {
          key: e.key, href: 'tel:' + e.num, style: s.tel,
        }, React.createElement('span', { style: s.telNummer }, e.num), t('unfallKrankheit.num_' + e.key)))
      ),
      React.createElement('div', { style: s.note }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('unfallKrankheit.step1Note'))),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('unfallKrankheit.step1Link'), onClick: () => onNavigate('notfalleinstieg') })
    ),

    // ── Schritt 2 — Wer zahlt? (Unfall = UVG, Krankheit = KVG) ──
    React.createElement(AblaufStep, { palette, title: t('unfallKrankheit.step2Title') },
      React.createElement('p', { style: s.stepText }, t('unfallKrankheit.step2Intro')),
      React.createElement(Beleg, { palette, t, ns: 'unfallKrankheit', notizKey: null, posten: [['arbeit', 'ja'], ['ab8', 'ja'], ['unter8', 'nein'], ['ohne', 'nein'], ['alv', 'ja']] }),
      warnung('unfallKrankheit.bild.belegAchtung'),
      React.createElement('div', { style: s.cardWrap },
        React.createElement('div', { style: s.card },
          React.createElement('div', { style: s.cardTitle }, t('unfallKrankheit.step2UnfallTitle')),
          mehr('unfallKrankheit.step2UnfallText')
        ),
        React.createElement('div', { style: s.card },
          React.createElement('div', { style: s.cardTitle }, t('unfallKrankheit.step2KrankheitTitle')),
          React.createElement('div', { style: s.cardText }, t('unfallKrankheit.step2KrankheitText'))
        )
      ),
      React.createElement('div', { style: s.note }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('unfallKrankheit.step2Note')))
    ),

    // ── Schritt 3 — Wenn du nicht arbeiten kannst ──
    React.createElement(AblaufStep, { palette, title: t('unfallKrankheit.step3Title') },
      React.createElement('p', { style: s.stepText }, t('unfallKrankheit.step3Text')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('unfallKrankheit.step3Link'), onClick: () => onNavigate('chapter', chapterIdx('versicherungen')) }),
      // Gegenstück zu iv → unfallkrankheit: das Taggeld steht in beiden Abläufen.
      onNavigate && React.createElement(AblaufLink, { palette, label: t('unfallKrankheit.step3LinkIv'), onClick: () => onNavigate('iv') })
    ),

    // ── Schritt 4 — Belege sammeln & ablegen ──
    React.createElement(AblaufStep, { palette, title: t('unfallKrankheit.step4Title') },
      React.createElement('p', { style: s.stepText }, t('unfallKrankheit.step4Text')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('unfallKrankheit.step4LinkScan'), onClick: () => onNavigate('kk') }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('unfallKrankheit.step4LinkAblage'), onClick: () => onNavigate('tresor', undefined, 'versicherungen') })
    ),

    React.createElement(AblaufFooter, { palette, t, quelle: t('unfallKrankheit.quelle'), notes: [t('unfallKrankheit.footerOrientation'), t('trust.localOnly')] })
  );
};

export default UnfallKrankheit;
