import React, { useState } from 'react';
import { AblaufContainer, AblaufStep, AblaufLink, AblaufFooter, FristButton, ablaufStyles } from './AblaufSchale.jsx';
import { PflegeEntloehnung } from './PflegeEntloehnung.jsx';
import { HilflosenRechner } from './HilflosenRechner.jsx';
import { PflegeUebersicht } from './PflegeUebersicht.jsx';
import { naechsteAnmeldeErinnerung } from './data/pflegeUebersicht.js';

// Pflegende Angehörige — geführter Ablauf, der die oft übersehenen Ansprüche bündelt:
// Betreuungsgutschrift (AHV, hebt die eigene Rente), Betreuungsentschädigung (EO,
// bezahlter Urlaub), Hilflosenentschädigung der gepflegten Person, sowie Entlastung
// und Beratung. Pflege, die still geleistet wird, bleibt sonst unbeachtet.
// Kein Rat — Orientierung, keine Rechts- oder Medizinberatung.

export const PflegeAblauf = ({ palette, t, lang, data, onNavigate }) => {
  const s = ablaufStyles(palette);
  // Ergebnisse der beiden Rechner für die Übersicht (Setter sind stabil → keine Render-Schleife).
  const [lohn, setLohn] = useState(null);
  const [he, setHe] = useState(null);

  return React.createElement(AblaufContainer, {
    palette, t, onNavigate, ablauf: 'pflege', icon: 'ereignisPflege',
    title: t('pflege.title'),
    intro: t('pflege.intro'),
  },
    // Schritt 1 — Betreuungsgutschrift der AHV (hebt die eigene spätere Rente)
    React.createElement(AblaufStep, { palette, title: t('pflege.step1Title'), icon: 'vorsorge' },
      React.createElement('p', { style: s.stepText }, t('pflege.step1Text')),
      // Jährliche Erinnerung (Entscheid Stebler Studios 21.12.2026, Variante a): 15. Januar als Vorschlag, kein Stichtag.
      React.createElement('p', { style: s.stepText }, t('pflege.erinnerung.text')),
      React.createElement(FristButton, {
        palette, t, onNavigate,
        buttonLabel: t('pflege.erinnerung.button'),
        doneLabel: t('pflege.erinnerung.done'),
        calendarLabel: t('pflege.erinnerung.kalender'),
        reminder: {
          title: t('pflege.erinnerung.titel'),
          dueDate: naechsteAnmeldeErinnerung(),
          category: 'insurance',
          recurrence: 'yearly',
          notes: t('pflege.erinnerung.notiz'),
        },
      }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('pflege.step1Link'), onClick: () => onNavigate('vorsorge') })
    ),
    // Schritt 2 — Entlöhnung: pflegende Angehörige können angestellt und bezahlt werden (Orientierungs-Rechner)
    React.createElement(AblaufStep, { palette, title: t('pflege.stepLohnTitle'), icon: 'money' },
      React.createElement('p', { style: s.stepText }, t('pflege.stepLohnText')),
      React.createElement(PflegeEntloehnung, { palette, t, onErgebnis: setLohn })
    ),
    // Schritt 3 — Betreuungsentschädigung (EO): bezahlter Urlaub für die Pflege
    React.createElement(AblaufStep, { palette, title: t('pflege.step2Title') },
      React.createElement('p', { style: s.stepText }, t('pflege.step2Text')),
      // OR Art. 329i (Betreuungsurlaub krankes Kind) und Art. 336c Abs. 1 Bst. cquater, Fedlex gelesen 21.12.2026
      React.createElement('p', { style: s.stepText }, t('pflege.step2Urlaub')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('pflege.step2Link'), onClick: () => onNavigate('eo') })
    ),
    // Schritt 4 — Hilflosenentschädigung der gepflegten Person (finanziert Betreuung), mit Rechner
    React.createElement(AblaufStep, { palette, title: t('pflege.step3Title'), icon: 'ergaenzungsleistungen' },
      React.createElement('p', { style: s.stepText }, t('pflege.step3Text')),
      React.createElement(HilflosenRechner, { palette, t, lang, data, fuerStandard: 'andere', onErgebnis: setHe })
    ),
    // Schritt 5 — Was zusammenkommt: drei getrennte Zeilen, kein Gesamttotal (data/pflegeUebersicht.js)
    React.createElement(AblaufStep, { palette, title: t('pflege.uebersicht.title') },
      React.createElement('p', { style: s.stepText }, t('pflege.uebersicht.text')),
      React.createElement(PflegeUebersicht, { palette, t, lohn, he }),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('pflege.uebersicht.linkVorsorge'), onClick: () => onNavigate('vorsorge') })
    ),
    // Schritt 6 — Entlastung & Beratung: du musst es nicht allein tragen
    React.createElement(AblaufStep, { palette, title: t('pflege.step4Title') },
      React.createElement('p', { style: s.stepText }, t('pflege.step4Text')),
      onNavigate && React.createElement(AblaufLink, { palette, label: t('pflege.step4Link'), onClick: () => onNavigate('situationen') }),
      // «Wer übernimmt, wenn ich ausfalle?» wohnt im Kapitel Gesundheit (Entscheid 21.12.2026, Variante A).
      onNavigate && React.createElement(AblaufLink, { palette, label: t('pflege.vertretungLink'), onClick: () => onNavigate('vertretung') })
    ),
    React.createElement(AblaufFooter, { palette, t, quelle: t('pflege.quelle'), notes: [t('pflege.footerNote'), t('trust.localOnly')] })
  );
};

export default PflegeAblauf;
