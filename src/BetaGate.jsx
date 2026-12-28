import React, { useState, useEffect, useRef, Suspense } from 'react';
import { LIGHT_PALETTE, DARK_PALETTE } from './config/constants.js';
import { useT } from './i18n/index.js';
import { TrustLockIcon } from './components/TrustLockIcon.jsx';
import { text, weight, radius , leading , space } from './config/tokens.js';
import { PrimaryButton, knopfStil, linkStil } from './components/PrimaryButton.jsx';
import { MarkenLogo } from './components/MarkenLogo.jsx';
// Dieselben Zeichen wie in der App (Kopfzeile, Navigation) — aus dem Kern, der ohnehin im
// Startbündel liegt: kostet die Wand keine Bytes und zeigt Neuen schon die Bildsprache.
import { Icon } from './IconKern.jsx';
// Die Ast-Farben der Seiten-Zeichen setzt sonst main.jsx — aber erst, wenn die App rendert,
// also hinter dem Tor. Liegt ohnehin im Startbündel (main.jsx importiert es).
import { LEBENSBEREICHE } from './data/lebensbereiche.js';
// Dieselbe Landschaft wie auf der Übersicht (BergLandschaft) — kein zweites Bild.
import landschaft from './assets/berge/landschaft.webp?url';

const LegalView = React.lazy(() => import('./LegalView.jsx'));

// Der Beta-Code liegt nur als SHA-256-Hash vor — der Klartext steht so weder im
// Quellcode noch im gebauten Bundle (Public-Repo). Ehrlich: das bleibt ein WEICHES
// Gate (client-seitig, per localStorage or5_beta_access umgehbar) — ein echtes
// Zugangs-Gate braucht den Server (Login-/Backend-Grundsatzentscheid).
const BETA_CODE_HASH = 'bc0d786f0beb06f7442b099a677ee08642acec8050aa56abd7a19711095f15b9';
const STORAGE_KEY = 'or5_beta_access';
// Dritte Spalte: das Seiten-Zeichen, das die App im Titel derselben Seite zeigt (Leitform des
// Lebensbereichs mit Abzeichen, z. B. Sozialhilfe = Behörde mit Schirm; seitenZeichen.js,
// ansichtIkon in ansichtenRegister.js). «Was steht mir zu?» hat dort keins, nur den Wegweiser
// aus dem Kern. Die Seiten-Zeichen stehen in IconSystem.jsx und kommen nach, sobald die Wand
// steht (siehe `vollesRegister` unten), damit die Wand nicht auf sie wartet.
const ERKLAERSEITEN = [
  ['/was-steht-mir-zu/', 'Was steht mir zu?', 'wegweiser'],
  // Weiche Trennzeichen hier und bei EL: in der schmalen Spalte (Handy) bricht das Wort an der Fuge.
  ['/praemienverbilligung/', 'Prämien­verbilligung', 'seite:premium'],
  // Seit 06.11.2026 (Verbesserungen D2): indexiert, stand aber hier nicht.
  ['/krankenkasse/', 'Krankenkasse', 'seite:kkerst'],
  ['/sozialhilfe/', 'Sozialhilfe', 'seite:sozialhilfe'],
  ['/steuern/', 'Steuern', 'seite:tax'],
  // E3 (14.11.2026).
  // Weiches Trennzeichen: in der schmalen Spalte bricht das Wort an der Fuge, nicht bei «…leistun-gen».
  ['/ergaenzungsleistungen/', 'Ergänzungs­leistungen', 'seite:ergaenzungsleistungen'],
  ['/arbeitslosigkeit/', 'Arbeitslosigkeit', 'seite:alv'],
  ['/ahv-pensionierung/', 'AHV und Pensionierung', 'seite:vorsorge'],
  // 08.12.2026: Hintergrundseite, nur Deutsch (scripts/seiten/umziehen.mjs).
  ['/umziehen/', 'Umziehen', 'seite:umzug'],
  ['/familie/', 'Kinder und Geld', 'seite:eo'],
  // 07.12.2026: Hintergrundseite, nur Deutsch (scripts/seiten/vorsorgeauftrag.mjs).
  ['/vorsorgeauftrag/', 'Vorsorgeauftrag und Patienten\u00ADverfügung', 'seite:vorsorgeauftrag'],
  // 07.12.2026: Hintergrundseite, nur Deutsch (scripts/seiten/todesfall.mjs).
  ['/todesfall/', 'Todesfall', 'seite:todesfall'],
  // 06.12.2026: eine Seite für Schulden, Mahnung, Zahlungsbefehl und Selbst mahnen.
  ['/schulden/', 'Schulden und Betreibung', 'seite:schulden'],
  // Vorsorge (07.12.2026). Zeichen des Ablaufs Pensionierung: das Vorsorge-Zeichen trägt schon die AHV-Seite.
  ['/drei-saeulen/', 'Die drei Säulen', 'seite:pensionierung'],
  // Gesundheit (06.12.2026).
  ['/krank-oder-verunfallt/', 'Krank oder verunfallt', 'seite:unfallkrankheit'],
  // 10.12.2026.
  ['/stipendien/', 'Stipendien', 'seite:stipendien'],
  // Aufenthalt (10.12.2026), Kapitel Behörden.
  ['/aufenthalt/', 'Aufenthalt in der Schweiz', 'seite:bewilligung'],
  // Mieten (07.12.2026).
  ['/mieten/', 'Mieten', 'seite:mietzins'],
];
// Seiten über alle Themen, im Organigramm oben «Die Schweiz verstehen» (Entscheid 07.11.2026,
// docs/design/seiten-architektur-2026-11.md). Kantonsatlas seit 07.11.2026 auf main (#741), Nachtrag zu #743.
const SCHWEIZ_VERSTEHEN = [
  ['/politsystem/', 'Wie die Schweiz entscheidet'],
  ['/kantone-im-vergleich/', 'Kantone im Vergleich'],
  ['/kantonsatlas/', 'Kantonsatlas'],
];
// Gemeinsame Form der zwei ruhigen Knöpfe unter «Öffnen» (Demo · Einfache Ansicht).
const ruhigerKnopf = {
  marginTop: space.md, width: '100%', padding: '12px', borderRadius: radius.md,
  cursor: 'pointer', fontFamily: 'inherit', fontSize: text.sm, fontWeight: weight.medium,
};

