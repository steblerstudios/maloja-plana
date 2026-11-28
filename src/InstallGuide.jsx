import React, { useState, useRef } from 'react';
import { PageTitle, PanelTitle } from './components/Heading.jsx';
import { PrimaryButton, knopfStil, linkStil } from './components/PrimaryButton.jsx';
import { text, weight, leading, space, radius } from './config/tokens.js';
import { Icon, aufklappZeichen, hinweisZeichen } from './IconSystem.jsx';
import { GERAETE, aktuellesGeraet, laeuftAlsApp } from './utils/geraetErkennung.js';
// Eine Quelle für «jetzt installieren» — sie liegt beim Dashboard-Hinweis,
// weil beide Nutzer nachgeladen sind und nichts davon ins Startbundle darf.
import { installAusloesen } from './InstallHinweis.jsx';
import { InstallBild, hatBilder } from './components/InstallBilder.jsx';

// ─── Als App installieren ─────────────────────────────────────────────────────
//
// Warum es diese Seite gibt: Maloja Plana IST installierbar (manifest.json,
// Service Worker), aber der Installieren-Knopf im Dashboard hängt an
// `beforeinstallprompt` — einem Ereignis, das es nur in Chromium gibt. Auf jedem
// iPhone, in Safari am Mac und in Firefox erschien er nie. Wer dort wissen
// wollte, wie man die App aufs Gerät bekommt, fand im ganzen Produkt einen
// einzigen Halbsatz: «zum Homescreen hinzufügen» (FAQ, Antwort 6) — ohne zu
// sagen, wo dieser Weg beginnt.
//
// Aufbau bewusst editorial statt Kachel-Raster: eine Seite zum Lesen, oben der
// Weg für das Gerät in der Hand, darunter eingeklappt die anderen. Kein Gefühl
// von Produkt-Onboarding, sondern von Anleitung.

const Abschnitt = ({ title, children, palette }) =>
  React.createElement('div', { style: { marginBottom: space['2xl'] + 'px' } },
    React.createElement(PanelTitle, {
      palette,
      style: {
        marginBottom: space.sm + 'px', letterSpacing: '0.2px',
        paddingBottom: space.sm + 'px', borderBottom: '1px solid ' + palette.border,
      },
    }, title),
    React.createElement('div', {
      style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.relaxed },
    }, children)
  );

// Nummerierte Schritte. Die Ziffern tragen die Orientierung, deshalb stehen sie
// ruhig in der Sand-Farbe und nicht in einem gefüllten Kreis (das wäre
// Produkt-Onboarding-Sprache).
const Schritte = ({ items, palette }) =>
  React.createElement('ol', {
    style: { margin: '0 0 ' + space.sm + 'px 0', paddingInlineStart: '24px' },
  }, (items || []).map((zeile, i) =>
    React.createElement('li', {
      key: i,
      style: { margin: '0 0 ' + space.sm + 'px 0', color: palette.text, lineHeight: leading.relaxed },
    }, zeile)
  ));

// ─── Geführt: ein Schritt nach dem anderen, mit Bild ──────────────────────────
//
// Rundgang Grössen/Weissraum (28.11.2026): «So geht es» soll sich wie der Start
// anfühlen — ein Schritt, ein kleines Handy mit der markierten Stelle, Punkte für
// den Weg, «Weiter»/«Zurück». Bedienmuster aus dem Willkommens-Rundgang (Tour.jsx),
// aber in der Seite statt als Overlay: die Anleitung ist zum Lesen da, nicht zum
// Wegklicken. Der Text ist derselbe wie in der Liste (`install.schritte.*`) — das
// Bild deutet nur an, der Text bleibt die genaue Anleitung.
//
// Tastatur: die Knöpfe sind normale Knöpfe; dazu wechseln ← und → den Schritt,
// solange der Fokus in der Führung liegt. Der Fokus bleibt beim Wechsel auf dem
// Knopf, der ihn ausgelöst hat; verschwindet «Zurück» (erster Schritt), geht er
// auf «Weiter». Der neue Schritt wird über `aria-live` vorgelesen.
export const Fuehrung = ({ kennung, schritte, t, palette }) => {
  const [i, setI] = useState(0);
  const vorRef = useRef(null);
  const anzahl = schritte.length;
  const istLetzter = i === anzahl - 1;

  const vor = () => setI((n) => (n >= anzahl - 1 ? 0 : n + 1)); // am Schluss: von vorn
  const zurueck = () => {
    if (i === 0) return;
    if (i === 1) {
      // «Zurück» verschwindet gleich — den Fokus nicht ins Leere fallen lassen.
      setTimeout(() => vorRef.current && vorRef.current.focus(), 0);
    }
    setI(i - 1);
  };
  const taste = (e) => {
    if (e.key === 'ArrowRight' && !istLetzter) { e.preventDefault(); setI(i + 1); }
    if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); zurueck(); }
  };

  const punkt = (an, idx) => React.createElement('span', {
    key: idx,
    style: {
      width: an ? '9px' : '7px', height: an ? '9px' : '7px', borderRadius: '50%',
      display: 'inline-block', background: idx <= i ? palette.sageDeep : palette.border,
    },
  });

  return React.createElement('div', {
    role: 'group', 'aria-label': t('install.fuehrung.alsFuehrung'),
    'data-testid': 'install-fuehrung',
    onKeyDown: taste,
  },
    React.createElement('div', {
      style: { display: 'flex', flexWrap: 'wrap', gap: space.md + 'px', alignItems: 'center', justifyContent: 'center' },
    },
      React.createElement(InstallBild, { kennung, schritt: i, palette }),
      React.createElement('div', { style: { flex: '1 1 160px', minWidth: 0 } },
        React.createElement('div', { 'aria-live': 'polite', 'aria-atomic': 'true' },
          React.createElement('div', {
            style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs + 'px' },
          }, t('onboarding.stepOf', { current: i + 1, total: anzahl })),
          React.createElement('p', {
            'data-testid': 'install-fuehrung-text',
            style: { margin: 0, fontSize: text.body, color: palette.text, lineHeight: leading.relaxed },
          }, schritte[i])
        ),
        React.createElement('div', {
          'aria-hidden': 'true',
          style: { display: 'flex', gap: '8px', alignItems: 'center', margin: space.md + 'px 0' },
        }, schritte.map((_, idx) => punkt(idx === i, idx)))
      )
    ),
    React.createElement('div', {
      style: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'flex-end', gap: space.xs + 'px', marginTop: space.sm + 'px' },
    },
      i > 0 && React.createElement('button', {
        key: 'zurueck', type: 'button', onClick: zurueck,
        style: knopfStil(palette, 'neben'),
      }, t('tour.back')),
      React.createElement('button', {
        key: 'vor', type: 'button', onClick: vor, ref: vorRef,
        style: knopfStil(palette),
      }, istLetzter ? t('install.fuehrung.vonVorn') : t('tour.next'))
    ),
    React.createElement('p', {
      style: { margin: space.sm + 'px 0 0', fontSize: text.sm, color: palette.mid, lineHeight: leading.relaxed },
    }, t('install.fuehrung.bildHinweis'))
  );
};