// Was das Handy beim Tippen «verschönert», zurück in die schlichten Zeichen: Gedankenstriche
// und Minuszeichen → «-», typografische Apostrophe/Anführungszeichen → «'» bzw. «"». Sonst
// passt der Fingerabdruck nicht, obwohl der richtige Code getippt wurde (iPhone-Test 10.11.2026).
export function codeNormalisieren(value) {
  return String(value)
    .replace(/[\u2010-\u2015\u2212]/g, '-')
    .replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u2033]/g, '"')
    .trim()
    .toLowerCase();
}

async function matchesBetaCode(value) {
  const normalized = codeNormalisieren(value);
  if (!normalized) return false;
  try {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(normalized));
    const hex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    return hex === BETA_CODE_HASH;
  } catch {
    return false; // kein Web-Crypto (unsicherer Kontext) → Gate bleibt zu
  }
}

// `?beispiel` in der Adresse → die Adresse ohne diesen Zusatz (Pfad, übrige Zusätze und
// Anker bleiben). Ohne `?beispiel`: null. Rein, damit der Wächter sie ohne Browser prüft.
export function beispielAusAdresse(ort = typeof location !== 'undefined' ? location : null) {
  if (!ort) return null;
  const zusaetze = new URLSearchParams(ort.search || '');
  if (!zusaetze.has('beispiel')) return null;
  zusaetze.delete('beispiel');
  const rest = zusaetze.toString();
  return (ort.pathname || '/') + (rest ? '?' + rest : '') + (ort.hash || '');
}

export function torPalette() {
  try { return JSON.parse(localStorage.getItem('or5_theme') || 'true') ? DARK_PALETTE : LIGHT_PALETTE; }
  catch { return DARK_PALETTE; }
}