const Geraetblock = ({ kennung, t, palette, hervorgehoben }) => {
  const schritte = t('install.schritte.' + kennung);
  const hinweis = t('install.hinweis.' + kennung);
  // Geführt nur für das Gerät in der Hand und nur, wo es Bilder gibt (iPhone,
  // Android). Die Liste bleibt einen Tipp entfernt — für alle, die lieber lesen.
  const fuehrbar = hervorgehoben && hatBilder(kennung) && Array.isArray(schritte) && schritte.length > 1;
  const [alsListe, setAlsListe] = useState(false);
  const gefuehrt = fuehrbar && !alsListe;
  return React.createElement('div', {
    style: {
      marginBottom: space.lg + 'px',
      // Der Block für das Gerät in der Hand bekommt eine ruhige Tönung statt
      // eines Rahmens — Raum statt Border (Gestalt-Regel).
      ...(hervorgehoben
        ? {
          background: palette.sageMist,
          borderRadius: radius.lg + 'px',
          padding: space.md + 'px ' + space.md + 'px ' + space.sm + 'px',
        }
        : {}),
    },
  },
    React.createElement('div', {
      style: {
        fontSize: text.sm, fontWeight: weight.semi, color: palette.text,
        marginBottom: space.sm + 'px',
      },
    }, t('install.geraet.' + kennung)),
    // Der Umschalter steht in beiden Fassungen an derselben Stelle (gleicher
    // Schlüssel) — so behält er den Fokus, wenn man umschaltet.
    fuehrbar && React.createElement('button', {
      key: 'umschalter', type: 'button',
      onClick: () => setAlsListe(!alsListe),
      style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm, marginBottom: space.xs + 'px' },
    }, alsListe ? t('install.fuehrung.alsFuehrung') : t('install.fuehrung.alsListe')),
    gefuehrt
      ? React.createElement(Fuehrung, { kennung, schritte, t, palette })
      : (Array.isArray(schritte) ? React.createElement(Schritte, { items: schritte, palette }) : null),
    // Nicht jedes Gerät hat einen Zusatzhinweis — fehlt der Schlüssel, gibt t()
    // ihn selbst zurück; dann zeigen wir nichts statt eines rohen Schlüssels.
    typeof hinweis === 'string' && !hinweis.startsWith('install.')
      ? React.createElement('div', {
        style: {
          fontSize: text.xs, color: palette.mid, lineHeight: leading.relaxed,
          display: 'flex', gap: space.xs + 'px', alignItems: 'start',
        },
      },
        React.createElement('span', { style: { flexShrink: 0, marginTop: '2px' } }, hinweisZeichen('info', 12)),
        React.createElement('span', null, hinweis))
      : null
  );
};