export const BetaGate = ({ children }) => {
  const { t, lang } = useT();
  const [granted, setGranted] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) === 'true'; } catch { return false; }
  });
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  // Rechtliches muss auch OHNE Code lesbar sein (Vertrauen/Transparenz vor der Hürde).
  const [legalSection, setLegalSection] = useState(null); // null | 'privacy' | 'imprint' | …
  // „Einfache Ansicht" schon hier anbieten, damit Betroffene direkt im Icon-Modus
  // starten. Schreibt nur localStorage; die App liest den Wert beim Start.
  const [simpleView, setSimpleView] = useState(() => {
    try { return localStorage.getItem('or5_simpleView') === '1'; } catch { return false; }
  });
  const toggleSimpleView = () => setSimpleView(v => {
    const next = !v;
    try { localStorage.setItem('or5_simpleView', next ? '1' : '0'); if (next) localStorage.setItem('or5_vorlesen', '1'); } catch {}
    return next;
  });
  // K7 · Demo am Einstieg: die App mit dem Beispiel-Datensatz, ohne Code. Schirm und
  // Daten kommen lazy; der Schirm steht, BEVOR die App rendert. Verlassen lädt die
  // Seite neu: Schirm, Überlagerung und Demo-Zustand verfallen mit dem Arbeitsspeicher,
  // zurück bleibt die Code-Wand. or5_beta_access bleibt unberührt.
  const [demo, setDemo] = useState(null); // null | 'laedt' | { data, onLeave }
  // Fokus ins Codefeld, ohne zu scrollen: `autoFocus` schob auf dem Handy Logo und
  // Landschaft aus dem Bild. Nur mit Maus/Trackpad — auf Touch-Geräten öffnete der
  // Sofort-Fokus die Tastatur, bevor man den Eingang überhaupt gesehen hatte.
  const codeFeld = useRef(null);
  // Das volle Icon-Register (für die Erklärseiten-Links) erst nach dem ersten Bild: es hängt
  // sich in dasselbe `Icons`-Objekt ein, der Zähler zeichnet danach neu. Bis dahin hält ein
  // leerer Platz gleicher Grösse die Zeile ruhig. Ladefehler (offline): Links ohne Zeichen.
  const [, setVollesRegister] = useState(false);
  useEffect(() => {
    import('./IconSystem.jsx').then(() => setVollesRegister(true)).catch(() => {});
    // Dieselbe Zeile wie in main.jsx (Ast-Farben, Bauplan B4), mit dem Erscheinungsbild des Tors.
    const dunkel = torPalette() === DARK_PALETTE;
    try { for (const b of LEBENSBEREICHE) document.documentElement.style.setProperty('--mp-ast-' + b.key, dunkel ? b.dark : b.light); } catch {}
  }, []);
  useEffect(() => {
    try {
      if (codeFeld.current && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        codeFeld.current.focus({ preventScroll: true });
      }
    } catch { /* ohne matchMedia: kein Fokus, kein Schaden */ }
  }, [legalSection]);
  const startDemo = () => {
    setDemo('laedt');
    import('./demo/demoSpeicher.js')
      .then((s) => { s.speicherAbschirmen(); setDemo({ data: s.DEMO_DATA, docs: s.DEMO_DOCS, onLeave: s.demoVerlassen }); })
      .catch(() => setDemo(null)); // Ladefehler (z. B. offline): Knopf wieder frei
  };
  // Plan «App nach /app/», PR 1: `?beispiel` öffnet das Beispiel direkt, ohne Klick — für
  // Knöpfe «Beispiel ansehen» auf der Website. Der Zusatz wird sofort aus der Adresse
  // genommen (Anker `#/…` bleibt): «Beispiel verlassen» lädt neu und soll dann die Wand
  // zeigen, nicht wieder das Beispiel. Wer den Zugang hat, bekommt die eigene App.
  useEffect(() => {
    if (granted) return;
    const adresse = beispielAusAdresse();
    if (!adresse) return;
    try { history.replaceState(history.state, '', adresse); } catch { /* ohne History: Beispiel trotzdem */ }
    startDemo();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (granted) return children;
  if (demo?.data) return React.cloneElement(children, { demo });

  // Gruppe C, Gestaltung D (11.11.2026): das Tor folgt dem Erscheinungsbild der App (dieselbe Regel
  // wie theme-init.js und main.jsx: Schlüssel or5_theme, ohne Eintrag dunkel). Vorher war es fest hell,
  // und nach «Öffnen» sprang die App auf dunkel.
  const palette = torPalette();

  // Rechtliche Ansicht ohne Zugangscode — LegalView mit eigener Tab-Navigation.
  if (legalSection) {
    return React.createElement('div', {
      role: 'main', 'aria-label': 'Maloja Plana',
      style: { minHeight: '100vh', background: palette.bg, padding: space.lg + 'px ' + space.md + 'px' }
    },
      React.createElement(Suspense, { fallback: React.createElement('div', { style: { textAlign: 'center', color: palette.mid, padding: space.xl + 'px' } }, t('common.loading')) },
        React.createElement(LegalView, {
          palette, t, lang, section: legalSection,
          // 'dashboard' (Zurück) → zur Code-Wand; 'legal' + key → Tab wechseln.
          onNavigate: (view, _idx, key) => setLegalSection(view === 'legal' && key ? key : null),
        })
      )
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (await matchesBetaCode(input)) {
      // Storage kann im Privat-Modus werfen — die Entsperrung darf nicht daran hängen.
      try { localStorage.setItem(STORAGE_KEY, 'true'); } catch { /* ignoriert */ }
      setGranted(true);
    } else {
      setError(true);
      setInput('');
    }
  };

  // Eingang als Ort (Vorbild Stardust, 23.10.2026): zuerst die Landschaft, darin das
  // Formular. Texte unverändert — nur Anordnung und Gewicht sind neu. Das Layout für
  // Handy, Tablet und Desktop steht in tokens.css (.mp-tor*), weil es Media-Queries braucht.
  // Der Leitsatz in zwei Zeilen wie auf der Übersicht; ohne Satzgrenze bleibt er eine Zeile.
  const leitsatz = String(t('dashboard.welcome'));
  const satzGrenze = leitsatz.search(/[.!?]\s/);
  const [zeile1, zeile2] = satzGrenze > 0
    ? [leitsatz.slice(0, satzGrenze + 1), leitsatz.slice(satzGrenze + 2)]
    : [leitsatz, ''];

  return React.createElement('div', {
    role: 'main',
    'aria-label': 'Maloja Plana',
    className: 'mp-tor',
    style: {
      '--mp-tor-bg': palette.bg, '--mp-tor-flaeche': palette.surface, '--mp-tor-rand': palette.border,
      '--mp-tor-text': palette.text, '--mp-tor-akzent': palette.sageDeep, fontFamily: 'inherit',
    }
  },
    React.createElement('div', { className: 'mp-tor-bild', 'aria-hidden': 'true', style: { backgroundImage: 'url(' + landschaft + ')' } }),
    React.createElement('div', { className: 'mp-tor-kopf' },
      React.createElement('h1', { 'aria-label': 'Maloja Plana' },
        // Der Name steckt als versteckter Text im Logo: Screenreader UND Text-Extraktion
        // (Suchmaschine, KI-Crawler) lesen «Maloja Plana» (Wächter: markennameImTitel.test.js).
        // Anthrazit, weil es auf dem hellen Himmel steht (Farbe nach Fläche, MarkenLogo.jsx).
        // Das Logo steht auf dem hellen Himmel des Bildes — darum immer die helle Fassung, auch im Dunkeln.
        React.createElement(MarkenLogo, { palette: LIGHT_PALETTE, breite: 180 })
      )
    ),
    React.createElement('form', {
      onSubmit: handleSubmit,
      className: 'mp-tor-inhalt',
    },
      React.createElement('p', { className: 'mp-tor-titel' },
        zeile1, zeile2 && React.createElement('span', null, zeile2)
      ),
      React.createElement('p', {
        style: { fontSize: text.sm, color: palette.mid, margin: '0 0 ' + space.md + 'px', lineHeight: leading.normal }
      }, t('beta.intro')),
      // Das Versprechen als Hauptsache, nicht als graues Kästchen.
      React.createElement('div', {
        style: {
          display: 'flex', alignItems: 'center', gap: space.ms + 'px',
          padding: space.md + 'px 0', margin: '0 0 ' + space.md + 'px',
          borderTop: '1px solid ' + palette.border, borderBottom: '1px solid ' + palette.border,
        }
      },
        React.createElement('span', {
          'aria-hidden': 'true',
          style: { flexShrink: 0, width: '36px', height: '36px', borderRadius: '50%', background: palette.sage + '1A', display: 'grid', placeItems: 'center' }
        }, React.createElement(TrustLockIcon, { size: 16, color: palette.sageDeep })),
        React.createElement('span', {
          style: { fontSize: text.body, fontWeight: weight.medium, color: palette.text, lineHeight: 1.35 }
        }, t('trust.localBadge'))
      ),
      React.createElement('p', {
        style: { fontSize: text.sm, color: palette.mid, margin: '0 0 ' + space.sm + 'px', lineHeight: leading.normal }
      }, t('beta.gateMessage')),
      // Sichtbare Beschriftung statt nur Platzhalter (Gesamtbefund U12, Gruppe C D).
      React.createElement('label', {
        htmlFor: 'beta-code',
        style: { display: 'block', fontSize: text.sm, fontWeight: weight.medium, color: palette.text, margin: '0 0 ' + space.xs + 'px' }
      }, t('beta.codePlaceholder')),
      React.createElement('input', {
        id: 'beta-code',
        type: 'text',
        // Ein Code ist kein Satz: keine Autokorrektur, kein Grossbuchstabe, keine Vorschläge
        // (iPhone-Safari ersetzte sonst Wörter und Striche — «Code ungültig» trotz richtigem Code).
        autoComplete: 'off', autoCorrect: 'off', autoCapitalize: 'none', spellCheck: false,
        value: input,
        onChange: (e) => { setInput(e.target.value); setError(false); },
        ref: codeFeld,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': error ? 'beta-error' : undefined,
        style: {
          width: '100%', padding: '12px 16px', fontSize: text.body,
          border: '1px solid ' + (error ? palette.rose : palette.feldrand),
          borderRadius: radius.md, background: palette.up, color: palette.text,
          outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit',
        }
      }),
      error && React.createElement('p', {
        id: 'beta-error',
        role: 'alert',
        style: { fontSize: text.sm, color: palette.roseDeep, marginTop: space.sm }
      }, t('beta.codeWrong')),
      // Woher der Code kommt (Gruppe C, D): die Warteliste auf der Website, die es schon gibt.
      React.createElement('p', {
        style: { fontSize: text.sm, color: palette.mid, margin: space.sm + 'px 0 0', lineHeight: leading.normal }
      },
        t('beta.keinCode'), ' ',
        React.createElement('a', { href: '/#warteliste', style: { ...linkStil(palette), fontSize: text.sm } }, t('beta.wartelisteLink'))
      ),
      React.createElement(PrimaryButton, {
        palette, type: 'submit',
        style: { marginTop: space.md, width: '100%', padding: '12px', fontSize: text.body },
      }, t('beta.enter')),
      // K7 · der ruhige zweite Weg: Beispiel ansehen, ohne Code (nichts wird gespeichert).
      React.createElement('button', {
        type: 'button', onClick: startDemo, disabled: !!demo,
        // Der zweite Weg: Nebenknopf (Fassung 9).
        style: {
          ...knopfStil(palette, 'neben'), ...ruhigerKnopf,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        },
      }, React.createElement(Icon, { name: 'auge', size: 18 }), t('beta.demoEnter')),
      // „Einfache Ansicht"-Umschalter (Icon-Modus + Vorlesen) — direkt am Einstieg.
      React.createElement('button', {
        type: 'button',
        onClick: toggleSimpleView,
        'aria-pressed': simpleView,
        title: t('common.simpleView'),
        style: {
          ...ruhigerKnopf,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
          background: simpleView ? palette.sand + '30' : 'transparent',
          color: simpleView ? palette.text : palette.mid,
          border: '1px solid ' + (simpleView ? palette.sand : palette.border),
        }
      },
        // Dasselbe Raster-Zeichen wie der Knopf in der Kopfzeile der App (main.jsx).
        React.createElement(Icon, { name: 'raster', size: 18 }),
        t('common.simpleView')
      ),
      // Der untere Teil in drei geordneten Stücken (18.11.2026): zwei Gruppen mit sichtbarem Titel,
      // je ein ruhiges Zweierraster linksbündig wie das Formular — statt einer zentrierten
      // Fliesszeile, die je nach Breite 2/3/2/1 umbrach. Darunter, abgetrennt, die Fusszeile.
      // Die öffentlichen Erklärseiten: echte Links, denn die Code-Wand ist das, was Google
      // nach dem Rendern von der Startseite sieht. Bis 01.11.2026 führte von hier kein Weg
      // dorthin (Search Console: «Gefunden – zurzeit nicht indexiert»). Deutsch in jeder
      // Sprache, weil fr/it/en/rm noch nicht freigegeben sind (ERKLAERSEITEN, Wächter: kernTextOhneJs.test.js).
      [['Erklärseiten', ERKLAERSEITEN, space.lg], ['Die Schweiz verstehen', SCHWEIZ_VERSTEHEN, space.md]].map(([titel, liste, oben]) =>
        React.createElement('nav', { key: titel, 'aria-label': titel, lang: 'de', style: { marginTop: oben } },
          React.createElement('h2', {
            style: { fontSize: text.xs, fontWeight: weight.medium, color: palette.mid, margin: '0 0 ' + space.xs + 'px', lineHeight: leading.normal }
          }, titel),
          React.createElement('div', {
            style: { display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', columnGap: space.sm + 'px' }
          },
            liste.map(([pfad, name, zeichen]) => React.createElement('a', {
              key: pfad, href: pfad,
              style: {
                display: 'flex', alignItems: 'center', gap: '8px', minHeight: '44px',
                color: palette.text, fontSize: text.sm, fontFamily: 'inherit', lineHeight: 1.3,
                // Lange Wörter umbrechen statt aus der Spalte laufen (Trennstelle siehe ERKLAERSEITEN).
                overflowWrap: 'anywhere',
                textDecoration: 'underline', textDecorationColor: palette.border, textUnderlineOffset: '3px',
              }
            },
              // 18 px: die Seiten-Zeichen tragen ein Abzeichen in der Ecke, das kleiner nicht mehr lesbar ist.
              zeichen && React.createElement('span', { 'aria-hidden': 'true', style: { display: 'inline-flex', width: '18px', height: '18px', flexShrink: 0 } },
                React.createElement(Icon, { name: zeichen, size: 18 })),
              name
            ))
          )
        )
      ),
      // Fusszeile: Rechtliches und Melde-Weg nebeneinander, darunter der Absender — zentriert,
      // durch eine Linie vom Inhalt getrennt.
      React.createElement('div', {
        style: { marginTop: space.md, paddingTop: space.sm, borderTop: '1px solid ' + palette.border, textAlign: 'center' }
      },
      React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', columnGap: space.md + 'px' } },
      React.createElement('button', {
        type: 'button',
        onClick: () => setLegalSection('privacy'),
        style: { ...linkStil(palette), fontSize: text.xs, padding: '0 4px', minHeight: '44px' }
      }, t('beta.legalLink')),
      // Melde-Weg VOR dem Gate. Bis 23.09.2026 führte von hier aus nur der
      // Rechtliches-Link zur Adresse im Impressum — wer ohne Code kam und einen Fehler
      // sah, hatte keinen benannten Weg. Bewusst derselbe Schlüssel wie im Fehlerschirm
      // (`error.report`): eine Zusage, ein Wortlaut. Kein Formular (Datenabfluss,
      // widerspricht local-first / CSP self-only) — ein Entwurf im Mailprogramm.
      React.createElement('a', {
        href: 'mailto:info@malojaplana.ch?subject=' + encodeURIComponent('Maloja Plana: ' + t('error.report'))
          + '&body=' + encodeURIComponent('\n\n\n— — —\nAnsicht: Code-Wand'),
        style: {
          display: 'inline-block', minHeight: '44px', lineHeight: '44px', padding: '0 4px',
          color: palette.mid, fontSize: text.xs, fontFamily: 'inherit',
          textDecoration: 'underline', textUnderlineOffset: '2px',
        }
      }, t('error.report'))
      ),
      React.createElement('p', {
        style: { fontSize: text.xs, color: palette.soft, margin: space.xs + 'px 0 0' }
      }, 'Stebler Studios · Basel')
      )
    )
  );
};

export default BetaGate;