export const InstallGuide = ({ palette, t, onNavigate, installPrompt, onPromptWeg }) => {
  const [andereOffen, setAndereOffen] = useState(false);
  // Einmal beim ersten Rendern bestimmt: der Browser wechselt während einer
  // Sitzung nicht, und ein Zustand hier hält die Seite ruhig.
  const [geraet] = useState(() => aktuellesGeraet());
  const [istInstalliert] = useState(() => laeuftAlsApp());

  // «unbekannt» bekommt keinen eigenen Block — dann sind alle Wege gleich weit
  // weg, also zeigen wir sie alle offen statt einen zu raten.
  const kennt = GERAETE.includes(geraet);
  const andere = GERAETE.filter((g) => g !== geraet);

  return React.createElement('div', { style: { maxWidth: '600px', margin: '0 auto' } },
    // Kein eigener «Zurück»: darüber steht schon «Übersicht» (main.jsx) mit demselben Ziel.

    React.createElement(PageTitle, {
      palette,
      style: { marginBottom: space.sm + 'px' },
    }, t('install.title')),

    React.createElement('p', {
      style: {
        fontSize: text.body, color: palette.mid, lineHeight: leading.relaxed,
        margin: '0 0 ' + space.lg + 'px 0',
      },
    }, t('install.lead')),

    // ── Läuft schon als App ────────────────────────────────────────────────
    istInstalliert && React.createElement('div', {
      style: {
        display: 'flex', gap: space.sm + 'px', alignItems: 'start',
        background: palette.sageMist, borderRadius: radius.lg + 'px',
        padding: space.md + 'px', marginBottom: space.lg + 'px',
        fontSize: text.sm, color: palette.text, lineHeight: leading.relaxed,
      },
    },
      React.createElement('span', { style: { flexShrink: 0, marginTop: '2px' } },
        React.createElement(Icon, { name: 'check', size: 14, color: palette.sageDeep })),
      React.createElement('span', null, t('install.schonInstalliert'))
    ),

    // ── Der direkte Knopf, wo der Browser ihn hergibt ──────────────────────
    !istInstalliert && installPrompt && React.createElement('div', {
      style: { marginBottom: space.lg + 'px' },
    },
      React.createElement(PrimaryButton, {
        palette,
        onClick: () => installAusloesen(installPrompt, onPromptWeg),
        icon: React.createElement(Icon, { name: 'download', size: 14, color: palette.onSand }),
      }, t('install.jetztInstallieren')),
      React.createElement('div', {
        style: { fontSize: text.xs, color: palette.mid, marginTop: space.sm + 'px', lineHeight: leading.relaxed },
      }, t('install.jetztInstallierenHinweis'))
    ),

    // ── Der Weg für das Gerät in der Hand ──────────────────────────────────
    !istInstalliert && React.createElement(Abschnitt, {
      title: kennt ? t('install.diesesGeraet') : t('install.alleGeraete'),
      palette,
    },
      kennt
        ? React.createElement(Geraetblock, { kennung: geraet, t, palette, hervorgehoben: true })
        : React.createElement(React.Fragment, null,
          React.createElement('p', { style: { margin: '0 0 ' + space.md + 'px 0' } }, t('install.geraetUnbekannt')),
          GERAETE.map((g) => React.createElement(Geraetblock, { key: g, kennung: g, t, palette }))
        )
    ),

    // ── Die anderen Geräte, eingeklappt ────────────────────────────────────
    kennt && React.createElement('div', { style: { marginBottom: space['2xl'] + 'px' } },
      React.createElement('button', {
        type: 'button',
        onClick: () => setAndereOffen(!andereOffen),
        'aria-expanded': andereOffen,
        // aria-controls nur, solange das Ziel im DOM steht (eingeklappt wird es nicht gerendert).
        'aria-controls': andereOffen ? 'install-andere-geraete' : undefined,
        // Aufklapper: leiser goldener Text (Fassung 9, M7).
        style: { ...knopfStil(palette, 'leise'), textAlign: 'left' },
      },
        React.createElement('span', { 'aria-hidden': 'true' }, aufklappZeichen(andereOffen)),
        andereOffen ? t('install.andereVerbergen') : t('install.andereZeigen')),
      andereOffen && React.createElement('div', { id: 'install-andere-geraete', style: { marginTop: space.sm + 'px' } },
        andere.map((g) => React.createElement(Geraetblock, { key: g, kennung: g, t, palette })))
    ),

    // ── Die Daten. Der wichtigste Abschnitt der Seite. ─────────────────────
    React.createElement(Abschnitt, { title: t('install.daten.title'), palette },
      React.createElement('p', { style: { margin: '0 0 ' + space.sm + 'px 0' } }, t('install.daten.p1')),
      React.createElement('p', { style: { margin: '0 0 ' + space.md + 'px 0' } }, t('install.daten.p2')),
      React.createElement('button', {
        type: 'button',
        onClick: () => onNavigate('export'),
        // Führt nur zur Sicherung: Link (Fassung 9, M2).
        style: { ...linkStil(palette), minHeight: '44px', fontSize: text.sm },
      }, t('install.daten.cta'))
    ),

    // ── Was sich danach ändert — und was nicht ─────────────────────────────
    React.createElement(Abschnitt, { title: t('install.danach.title'), palette },
      React.createElement('ul', { style: { margin: 0, paddingInlineStart: '16px' } },
        (t('install.danach.items') || []).map((zeile, i) =>
          React.createElement('li', { key: i, style: { margin: '0 0 ' + space.sm + 'px 0' } }, zeile))
      )
    )
  );
};

export default InstallGuide;
