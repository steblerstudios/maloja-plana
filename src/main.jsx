import React, { useState, useEffect, useMemo, startTransition } from 'react';
import { PFADE, RECHNER_KAPITEL } from './config/brotkrumePfade.js';
import { herkunftName, ablaufBereich, SCHLUSS_ZIELE, ansichtName } from './config/ansichtenRegister.js';
// Titel im Ladegerüst: derselbe Name wie in Suche und Menü — oder keiner (dann nur Platzhalter).
const ladeTitel = (view, t) => { const k = ansichtName(view); const s = k ? t(k) : null; return typeof s === 'string' && s !== k ? s : null; };
import { LEBENSBEREICHE } from './data/lebensbereiche.js';
import ReactDOM from 'react-dom/client';
import './tokens.css';
import { TrustLockIcon } from './components/TrustLockIcon.jsx';
import './print.css';
import { version as APP_VERSION } from '../package.json';
import { DARK_PALETTE, LIGHT_PALETTE, applyColorBlind, applyMehrKontrast, getChapters } from './config/constants.js';
// DEMO_DATA wird lazy geladen (nur im Beispiel-Modus gebraucht) — hält den ~3 KB
// grossen Demo-Datensatz aus dem eager index-Chunk (Byte-Budget).
import { cantonFromPLZ, gemeindeFromPLZ, preloadPLZ } from './config/kantonPLZ.js';
import { I18nProvider, useT, lazyMitTexten } from './i18n/index.js';
import { useVorlesen } from './hooks/useVorlesen.js';
import { VorlesenContext } from './hooks/vorlesenContext.js';
import { VorlaeufigContext } from './hooks/vorlaeufigContext.js';
import { migrateData } from './utils/dataMigration.js';
import { speichereFallsOffen, beimVerlassenSpeichern, hoechstWarteRest, AUTOSAVE_RUHE_MS } from './utils/autoSave.js';
import { gesamtVollstaendigkeit, naechsterSchritt } from './utils/vollstaendigkeit.js';
import { eintragFolgen } from './utils/eintragFolgen.js';
import { probeUebernehmen } from './utils/probeUebernehmen.js';
import { validateData, validateDocs } from './utils/dataValidation.js';
import { saveDocBlob, getDocBlob, dokumentAktionen, needsMigration, splitDocsForMigration } from './utils/docBlobs.js';
// createBackup wird lazy geladen (läuft best-effort nach Mount, nicht für den ersten
// Paint nötig) — hält autoBackup.js aus dem eager index-Chunk (Byte-Budget).
import { parseHash, setHash, replaceHash, onHashChange, leseHerkunft, merkeStelle, merkeWahl, leseWahl, SEITEN_MIT_WAHL, UMLEITUNGEN, springeZuAnker } from './utils/hashRouter.js';
import { blendeEin } from './utils/einblenden.js';
import { ortVon, richtung } from './config/ansichtenEbenen.js';
import { auftrittZeigen, wenigerBewegung, schonGesehenUndMerken, zugangBeimStart } from './utils/auftritt.js';
import { fokusAufUeberschrift } from './utils/fokusUeberschrift.js';
import ErrorBoundary from './ErrorBoundary.jsx';
import ThemeToggle from './ThemeToggle.jsx';
const SettingsView = lazyMitTexten(() => import('./SettingsView.jsx'));
import Dashboard from './Dashboard.jsx';
const ChapterView = lazyMitTexten(() => import('./ChapterView.jsx'));
// Nachgeladen (25.09.2026): das Hauptbundle hatte 20 B Luft, die Startbildschirm-Karte im Panorama
// brauchte mehr. Der Hinweis erscheint nur bei fälligen Erinnerungen.
const OverdueBanner = lazyMitTexten(() => import('./OverdueBanner.jsx'));
import { isOnboardingDone, isTourDone } from './utils/einfuehrungStatus.js';
const Onboarding = lazyMitTexten(() => import('./Onboarding.jsx').then(m => ({ default: m.Onboarding })));
const Tour = lazyMitTexten(() => import('./Tour.jsx').then(m => ({ default: m.Tour })));
import { istFremdeAenderung } from './utils/fremdeAenderung.js';
const LegalView = lazyMitTexten(() => import('./LegalView.jsx'));
const InstallGuide = lazyMitTexten(() => import('./InstallGuide.jsx'));
const InstallHinweis = lazyMitTexten(() => import('./InstallHinweis.jsx'));
// Nur das Tor im Startbündel; die Code-Wand (BetaGate.jsx) lädt es bei Bedarf nach.
import BetaGateTor from './BetaGateTor.jsx';
// Die beiden Schubladen sind erst nach einem Griff zum Menü zu sehen und brauchen
// deshalb nicht in der Startdatei zu liegen: gemessen 2,88 kB gzip, die Hälfte der
// Luft unter dem 65-KB-Deckel. Damit das erste Antippen trotzdem nicht stockt, wird
// das Stück nach dem ersten Bild im Leerlauf vorgeladen (siehe `vorladen` unten).
const MobileNav = lazyMitTexten(() => import('./MobileNav.jsx'));
import { Icon, Icons, zurueckZeichen, aufklappZeichen } from './IconKern.jsx';
import { ExternerLink } from './components/ExternerLink.jsx';
import CalmLoader from './components/CalmLoader.jsx';
import Ladegeruest from './components/Ladegeruest.jsx';
import Fehlergrenze from './components/Fehlergrenze.jsx';
import AutoSaveStatus from './AutoSaveStatus.jsx';
// Nachgeladen wie OverdueBanner (13.11.2026, Bundle-Budget): zeigt sich nur bei knappem Speicher.
const StorageWarning = lazyMitTexten(() => import('./StorageWarning.jsx'));
import { MarkenLogo } from './components/MarkenLogo.jsx';
const DocumentTresor = lazyMitTexten(() => import('./DocumentTresor.jsx'));
const KKScanner = lazyMitTexten(() => import('./KKScanner.jsx'));
// BudgetImport: seit 27.10.2026 keine eigene Seite — Teil «CSV importieren» im Monatsbudget (UMLEITUNGEN, BudgetSync.jsx).
const SchuldenManager = lazyMitTexten(() => import('./SchuldenManager.jsx'));
const TaxCalculator = lazyMitTexten(() => import('./TaxCalculator.jsx'));
const OrganDonation = lazyMitTexten(() => import('./OrganDonation.jsx'));
const BudgetSync = lazyMitTexten(() => import('./BudgetSync.jsx'));
const PremiumSubsidy = lazyMitTexten(() => import('./PremiumSubsidy.jsx'));
const CVGenerator = lazyMitTexten(() => import('./CVGenerator.jsx'));
const SeitenSchluss = lazyMitTexten(() => import('./components/SeitenSchluss.jsx'));
// ChartsAdvanced: seit 24.10.2026 keine eigene Seite — #/charts führt ins Kapitel Finanzen (UMLEITUNGEN).
const ZipExport = lazyMitTexten(() => import('./ZipExport.jsx'));
// MeineUnterlagen: seit 24.10.2026 keine eigene Seite — Abschnitt in der Ablage (UMLEITUNGEN, components/UnterlagenWege.jsx).
// Lebensmappe, Notfall- und Behörden-Dossier: seit 27.10.2026 eine Seite mit drei Auswahlen (F7-S2, UMLEITUNGEN).
const UnterlagenDrucken = lazyMitTexten(() => import('./UnterlagenDrucken.jsx'));
const BriefGenerator = lazyMitTexten(() => import('./BriefGenerator.jsx'));
const SozialhilfeView = lazyMitTexten(() => import('./SozialhilfeView.jsx'));
const CalendarReminders = lazyMitTexten(() => import('./CalendarReminders.jsx'));
// NotificationSettings: seit 05.11.2026 keine eigene Seite — Abschnitt in SettingsView (UMLEITUNGEN, Seitenlandkarte Z2).
// NotfallEinstieg: seit 24.10.2026 keine eigene Seite — im Kapitel Notfall (UMLEITUNGEN, components/NotfallImKapitel.jsx).
// ArztkofferView entfiel am 18.11.2026: der Koffer steht im Kapitel Gesundheit (UMLEITUNGEN.gesundheit).
const NotfallVorlesekarte = lazyMitTexten(() => import('./NotfallVorlesekarte.jsx'));
const NotfallpassBlatt = lazyMitTexten(() => import('./NotfallpassBlatt.jsx'));
const PraemienOrientierung = lazyMitTexten(() => import('./PraemienOrientierung.jsx'));
const MietzinsOrientierung = lazyMitTexten(() => import('./MietzinsOrientierung.jsx'));
// Kreditkarte: seit 20.11.2026 keine eigene Seite — Teil im Kapitel Finanzen (UMLEITUNGEN, ChapterView.jsx).
const Stundenlohn = lazyMitTexten(() => import('./Stundenlohn.jsx'));
const KVGWechsel = lazyMitTexten(() => import('./KVGWechsel.jsx'));
// Nur Design-Vorschau (Phase 2b-UI, noch NICHT verdrahtet). Vollständig DEV-gated
// (ternär mit import.meta.env.DEV) → im Prod-Build wird der Import wegoptimiert,
// Haupt-Bundle bleibt byte-neutral.
const LockScreen = import.meta.env.DEV ? lazyMitTexten(() => import('./LockScreen.jsx')) : null;
const UmzugAblauf = lazyMitTexten(() => import('./UmzugAblauf.jsx'));
const UnfallKrankheit = lazyMitTexten(() => import('./UnfallKrankheit.jsx'));
const NeuerJob = lazyMitTexten(() => import('./NeuerJob.jsx'));
const StelleVerloren = lazyMitTexten(() => import('./StelleVerloren.jsx'));
const Lebenssituationen = lazyMitTexten(() => import('./Lebenssituationen.jsx'));
const KKErstAnmeldung = lazyMitTexten(() => import('./KKErstAnmeldung.jsx'));
const Pensionierung = lazyMitTexten(() => import('./Pensionierung.jsx'));
// Mahnung und Betreibung: seit 24.10.2026 eine Seite «Rechnung nicht bezahlt», die Adresse wählt die Stufe.
const RechnungOffen = lazyMitTexten(() => import('./RechnungOffen.jsx'));
const SelbstMahnen = lazyMitTexten(() => import('./SelbstMahnen.jsx'));
const Dienst = lazyMitTexten(() => import('./Dienst.jsx'));
const DigitaleOrdnung = lazyMitTexten(() => import('./DigitaleOrdnung.jsx'));
const Volljaehrig = lazyMitTexten(() => import('./Volljaehrig.jsx'));
const Lehre = lazyMitTexten(() => import('./Lehre.jsx'));
const BetreibungsAuszug = lazyMitTexten(() => import('./BetreibungsAuszug.jsx'));
const Ausweis = lazyMitTexten(() => import('./Ausweis.jsx'));
const Wegzug = lazyMitTexten(() => import('./Wegzug.jsx'));
const Adoption = lazyMitTexten(() => import('./Adoption.jsx'));
const Zusammenziehen = lazyMitTexten(() => import('./Zusammenziehen.jsx'));
const Ergaenzungsleistungen = lazyMitTexten(() => import('./Ergaenzungsleistungen.jsx'));
const Vorsorgeauftrag = lazyMitTexten(() => import('./Vorsorgeauftrag.jsx'));
const Patientenverfuegung = lazyMitTexten(() => import('./Patientenverfuegung.jsx'));
const Bestattung = lazyMitTexten(() => import('./Bestattung.jsx'));
const Einbuergerung = lazyMitTexten(() => import('./Einbuergerung.jsx'));
const ZuzugAusland = lazyMitTexten(() => import('./ZuzugAusland.jsx'));
// Aussteuerung: seit 24.10.2026 keine eigene Seite — letzter Teil von «Stelle verloren» (UMLEITUNGEN).
const Quellensteuer = lazyMitTexten(() => import('./Quellensteuer.jsx'));
const WohnungGekuendigt = lazyMitTexten(() => import('./WohnungGekuendigt.jsx'));
const MieteSteigt = lazyMitTexten(() => import('./MieteSteigt.jsx'));
const Selbstaendigkeit = lazyMitTexten(() => import('./Selbstaendigkeit.jsx'));
const Heirat = lazyMitTexten(() => import('./Heirat.jsx'));
const KindBekommen = lazyMitTexten(() => import('./KindBekommen.jsx'));
const Trennung = lazyMitTexten(() => import('./Trennung.jsx'));
const BewilligungFristen = lazyMitTexten(() => import('./BewilligungFristen.jsx'));
const Fuehrerausweis = lazyMitTexten(() => import('./Fuehrerausweis.jsx'));
const Todesfall = lazyMitTexten(() => import('./Todesfall.jsx'));
const IvVerfahren = lazyMitTexten(() => import('./IvVerfahren.jsx'));
const PflegeAblauf = lazyMitTexten(() => import('./PflegeAblauf.jsx'));
const VorsorgeRechner = lazyMitTexten(() => import('./VorsorgeRechner.jsx'));
// Schnellcheck: seit 27.10.2026 keine eigene Seite — #/schnellcheck und #/ansprueche führen auf «Was steht mir zu?»
// (UMLEITUNGEN); er bleibt Schritt 1 des geführten Anspruch-Checks (AnspruchCheck.jsx).
const AnspruchCheck = lazyMitTexten(() => import('./AnspruchCheck.jsx').then(m => ({ default: m.AnspruchCheck })));
const Obstgarten = lazyMitTexten(() => import('./Obstgarten.jsx').then(m => ({ default: m.Obstgarten })));
const Gepaeck = lazyMitTexten(() => import('./Gepaeck.jsx').then(m => ({ default: m.Gepaeck })));
const StipendienView = lazyMitTexten(() => import('./StipendienView.jsx'));
const AlvRechner = lazyMitTexten(() => import('./AlvRechner.jsx'));
const AsylView = lazyMitTexten(() => import('./AsylView.jsx'));
const EOrechner = lazyMitTexten(() => import('./EOrechner.jsx'));
// FinanzUebersicht: seit 24.10.2026 keine eigene Seite — #/finanzuebersicht führt ins Kapitel Finanzen (UMLEITUNGEN).
const DirektLinks = lazyMitTexten(() => import('./DirektLinks.jsx'));
const KVGLeistungen = lazyMitTexten(() => import('./KVGLeistungen.jsx'));
// Fach Impfausweis (19.11.2026): über den Eingang des Bereichs, eigener Baustein.
// Die vier Fächer (Impfausweis, Karteikarten, Blister, Fiebertagebuch) als EIN nachgeladener Baustein (23.11.2026).
const NotfallFach = lazyMitTexten(() => import('./bereiche/notfall/notfall.js').then((m) => ({ default: m.NotfallFach })));
const FlyerView = lazyMitTexten(() => import('./FlyerView.jsx'));
// MerklisteView: seit 27.10.2026 keine eigene Seite — Reiter in «Was ansteht» (UMLEITUNGEN, CalendarReminders.jsx).
const SearchView = lazyMitTexten(() => import('./SearchView.jsx'));
import { runtimeEventBus } from './runtime/singleton.ts';
import { text, weight, leading, space, radius, shadow, fontFamily, duration, ease } from './config/tokens.js';
import { knopfStil, linkStil, KNOPF_RADIUS } from './components/PrimaryButton.jsx';
// Glossar nachgeladen (23.11.2026, Startbündel-Deckel 65 kB): die Leistungs-Zeile unten ist sein
// einziger Nutzer im Startbündel. Bis es da ist, steht derselbe Satz ohne Glossar-Unterstreichung.
const GlossarText = lazyMitTexten(() => import('./GlossarBegriff.jsx').then((m) => ({ default: m.GlossarText })));
import { inDays } from './utils/helpers.js';
// heuteIso (utils/fristen.js) zog die ganze Fristen-Datei ins Startbündel; inDays(0) liefert dasselbe (lokal,
// YYYY-MM-DD) und liegt ohnehin hier (Startbündel-Diät 26.10.2026).
import { uebernehmen, nachSchuldenSpeichern } from './utils/offenePosten.js';
import { installiereNeuLadenNachDeploy } from './utils/neuLadenNachDeploy.js';

// Tab über einen Deploy offen gelassen → nachgeladene Ansicht fehlt → einmal neu laden.
installiereNeuLadenNachDeploy();

// Per-view error boundary — catches crashes in individual tools
// without taking down the entire app
// Fehlergrenze je Ansicht, Kapitel und Schublade: components/Fehlergrenze.jsx (30.11.2026).
const ViewErrorBoundary = Fehlergrenze;

// Language switcher component
// Native language names — ready to scale to many more languages (asylum focus).
// Geplante Asyl-Sprachen sind hier schon erfasst (native Schreibweise), damit
// die Aktivierung nur noch je einen Eintrag in i18n/index.js SUPPORTED + loaders
// braucht, sobald eine professionell übersetzte Sprachdatei vorliegt.
// Siehe docs/i18n-sprachausbau.md.
const LANGUAGE_NATIVE_NAMES = {
  // O14: Rumantsch als provisorisch kennzeichnen (Bauliste §10, E30) — die Übersetzung
  // ist noch nicht gegengelesen (rm.js Z. 2).
  de: 'Deutsch', en: 'English', fr: 'Français', it: 'Italiano', rm: 'Rumantsch (provisoric)',
  // Geplant (noch nicht in SUPPORTED — erst mit verifizierter Übersetzung):
  ti: 'ትግርኛ',          // Tigrinya (Eritrea/Äthiopien)
  sq: 'Shqip',          // Albanisch (Westbalkan)
  ar: 'العربية',        // Arabisch (RTL)
};

const LanguageSwitcher = ({ palette }) => {
  const { t, lang, setLanguage, supportedLanguages } = useT();

  return React.createElement('div', { style: { position: 'relative', display: 'inline-flex', alignItems: 'center' } },
    // Globe — universal "language" symbol, recognisable without reading
    React.createElement('span', {
      'aria-hidden': 'true',
      style: { position: 'absolute', insetInlineStart: '9px', pointerEvents: 'none', color: palette.mid, display: 'inline-flex' }
    },
      zeichen('globe', 14, 2)
    ),
    // Eingeklappt zeigen wir nur das Kürzel (DE) über ein Overlay; die aufgeklappte
    // Auswahlliste zeigt die ausgeschriebenen Namen (Deutsch, English …). Dazu wird
    // der Select-Text transparent gemacht und die feste Breite hält ihn kompakt.
    React.createElement('select', {
      value: lang,
      onChange: (e) => setLanguage(e.target.value),
      'aria-label': t('common.selectLanguage'),
      'data-sprachwahl': '',
      style: {
        appearance: 'none', WebkitAppearance: 'none', MozAppearance: 'none',
        background: palette.up, color: 'transparent',
        border: '1px solid ' + palette.feldrand, borderRadius: radius.sm,
        paddingBlock: '4px', paddingInlineStart: '32px', paddingInlineEnd: '26px',
        fontSize: text.xs, fontWeight: '600',
        cursor: 'pointer', fontFamily: 'inherit', lineHeight: 1,
        width: '72px',
      }
    },
      supportedLanguages.map(l =>
        // Aufgeklappte Auswahl: ausgeschriebener nativer Name (für alle Sprachen)
        React.createElement('option', { key: l, value: l, style: { color: palette.text, background: palette.up } }, LANGUAGE_NATIVE_NAMES[l] || l.toUpperCase())
      )
    ),
    // Overlay: kompaktes Kürzel der aktuell gewählten Sprache (DE/EN/FR/IT/RM)
    React.createElement('span', {
      'aria-hidden': 'true',
      style: { position: 'absolute', insetInlineStart: '30px', pointerEvents: 'none', color: palette.text, fontSize: text.xs, fontWeight: '600', lineHeight: 1 }
    }, lang.toUpperCase()),
    React.createElement('span', {
      'aria-hidden': 'true',
      style: { position: 'absolute', insetInlineEnd: '9px', pointerEvents: 'none', color: palette.mid, fontSize: '10px' }
    }, aufklappZeichen(true))
  );
};

const VorlesenToggle = ({ palette, t, vorlesen }) => {
  return React.createElement('button', {
    'aria-label': t('vorlesen.toggle'),
    'aria-pressed': vorlesen.enabled,
    onClick: vorlesen.toggle,
    title: t('vorlesen.toggle'),
    style: {
      padding: '8px 8px', minHeight: '44px', minWidth: '44px',
      background: vorlesen.enabled ? palette.sand + '30' : 'transparent',
      color: vorlesen.enabled ? palette.text : palette.mid,
      // Sichtbarer Ruhe-Rand (44px-Tap-Ziel, WCAG 2.5.8) statt transparent.
      border: '1px solid ' + (vorlesen.enabled ? palette.sand : palette.border),
      borderRadius: KNOPF_RADIUS,
      cursor: 'pointer',
      fontSize: text.xs,
      lineHeight: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '4px',
      transition: `background ${duration.normal}ms ${ease}, color ${duration.normal}ms ${ease}, border-color ${duration.normal}ms ${ease}`,
    },
  },
    zeichen('lautsprecher', 14),
    React.createElement('span', {
      style: { display: 'none' },
      className: 'mp-vorlesen-label',
    }, t('vorlesen.label'))
  );
};

// Leiser Boden-Anker — nur auf dem Handy (isMobile). Additiv: die Kopfzeile mit
// Hamburger bleibt, nichts wird entfernt. Ungerade 5 Slots (2 + Mitte + 2), damit der
// zentrale Erfassen-Knopf wirklich mittig sitzt; er fächert ruhig in Schnell-Aktionen auf.
// Ein Zeichen aus dem Register in fester Grösse — Kopfzeile, Barrierefreiheit, Boden-Anker.
// Seit dem Icon-Plan (Schritt 3, 06.11.2026); vorher zeichnete main.jsx jedes Zeichen selbst.
// `strich` hält die bisherige Strichstärke der Stelle, damit sich nichts sichtbar verschiebt.
const zeichen = (name, px, strich, extra) => {
  const IconFn = Icons[name];
  if (!IconFn) return null;
  return React.cloneElement(IconFn(), { width: px, height: px, ...(strich ? { strokeWidth: strich } : {}), ...extra });
};

const bottomIcon = (name, color, size) => zeichen(name, size || 20, 1.6, { stroke: color, style: { color } });

// Sackmesser mit Zustand (seit 07.11.2026 = Menü, Icon-Besprechung «B»): die Werkzeuge fahren aus
// dem Griff, solange das Menü offen ist (open). Geschlossen bleibt eine Klinge halb draussen
// (Stebler Studios 09.11.2026, «Ja, halb aufgeklappt»): auf dem Handy deckt das offene Menü die Leiste
// ab, man sieht dort nur das geschlossene Zeichen — als blosser Griff war es kaum als Sackmesser lesbar.
// Die Klinge dreht um ihren Drehpunkt (15|10) von halb (22.5°) auf ganz (45°); das zweite Werkzeug
// skaliert um (15|14) aus/ein.
const SACKMESSER_HALB = 'rotate(22.5deg)';
const SackmesserIcon = ({ open, color, size = 20 }) => {
  const s = size;
  const bewegung = `transform ${duration.normal}ms ${ease}, opacity ${duration.normal}ms ${ease}`;
  const klinge = { transformBox: 'view-box', transformOrigin: '15px 10px', transform: open ? 'rotate(0deg)' : SACKMESSER_HALB, transition: bewegung };
  const zweites = {
    transformBox: 'view-box', transformOrigin: '15px 14px',
    transform: open ? 'scale(1)' : 'scale(0.02)', opacity: open ? 1 : 0, transition: bewegung,
  };
  return React.createElement('svg', {
    width: s, height: s, viewBox: '0 0 24 24', fill: 'none', stroke: color,
    strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true',
  },
    // Griff — immer da
    React.createElement('path', { d: 'M8 9 H15 A3 3 0 0 1 15 15 H8 A3 3 0 0 1 8 9 Z' }),
    // Klinge — geschlossen halb draussen, offen ganz
    React.createElement('path', { d: 'M15 10 L21 4', style: klinge }),
    // zweites Werkzeug — nur offen
    React.createElement('path', { d: 'M15 14 L20 18.5', style: zweites })
  );
};
const BottomAnchor = ({ palette, t, view, onNavigate, onMenu, menuOffen, leftHand }) => {
  const [fanOpen, setFanOpen] = useState(false);
  // Escape schliesst den Erfassen-Fächer (wie der Backdrop-Klick) — Tastatur-Parität.
  useEffect(() => {
    if (!fanOpen) return;
    const onKey = (e) => { if (e.key === 'Escape') setFanOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fanOpen]);
  const slot = (it) => React.createElement('button', {
    key: it.key, onClick: it.onClick, 'aria-label': it.label,
    'aria-current': it.active ? 'page' : undefined,
    style: {
      // alignSelf stretch + flex-start: die Zeichen stehen auf einer Linie, auch wenn ein
      // Name zweizeilig umbricht («Was steht mir zu?», 23.10.2026).
      flex: 1, alignSelf: 'stretch', justifyContent: 'flex-start', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
      padding: '8px 2px', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
      color: it.active ? palette.text : palette.mid,
    },
  },
    it.icon === 'sackmesser'
      ? React.createElement(SackmesserIcon, { open: !!it.offen, color: it.offen ? palette.sage : palette.mid })
      : bottomIcon(it.icon, it.active ? palette.sage : palette.mid),
    React.createElement('span', { style: { fontSize: text.xs, lineHeight: 1.2, textAlign: 'center', fontWeight: it.active ? weight.medium : weight.normal } }, it.label),
    React.createElement('span', { style: { width: '4px', height: '4px', borderRadius: '50%', background: it.active ? palette.sage : 'transparent' } })
  );
  const fan = [
    { key: 'tresor', label: t('nav.capDokument'), icon: 'ordner', left: 'calc(50% - 104px)', bottom: '84px' },
    { key: 'kk', label: t('nav.capBeleg'), icon: 'quittung', left: 'calc(50% - 40px)', bottom: '126px' },
    { key: 'calendar', label: t('nav.capFrist'), icon: 'kalenderPlus', left: 'calc(50% + 40px)', bottom: '126px' },
    { key: 'merkliste', label: t('nav.merkliste'), icon: 'lesezeichen', left: 'calc(50% + 104px)', bottom: '84px' },
  ];
  return React.createElement(React.Fragment, null,
    React.createElement('div', {
      onClick: () => setFanOpen(false), 'aria-hidden': 'true',
      style: { position: 'fixed', inset: 0, background: 'rgba(30,34,32,0.10)', opacity: fanOpen ? 1 : 0, pointerEvents: fanOpen ? 'auto' : 'none', transition: `opacity ${duration.normal}ms ${ease}`, zIndex: 40 },
    }),
    fan.map((a, i) => React.createElement('button', {
      key: a.key, onClick: () => { setFanOpen(false); onNavigate(a.key); }, 'aria-label': a.label, tabIndex: fanOpen ? 0 : -1,
      style: {
        position: 'fixed', left: a.left, bottom: a.bottom,
        transform: fanOpen ? 'translateX(-50%)' : 'translateX(-50%) translateY(12px)',
        opacity: fanOpen ? 1 : 0, pointerEvents: fanOpen ? 'auto' : 'none',
        transition: `opacity ${duration.normal}ms ${ease}, transform ${duration.normal}ms ${ease}`,
        transitionDelay: fanOpen ? (i * 0.03) + 's' : '0s',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px',
        background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', zIndex: 42,
      },
    },
      React.createElement('span', { style: { width: '48px', height: '48px', borderRadius: '50%', background: palette.surface, border: '0.5px solid ' + palette.sage, display: 'flex', alignItems: 'center', justifyContent: 'center', color: palette.sage, boxShadow: shadow.sm } }, bottomIcon(a.icon, palette.sage)),
      React.createElement('span', { style: { fontSize: text.xs, color: palette.mid } }, a.label)
    )),
    React.createElement('nav', {
      'aria-label': t('nav.menu'),
      style: {
        // Papier mit Haarlinie, ohne Milchglas (Querschnitt 1 A-A, Stebler Studios 09.11.2026).
        display: 'flex', alignItems: 'flex-end', flexShrink: 0, borderTop: '1px solid ' + palette.border,
        background: palette.surface,
        // Immer sichtbar am unteren Rand; Safe-Area hält den iOS-Home-Indikator frei.
        position: 'fixed', left: 0, right: 0, bottom: 0, zIndex: 41,
        paddingBottom: 'env(safe-area-inset-bottom)',
      },
    },
      // Linkshänder-Modus spiegelt die Slot-Reihenfolge; die zentrale „+"-Insel bleibt
      // in der Mitte. Seit 23.10.2026 wieder zwei je Seite (Stebler Studios: sieben waren
      // am Handy zu viel): Kalender liegt im „+"-Fächer und im Menü, die Suche oben im Menü.
      ...(() => {
        const left1 = slot({ key: 'dashboard', label: t('nav.dashboard'), icon: 'feldstecher', active: view === 'dashboard', onClick: () => onNavigate('dashboard') });
        const left2 = slot({ key: 'gepaeck', label: t('nav.rucksack'), icon: 'rucksack', active: view === 'gepaeck', onClick: () => onNavigate('gepaeck') });
        const center = React.createElement('div', { key: 'fab', style: { flex: 1, display: 'flex', justifyContent: 'center' } },
          React.createElement('button', {
            onClick: () => setFanOpen((o) => !o), 'aria-label': t('nav.erfassen'), 'aria-expanded': fanOpen,
            // O17 · Der Fächer ist KEIN Dialog, sondern eine Auswahl an diesem Knopf:
            // er bleibt sichtbar, der Fokus bleibt auf ihm, eine Fokus-Falle wäre hier
            // falsch. Was ihm fehlte, ist der Rückweg ohne Maus — Escape schliesst.
            onKeyDown: (e) => { if (e.key === 'Escape' && fanOpen) { e.preventDefault(); setFanOpen(false); } },
            style: { width: '52px', height: '52px', borderRadius: '50%', background: palette.sand, color: palette.onSand, border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginTop: '-16px', boxShadow: '0 2px 9px rgba(0,0,0,0.16)' },
          },
            React.createElement('span', { style: { display: 'inline-flex', transition: `transform ${duration.normal}ms ${ease}`, transform: fanOpen ? 'rotate(45deg)' : 'none' } }, bottomIcon('plus', '#fff', 26))
          )
        );
        const right1 = slot({ key: 'situationen', label: t('dashboard.anspruchTitle'), icon: 'wegweiser', active: view === 'situationen', onClick: () => onNavigate('situationen') });
        const right2 = slot({ key: 'menu', label: t('nav.menu'), icon: 'sackmesser', active: false, offen: menuOffen, onClick: onMenu });
        return leftHand
          ? [right2, right1, center, left2, left1]
          : [left1, left2, center, right1, right2];
      })()
    )
  );
};

const useViewport = () => {
  const [w, setW] = useState(() => typeof window !== 'undefined' ? window.innerWidth : 400);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener('resize', h);
    return () => window.removeEventListener('resize', h);
  }, []);
  return w;
};

// demo: nur gesetzt, wenn die Code-Wand die Demo öffnet (K7) — { data, onLeave }.
const AppInner = ({ demo }) => {
  const { t, lang, setLanguage, supportedLanguages, anrede, setAnrede } = useT();
  const [isDarkMode, setIsDarkMode] = useState(() => { try { return JSON.parse(localStorage.getItem('or5_theme') || 'true'); } catch { return true; } });
  const [readable, setReadable] = useState(() => { try { return localStorage.getItem('or5_readable') === 'true'; } catch { return false; } });
  // „Einfache Ansicht" (Analphabeten-/Low-Literacy-Modus): icon-zentriertes Dashboard
  // + automatisches Vorlesen. Persistent, geräteweit.
  const [simpleView, setSimpleView] = useState(() => { try { return localStorage.getItem('or5_simpleView') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('or5_simpleView', simpleView ? '1' : '0'); } catch {} }, [simpleView]);
  // Schwarzweiss-/Ruhe-Modus: entsättigt die ganze App (weniger Reiz, dumbphone-nah)
  // Sichtschutz «Beträge verbergen»: das Attribut wird im Klick gesetzt, VOR dem neuen Rendern —
  // betrag() in utils/geld.js liest es beim Rendern. Erstwert aus public/theme-init.js.
  const [betraegeAus, setBetraegeAus] = useState(() => document.documentElement.dataset.betraege === 'aus');
  const umschaltenBetraege = () => {
    const aus = !betraegeAus;
    if (aus) document.documentElement.dataset.betraege = 'aus'; else delete document.documentElement.dataset.betraege;
    try { localStorage.setItem('or5_betraege', aus ? '1' : '0'); } catch {}
    setBetraegeAus(aus);
  };
  const [grayscale, setGrayscale] = useState(() => { try { return localStorage.getItem('or5_grayscale') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('or5_grayscale', grayscale ? '1' : '0'); } catch {} }, [grayscale]);
  // Der Filter sitzt auf <html>, nicht auf dem App-Rahmen: ein `filter` auf einem Vorfahren
  // macht ihn zum Bezugsrahmen für `position: fixed` — der Boden-Anker scrollte dann mit
  // und sprang (gemeldet 23.10.2026). Das Wurzelelement ist von dieser Regel ausgenommen.
  useEffect(() => {
    const html = document.documentElement;
    html.style.filter = grayscale ? 'grayscale(1)' : '';
    return () => { html.style.filter = ''; };
  }, [grayscale]);
  // Farbenblind-Modus: tauscht das Rot-Grün-Paar sage/rose gegen Blau/Orange (opt-in)
  const [colorBlind, setColorBlind] = useState(() => { try { return localStorage.getItem('or5_colorblind') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('or5_colorblind', colorBlind ? '1' : '0'); } catch {} }, [colorBlind]);

  // Reduzierte Bewegung: In-App-Schalter, der das <html data-reduce-motion> setzt.
  // Der globale CSS-Block in tokens.css stellt dann alle Animationen/Übergänge still.
  const [reduceMotion, setReduceMotion] = useState(() => { try { return localStorage.getItem('or5_reducemotion') === '1'; } catch { return false; } });
  useEffect(() => {
    try { localStorage.setItem('or5_reducemotion', reduceMotion ? '1' : '0'); } catch {}
    try { document.documentElement.setAttribute('data-reduce-motion', reduceMotion ? '1' : '0'); } catch {}
  }, [reduceMotion]);

  // Linkshänder-Modus (nur Handy): Schubladen fahren von links ein und der Boden-
  // Anker spiegelt sich, damit die Einhand-Bedienung dem linken Daumen entgegenkommt.
  const [leftHand, setLeftHand] = useState(() => { try { return localStorage.getItem('or5_lefthand') === '1'; } catch { return false; } });
  useEffect(() => { try { localStorage.setItem('or5_lefthand', leftHand ? '1' : '0'); } catch {} }, [leftHand]);

  // «Mehr Kontrast» des Geräts (prefers-contrast: more): Haarlinien werden 3:1-Ränder (applyMehrKontrast).
  const [mehrKontrast, setMehrKontrast] = useState(() => { try { return window.matchMedia('(prefers-contrast: more)').matches; } catch { return false; } });
  useEffect(() => {
    let mq; try { mq = window.matchMedia('(prefers-contrast: more)'); } catch { return undefined; }
    const neu = (e) => setMehrKontrast(e.matches);
    mq.addEventListener?.('change', neu);
    return () => mq.removeEventListener?.('change', neu);
  }, []);
  const palette = applyMehrKontrast(applyColorBlind(isDarkMode ? DARK_PALETTE : LIGHT_PALETTE, colorBlind), mehrKontrast);
  const vorlesen = useVorlesen(lang);
  const vw = useViewport();
  const isTablet = vw >= 768;
  // Unter dieser Breite passt die volle Kopfzeile (Logo + 5 Bedienelemente + Menü)
  // nicht mehr in eine Reihe → Sekundär-Bedienelemente wandern ins ☰-Menü.
  const isMobile = vw < 560;
  const contentMax = vw >= 1024 ? '780px' : isTablet ? '680px' : '520px';

  // ─── Kopfhöhe als CSS-Variable ───────────────────────────────────────────
  // Seit das Dokument selbst scrollt, klebt der Kopf (position: sticky) über dem
  // Inhalt. Alles, was sich darunter hängen soll — die Sektionsreiter im
  // ChapterView, die Reiter im Vorsorge-Rechner — braucht seine Höhe. Die ist
  // nicht konstant: auf schmalen Schirmen bricht die Kopfzeile um (73 px statt
  // 52 px gemessen). Deshalb gemessen statt geraten, und bei jeder Änderung neu.
  useEffect(() => {
    const kopf = document.querySelector('header[role="banner"]');
    if (!kopf) return;
    const setzen = () => {
      try {
        document.documentElement.style.setProperty('--mp-kopf-h', Math.round(kopf.getBoundingClientRect().height) + 'px');
      } catch { /* Stil-Zugriff blockiert — die Reiter fallen auf den Vorgabewert zurück */ }
    };
    setzen();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', setzen);
      return () => window.removeEventListener('resize', setzen);
    }
    const beobachter = new ResizeObserver(setzen);
    beobachter.observe(kopf);
    return () => beobachter.disconnect();
  }, [isMobile, simpleView]);

  // ─── Data loading with migration ──────────────────────────
  const [data, setData] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('or5_data') || '{}');
      const result = migrateData(raw);
      if (result.migrated) {
        localStorage.setItem('or5_data', JSON.stringify(result.data));
        console.info('[app] Data migrated v' + result.fromVersion + ' → v' + result.toVersion);
      }
      if (result.error) {
        console.error('[app] Migration error:', result.error);
      }
      const validation = validateData(result.data);
      if (!validation.valid) {
        console.warn('[app] Data validation warnings:', validation.errors);
      }
      return validation.sanitized;
    } catch { return {}; }
  });

  const [documents, setDocuments] = useState(() => {
    try {
      const raw = JSON.parse(localStorage.getItem('or5_docs') || '[]');
      const validation = validateDocs(raw);
      if (!validation.valid) {
        console.warn('[app] Docs validation warnings:', validation.errors);
      }
      return validation.sanitized;
    } catch { return []; }
  });

  // Einmal-Migration: bestehende Inline-Blobs (alte Stände hielten base64 in
  // or5_docs) in IndexedDB verschieben, im State nur Metadaten behalten.
  // Idempotent — nach dem Lauf trägt kein Dokument mehr `data`.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!needsMigration(documents)) return;
      try {
        const { metaDocs, blobs } = splitDocsForMigration(documents);
        for (const [id, dataUrl] of Object.entries(blobs)) {
          await saveDocBlob(id, dataUrl);
        }
        if (!cancelled) setDocuments(metaDocs);
      } catch (e) {
        console.warn('[app] Dokument-Migration übersprungen:', e.message);
      }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Hash routing: read initial view from URL ─────────────
  const [view, setView] = useState(() => {
    const parsed = parseHash();
    return parsed ? parsed.view : 'dashboard';
  });
  const [activeChapter, setActiveChapter] = useState(() => {
    const parsed = parseHash();
    if (parsed && parsed.chapterIndex !== null) {
      return Math.min(parsed.chapterIndex, 6); // 7 chapters (0-6)
    }
    return 0;
  });

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [legalSection, setLegalSection] = useState('privacy');
  // Reiter bzw. Auswahl einer Seite, die frühere Seiten bündelt (F7, 27.10.2026): «Merkliste» in «Was ansteht»,
  // «Alles / Für ein Amt / Für den Notfall» in «Unterlagen drucken». Kommt aus UMLEITUNGEN (`wahl`) oder `extra`.
  const [wahl, setWahl] = useState(() => { const p = parseHash() || {}; if (p.wahl) merkeWahl(p.view, p.wahl); return p.wahl ?? leseWahl(p.view); });
  // Bleibt nach Zurück und Neuladen: Sonst stünde nach «Für ein Amt» wieder die ganze Lebensmappe da (Predeploy 02.11.2026).
  // Gemerkt wird dort, wo die Wahl fällt, nicht in einem Effekt auf [view, wahl]: beim Wegnavigieren
  // kommt `wahl` vor `view`, ein Effekt schrieb die neue Wahl unter die alte Seite (Predeploy 02.11.2026).
  const waehle = (neu) => { setWahl(neu); merkeWahl(view, neu); };
  const [tresorInitialTab, setTresorInitialTab] = useState('all');
  const [kvgInitialTab, setKvgInitialTab] = useState('katalog');
  // Vom Befund („→ nächster Schritt") vorgewählte Brief-Vorlage.
  const [briefInitialTemplate, setBriefInitialTemplate] = useState(null);
  // Angaben, die ein Ablauf dem vorgewählten Brief mitgibt (z. B. Zustelldatum) — nur im Speicher.
  const [briefInitialAngaben, setBriefInitialAngaben] = useState(null);
  // B-1/E22: Zahlen aus dem Schnellcheck, mit denen der IPV-Rechner rechnet (nie im Profil).
  const [ipvUebergabe, setIpvUebergabe] = useState(null);
  const [lastSave, setLastSave] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [onboardingDone, setOnboardingDone] = useState(demo ? true : isOnboardingDone);
  // Erster Auftritt (30.11.2026): Regel in utils/auftritt.js, Bild nachgeladen. Solange das
  // Bild lädt, deckt eine schlichte Fläche im Grund; kommt es nicht innert `duration.slow`,
  // entfällt der Auftritt (reine Gestaltung, nichts geht verloren). `null` = kein Auftritt.
  const [auftritt, setAuftritt] = useState(() => (auftrittZeigen({
    view, onboardingDone: demo ? true : isOnboardingDone(), demo: !!demo, wenigerBewegung: wenigerBewegung(),
    zugang: zugangBeimStart, schonGesehen: false,
  }) && !schonGesehenUndMerken() ? 'laedt' : null));
  const auftrittEnde = React.useCallback(() => setAuftritt(null), []);
  useEffect(() => {
    if (auftritt !== 'laedt') return undefined;
    let weg = false;
    const zuSpaet = setTimeout(() => { weg = true; setAuftritt(null); }, duration.slow);
    import('./components/Auftritt.jsx').then((m) => { if (!weg) { clearTimeout(zuSpaet); setAuftritt(() => m.default); } }, () => setAuftritt(null));
    return () => { weg = true; clearTimeout(zuSpaet); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- nur beim Start
  }, []);
  // Kleine Tour nach dem Onboarding — zeigt sich, bis sie erledigt ODER übersprungen
  // ist; „später" (×) verschiebt sie auf den nächsten Start. Jederzeit übers Menü wieder.
  const [tourOpen, setTourOpen] = useState(false);
  const TOUR_STEPS = [
    { key: 'welcome' },
    { key: 'berge', target: 'berge' },
    { key: 'anspruch', target: 'anspruch' },
    { key: 'privacy' },
    { key: 'start', target: 'naechster-schritt' },
  ];
  // Nach abgeschlossenem Onboarding einmalig anbieten, solange nicht erledigt.
  useEffect(() => {
    if (onboardingDone && !isTourDone()) setTourOpen(true);
  }, [onboardingDone]);
  const [demoModeOn, setDemoMode] = useState(false);
  const [demoData, setDemoData] = useState(demo && demo.data);
  // K24: Dokumente im Beispiel — eigene Liste nur im Arbeitsspeicher.
  // Startet mit den Beispiel-Dokumenten (Kopie, damit Löschen im Beispiel die Vorlage nicht ändert).
  const [demoDocs, setDemoDocs] = useState(() => (demo && Array.isArray(demo.docs) ? [...demo.docs] : []));
  // Demo von der Code-Wand bleibt Demo, bis onLeave zur Code-Wand zurückführt.
  const demoMode = !!demo || demoModeOn;
  const docs = demoMode ? demoDocs : documents;
  const [sandboxMode, setSandboxMode] = useState(false);
  const [sandboxData, setSandboxData] = useState(null);
  // B5: nach «Leer starten» ersetzt Übernehmen den ganzen Stand — erst nach Rückfrage.
  const [sandboxLeer, setSandboxLeer] = useState(false);
  const [ersetzenFragen, setErsetzenFragen] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [dbBlocked, setDbBlocked] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);
  // Läuft die Seite schon als installierte App, ist jeder Installations-Hinweis
  // falsch. Einmal beim Start bestimmt — der Modus wechselt nicht mitten drin.
  const sandboxActive = sandboxMode && sandboxData;
  const activeData = demoMode && demoData ? demoData : (sandboxActive ? sandboxData : data);
  // Sandbox ("Probier-Modus"): writes go to an in-memory copy, never persisted, until applied.
  // Im Beispiel landen Speichern-Knöpfe der Rechner in der Beispiel-Kopie (nur im
  // Arbeitsspeicher) — vorher mischten sie Beispielwerte in den echten Stand.
  const writeData = demoMode ? setDemoData : sandboxActive ? setSandboxData : setData;
  // Welcher Datenstand ist aktiv? Als `key` an Ansichten, die Daten in eigenen Zustand kopieren
  // und selbst zurückschreiben (Schuldenmanager). Deploy-Gate 27.09.2026: nach «Beispiel verlassen»
  // blieb der Schuldenmanager eingehängt, hielt die Beispiel-Listen und schrieb sie beim nächsten
  // Speichern über die ECHTEN Schulden, Betreibungen und Verlustscheine.
  const datenModus = demoMode && demoData ? 'beispiel' : sandboxActive ? 'probe' : 'echt';
  // Für «Gespeichert»-Zeilen: in beiden Fällen bleibt nichts dauerhaft (GespeichertZeile).
  const vorlaeufig = demoMode || !!sandboxActive;
  // K24: Beim Verlassen des Beispiels fällt die Beispiel-Dokumentliste mit weg — sie lag
  // nur im Arbeitsspeicher, und ein nächstes Beispiel beginnt wieder leer.
  const beispielVerlassen = () => { setDemoMode(false); setDemoData(null); setDemoDocs([]); };
  // Beispiel betreten (Fusszeile und Dashboard-Kachel): Demo-Datensatz erst beim Betreten laden;
  // demoMode wird erst gesetzt, wenn er da ist (kein Render-Fenster mit demoMode ohne demoData —
  // sonst zeigte das «Beispiel» die echten Daten). Das Beispiel beginnt ohne Dokumente (K24).
  const beispielBetreten = () => import('./config/demoData.js').then((m) => { setDemoData(m.DEMO_DATA); setDemoDocs([...(m.DEMO_DOCS || [])]); setDemoMode(true); setSandboxMode(false); setSandboxData(null); setView('dashboard'); }).catch((e) => { console.warn('Beispiel konnte nicht geladen werden', e); });
  const probeSchliessen = () => { setSandboxMode(false); setSandboxData(null); setSandboxLeer(false); setErsetzenFragen(false); };
  const enterSandbox = () => { setSandboxData(JSON.parse(JSON.stringify(data))); setSandboxMode(true); setSandboxLeer(false); setErsetzenFragen(false); beispielVerlassen(); };
  const discardSandbox = probeSchliessen;
  // Leere Probe ({}) lässt den Stand unberührt; nach «Leer starten» fragt Übernehmen
  // zuerst nach, weil es den ganzen Stand ersetzt (B5, utils/probeUebernehmen.js).
  const applySandbox = (bestaetigt) => {
    const r = probeUebernehmen({ probe: sandboxData, leerGestartet: sandboxLeer, bestaetigt });
    if (r.aktion === 'fragen') { setErsetzenFragen(true); return; }
    if (r.aktion === 'ersetzen') setData(r.stand);
    probeSchliessen();
  };
  // Leere Tafel im Probier-Modus: für ein frisches Beispiel (z.B. jemandem zeigen),
  // ohne die eigenen Zahlen — nichts wird persistiert, ausser nach ausdrücklicher Frage.
  const blankSandbox = () => { setSandboxData({}); setSandboxMode(true); setSandboxLeer(true); setErsetzenFragen(false); beispielVerlassen(); };
  // «Zurück» entfernt den fokussierten Knopf mit der Rückfrage; der Fokus fiele sonst
  // auf <body>. Er geht zurück auf «In den Stand übernehmen», von wo die Frage kam.
  const uebernehmenKnopf = React.useRef(null);
  const zurueckFokus = React.useRef(false);
  const rueckfrageZurueck = () => { zurueckFokus.current = true; setErsetzenFragen(false); };
  useEffect(() => {
    if (ersetzenFragen || !zurueckFokus.current) return;
    zurueckFokus.current = false;
    if (uebernehmenKnopf.current) uebernehmenKnopf.current.focus();
  }, [ersetzenFragen]);
  // Views where "neben dem eigenen Stand rechnen" is meaningful → prominent entry chip
  // ('finanzuebersicht' stand hier bis 24.10.2026; ob der Knopf ins Kapitel Finanzen kommt,
  // ist Bauschritt 6 der Zusammenlegung, docs/entscheide/finanzen-fusion.md.)
  // 'sync' statt 'budget' seit 27.10.2026 (F7-L7): der CSV-Import ist ein Teil des Monatsbudgets.
  const SANDBOX_VIEWS = ['tax', 'sync', 'vorsorge', 'alv', 'eo', 'schulden', 'premium', 'sozialhilfe', 'situationen', 'anspruchcheck'];

  // Build translated chapters — recalculates when language changes
  const chapters = useMemo(() => getChapters(t), [t]);
  // Kapitel-Seiten: bis 25.10.2026 war der Hintergrund hinter der Kapitelkarte in der Bereichsfarbe
  // getönt (Entscheid 27.09.2026). Seit dem Muster M5 gibt es keine Karte mehr; die Farbe trägt das
  // Landschaftsband oben im Kapitel (ChapterView), die Seite bleibt palette.bg wie im Entwurf.
  const seitenGrund = palette.bg;

  // Woher man in die aktuelle Ansicht kam (Entscheid 25.09.2026: Brotkrume + Herkunft).
  // Steht im Verlaufs-Eintrag, nicht nur hier — darum überlebt es Neuladen und
  // stimmt nach der Zurück-Taste des Browsers wieder.
  const [herkunft, setHerkunft] = useState(() => leseHerkunft());

  // ─── Hash routing: sync URL when view changes ─────────────
  const [startAnker] = useState(() => (parseHash() || {}).anker);
  const isFirstRender = React.useRef(true);
  useEffect(() => {
    const chapterIdx = view === 'chapter' ? activeChapter : null;
    if (isFirstRender.current) {
      // First render: replace URL without creating a history entry
      replaceHash(view, chapterIdx);
      isFirstRender.current = false;
    } else {
      setHash(view, chapterIdx);
    }
    setHerkunft(leseHerkunft());
  }, [view, activeChapter]);

  // Direkteinstieg über einen umgeleiteten Link (#/finanzuebersicht): zur Sprungmarke.
  // Die Sprungmarke steht fest, bevor der Effekt oben die Adresse auf das Ziel umschreibt (Predeploy 02.11.2026).
  useEffect(() => {
    if (startAnker) springeZuAnker(startAnker);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ─── Leises Einblenden beim Ansichtswechsel (utils/einblenden.js) ─
  // Nicht beim ersten Bild, nicht nach «Zurück» (dort gilt die gemerkte Stelle).
  // Eine Markierung: true = erstes Bild oder nach «Zurück» → still; sonst einblenden.
  const stillBleiben = React.useRef(true);
  // Abmeldung der Überschrift-Suche nach einem Wechsel (utils/fokusUeberschrift.js).
  const fokusAbmelden = React.useRef(null);
  // Gerichtet (30.11.2026): tiefer von rechts, hinauf von links, quer nur Deckkraft (config/ansichtenEbenen.js).
  const letzterOrt = React.useRef(null);
  useEffect(() => {
    const ort = ortVon(view, activeChapter);
    blendeEin(document.getElementById('mp-main'), { zurueck: stillBleiben.current, richtung: richtung(letzterOrt.current, ort) });
    letzterOrt.current = ort;
    stillBleiben.current = false;
  }, [view, activeChapter]);

  // ─── Hash routing: listen for browser back/forward ────────
  useEffect(() => {
    const cleanup = onHashChange((parsed) => {
      stillBleiben.current = true;
      // startTransition: das Ziel kann ein noch nicht geladener Lazy-Chunk sein — so darf
      // React den Suspense-Fallback (CalmLoader) zeigen statt „suspended on sync input" zu werfen.
      startTransition(() => {
        if (parsed.view === 'chapter' && parsed.chapterIndex !== null) {
          // Clamp to valid chapter range
          const maxIdx = chapters.length > 0 ? chapters.length - 1 : 0;
          setActiveChapter(Math.min(parsed.chapterIndex, maxIdx));
        }
        setView(parsed.view);
        if (parsed.wahl) merkeWahl(parsed.view, parsed.wahl);
        setWahl(parsed.wahl ?? leseWahl(parsed.view));
        setHerkunft(leseHerkunft());
      });
      // Ein alter Eintrag (#/finanzuebersicht) kommt als Kapitel mit Sprungmarke zurück — dorthin,
      // ausser es gibt eine gemerkte Stelle (die gilt dann, siehe unten).
      // Die Adresse zeigt danach das Ziel, nicht den alten Namen — auch wenn das Kapitel schon offen
      // war und sich darum kein Zustand ändert, der sie sonst nachführt.
      if (parsed.anker || parsed.ersetzen) replaceHash(parsed.view, parsed.chapterIndex);
      if (parsed.anker && parsed.stelle === null) springeZuAnker(parsed.anker);
      // Zurück an die Stelle, an der man die Ansicht verlassen hat (merkeStelle in
      // handleNavigate). Zwei Frames: erst rendert die Ansicht, dann hat sie ihre Höhe.
      // Die Übersicht lädt Teile nach (BergDetail, Leistungen, Instrumente): nach zwei
      // Frames ist sie noch zu kurz, die Stelle wurde gekappt — gemessen 27.09.2026: bei
      // 4081 px verlassen, bei 955 px gelandet. Darum nachfassen, bis die Stelle erreicht
      // ist (höchstens 1,5 s) — und sofort aufhören, sobald die Person selbst scrollt.
      if (parsed.stelle !== null) {
        const ziel = parsed.stelle;
        const bis = performance.now() + 1500;
        let aus = false;
        const halt = () => { aus = true; };
        const opts = { once: true, passive: true };
        ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.addEventListener(ev, halt, opts));
        const fassen = () => {
          if (aus) return;
          window.scrollTo({ top: ziel, behavior: 'instant' });
          if (Math.abs(window.scrollY - ziel) > 2 && performance.now() < bis) requestAnimationFrame(fassen);
          else ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach((ev) => window.removeEventListener(ev, halt, opts));
        };
        requestAnimationFrame(() => requestAnimationFrame(fassen));
      }
    });
    return cleanup;
  }, [chapters.length]);

  // Register service worker + check overdue reminders on mount
  useEffect(() => {
    // Startbündel-Diät (23.10.2026): beides läuft erst nach dem ersten Bild, darum nachgeladen.
    import('./utils/notifications.js').then(({ registerServiceWorker, checkOverdueReminders }) => {
      registerServiceWorker();
      checkOverdueReminders(t);
    }).catch(() => { /* offline beim ersten Start: SW und Erinnerung beim nächsten Öffnen */ });
    // PLZ->Gemeinde-Daten vorladen, damit Kanton/City-Autofill schon beim ersten PLZ-Eintrag greift
    preloadPLZ();
    // Die Menü-Schubladen liegen seit dem Deckel-Durchgang ausserhalb der Startdatei.
    // Im Leerlauf nach dem ersten Bild nachholen: dann ist das Stück da, bevor jemand
    // das Menü antippt — die Ersparnis bleibt, das Stocken kommt gar nicht erst.
    const vorladen = () => { import('./MobileNav.jsx'); };
    const leerlauf = window.requestIdleCallback
      ? window.requestIdleCallback(vorladen, { timeout: 2000 })
      : setTimeout(vorladen, 1200);
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(leerlauf);
      clearTimeout(leerlauf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- Nur beim Mount: SW-Registrierung/Preload dürfen bei Sprachwechsel NICHT neu laufen; `t` wird hier einmalig durchgereicht.
  }, []);

  // ─── Automatic backup on mount (once per 12h) ─────────────
  // K25: In der Demo von der Code-Wand (K7) sperrt der Speicher-Schirm IndexedDB.
  // Der Backup-Lauf scheiterte dort zwar folgenlos, schrieb aber zwei rote Zeilen in
  // die Konsole («IDB getAllKeys error», «[backup] Failed»). Im Demo-Zustand wird der
  // Weg deshalb gar nicht erst betreten — der Schirm bleibt unangetastet.
  useEffect(() => {
    if (demo) return;
    import('./utils/autoBackup.js').then(({ createBackup }) => createBackup()).then(result => {
      if (result && result.success) {
        console.info('[app] Auto-backup created:', result.id);
      }
    }).catch(() => { /* backup is best-effort */ });
  }, [demo]);

  // Sync document expiry dates → calendar reminders
  // Nachgeladen wie oben; das Modul ist nach dem ersten Mal im Speicher, die Reihenfolge der
  // Aufrufe bleibt (aufgelöste Importe laufen in Aufruf-Reihenfolge).
  useEffect(() => {
    import('./utils/docReminders.js')
      .then(({ syncDocumentReminders }) => syncDocumentReminders(documents, t))
      .catch(() => { /* Erinnerungen holt der nächste Lauf nach */ });
  }, [documents, t]);

  useEffect(() => {
    // try/catch wie bei allen anderen Storage-Zugriffen in dieser Datei: im Privat-Modus oder
    // bei vollem Speicher wirft setItem, und das Thema darf nie die App in den ErrorBoundary reissen.
    try { localStorage.setItem('or5_theme', JSON.stringify(isDarkMode)); } catch (e) { /* Thema bleibt für diese Sitzung */ }
    // data-theme markiert den Modus für tokens.css (Fokusring braucht im Hellmodus
    // eine dunklere Farbe für WCAG 1.4.11; der Rest der Farben kommt aus den JS-Paletten).
    try { document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light'); } catch {}
    // Browserleiste mitziehen (30.11.2026, siehe public/theme-init.js).
    try { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', (isDarkMode ? DARK_PALETTE : LIGHT_PALETTE).bg); } catch {}
    // Ast-Farben für die Seiten-Zeichen (Icon-Plan, Bauplan B4): eine Quelle, lebensbereiche.js.
    try { for (const b of LEBENSBEREICHE) document.documentElement.style.setProperty('--mp-ast-' + b.key, isDarkMode ? b.dark : b.light); } catch {}
  }, [isDarkMode]);
  // Rollenfarben für die Kalender-Abzeichen (Icon-Plan B5c): Blau = Fristen, Rot = warnen (Fassung 9).
  useEffect(() => {
    try { document.documentElement.style.setProperty('--mp-frist', palette.sky); document.documentElement.style.setProperty('--mp-warnen', palette.rose); document.documentElement.style.setProperty('--mp-up', palette.up); } catch {}
  }, [palette.sky, palette.rose, palette.up]);
  useEffect(() => { try { localStorage.setItem('or5_readable', String(readable)); } catch {} document.documentElement.classList.toggle('mp-readable', readable); }, [readable]);
  useEffect(() => {
    const on = () => setIsOffline(false);
    const off = () => setIsOffline(true);
    const blocked = () => setDbBlocked(true);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    window.addEventListener('maloja:db-blocked', blocked);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
      window.removeEventListener('maloja:db-blocked', blocked);
    };
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    // Sprach-spezifische Head-SEO synchron zur aktiven Sprache halten — die
    // statische index.html trägt nur Deutsch. So sehen Google (rendert JS) und
    // geteilte Links die richtige Sprache. Wichtig: canonical zeigt jetzt auf die
    // hreflang-Selbst-URL (?lang=…), damit sich canonical und hreflang nicht mehr
    // widersprechen (vorher canonical statisch „/" → verwarf die Sprachvarianten).
    const canonUrl = 'https://malojaplana.ch/?lang=' + lang;
    const ogLocale = { de: 'de_CH', fr: 'fr_CH', it: 'it_CH', rm: 'rm_CH', en: 'en' }[lang] || 'de_CH';
    const title = t('seo.title');
    const desc = t('seo.description');
    const setMeta = (sel, attr, val) => {
      if (!val) return;
      const el = document.head.querySelector(sel);
      if (el) el.setAttribute(attr, val);
    };
    if (title) document.title = title;
    setMeta('meta[name="description"]', 'content', desc);
    setMeta('link[rel="canonical"]', 'href', canonUrl);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', desc);
    setMeta('meta[property="og:url"]', 'content', canonUrl);
    setMeta('meta[property="og:locale"]', 'content', ogLocale);
  }, [lang, t]);
  useEffect(() => {
    const handler = (e) => { e.preventDefault(); setInstallPrompt(e); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);
  const lastPersistedData = React.useRef(data);
  const lastPersistedDocs = React.useRef(documents);
  // K116: Ein anderer Maloja-Tab hat gespeichert. Dieser Tab hält einen älteren Stand,
  // und das Auto-Save schreibt den ganzen Stand — weiterschreiben hiesse, die Eingaben
  // dort still zu überschreiben (erprobt 24.09.). Kein Zusammenführen: nicht mehr
  // zurückschreiben, ruhig melden, neu laden lassen.
  const [fremdGeaendert, setFremdGeaendert] = useState(false);
  useEffect(() => {
    if (demo) return;
    const onStorage = (e) => { if (istFremdeAenderung(e.key)) setFremdGeaendert(true); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [demo]);
  // B4: Ruhe-Takt, Höchstwartezeit und sofort beim Verlassen — dieselbe Speicherfunktion
  // (utils/autoSave.js). Die Sperre nach fremder Änderung gilt für alle drei.
  const ersteOffeneAenderung = React.useRef(null);
  useEffect(() => {
    const zuletzt = { data: lastPersistedData.current, docs: lastPersistedDocs.current };
    const speichern = () => {
      setIsSaving(true);
      const r = speichereFallsOffen({ storage: localStorage, data, documents, zuletzt, fremdGeaendert });
      setIsSaving(false);
      if (r.status === 'gespeichert') {
        lastPersistedData.current = data;
        lastPersistedDocs.current = documents;
        ersteOffeneAenderung.current = null;
        setLastSave(new Date());
        setSaveError(false);
        runtimeEventBus.publish({
          id: crypto.randomUUID(),
          eventType: 'DATA_PERSISTED',
          timestamp: new Date().toISOString(),
          actor: 'system',
          workflowId: 'auto-save',
        });
      } else if (r.status === 'fehler') {
        // Quota o.ä.: Takt am Leben halten, ruhig melden statt still scheitern. Die
        // Höchstwartezeit beginnt neu, sonst schriebe jeder Tastendruck sofort erneut.
        ersteOffeneAenderung.current = Date.now();
        setSaveError(true);
        if (typeof console !== 'undefined') console.warn('Auto-Save fehlgeschlagen:', r.fehler && r.fehler.name);
      }
    };
    const offen = data !== zuletzt.data || documents !== zuletzt.docs;
    if (!offen) ersteOffeneAenderung.current = null;
    else if (ersteOffeneAenderung.current == null) ersteOffeneAenderung.current = Date.now();
    const timer = setInterval(speichern, AUTOSAVE_RUHE_MS);
    const hoechst = offen ? setTimeout(speichern, hoechstWarteRest(ersteOffeneAenderung.current, Date.now())) : null;
    const abmelden = beimVerlassenSpeichern(window, document, speichern);
    return () => { clearInterval(timer); if (hoechst) clearTimeout(hoechst); abmelden(); };
  }, [data, documents, fremdGeaendert]);

  const updateData = (chapter, field, value) => {
    if (demoMode) return;
    writeData(prev => {
      const next = { ...prev, [chapter]: { ...prev[chapter], [field]: value } };

      // PLZ->Kanton + PLZ->Gemeinde auto-sync (lokal, offline).
      // WICHTIG: nur befüllen, wenn die präzise PLZ-DB geladen ist (gemeinde != null).
      // Sonst liefert cantonFromPLZ den ~18% ungenauen Range-Fallback, der wegen der
      // "fill-if-empty"-Semantik als FALSCHER Kanton kleben bliebe und Steuer/IPV
      // falsch triebe. gemeindeFromPLZ hat keinen Range-Fallback -> != null heisst
      // Modul geladen -> cantonFromPLZ liefert dann den präzisen Kanton.
      if (chapter === 'wohnen' && field === 'postalCode' && value.length === 4) {
        const gemeinde = gemeindeFromPLZ(value);
        if (gemeinde) {
          const detected = cantonFromPLZ(value); // Modul geladen -> präzise
          if (detected) {
            next.basis = { ...next.basis, canton: next.basis?.canton || detected };
            next.behoerden = { ...next.behoerden, cantoneOfTaxation: next.behoerden?.cantoneOfTaxation || detected };
          }
          if (!next.wohnen?.city) {
            next.wohnen = { ...next.wohnen, city: gemeinde };
          }
        }
      }

      if (chapter === 'basis' && field === 'canton' && value) {
        next.behoerden = { ...next.behoerden, cantoneOfTaxation: next.behoerden?.cantoneOfTaxation || value };
      }

      // Geschlecht → Pronomen-Vorschlag, nur wenn noch keins gesetzt (jederzeit
      // überschreibbar). „diverse" setzt bewusst nichts — politisch neutral, kein Zwang.
      if (chapter === 'basis' && field === 'gender' && !next.basis?.pronouns) {
        const pronounByGender = { male: 'he', female: 'she' };
        if (pronounByGender[value]) next.basis = { ...next.basis, pronouns: pronounByGender[value] };
      }

      if (chapter === 'finanzen' && field === 'employer' && value) {
        next.ausbildung = { ...next.ausbildung, employer: next.ausbildung?.employer || value };
      }
      if (chapter === 'ausbildung' && field === 'employer' && value) {
        next.finanzen = { ...next.finanzen, employer: next.finanzen?.employer || value };
      }
      // Arbeitgeber-Adresse folgt demselben Weg wie der Name: einmal tippen, überall da
      // (füllt nur, was leer ist — nie eine bestehende Angabe überschreiben).
      if (chapter === 'finanzen' && field === 'employerAddress' && value) {
        next.ausbildung = { ...next.ausbildung, employerAddress: next.ausbildung?.employerAddress || value };
      }
      if (chapter === 'ausbildung' && field === 'employerAddress' && value) {
        next.finanzen = { ...next.finanzen, employerAddress: next.finanzen?.employerAddress || value };
      }
      // K45: Arbeitsbeginn ↔ Anstellung seit vorbelegen; ein Wert hebt «trifft nicht zu» auf.
      return eintragFolgen(prev, next, chapter, field, value);
    });
  };

  const calculateCompletion = () => gesamtVollstaendigkeit(chapters, activeData);

  // Blob (dataURL) wandert nach IndexedDB; im State/localStorage bleiben nur Metadaten
  // → kein localStorage-Quota-Risiko. K24: im Beispiel landen Upload, Löschen und
  // Ablaufdatum nur in demoDocs (Arbeitsspeicher), nie in IndexedDB oder or5_docs.
  const docAktionen = dokumentAktionen({ demoMode, setDocs: demoMode ? setDemoDocs : setDocuments });

  // Bei idb-Fehler wird geworfen, damit die Upload-UI ihn ruhig anzeigen kann.
  const handleAddDocument = (doc) =>
    docAktionen.hinzufuegen({ ...doc, id: Date.now().toString(), chapter: chapters[activeChapter]?.key || 'basis' });

  // Über «Teilen …» angekommene Datei, von der Person im Eingang der Ablage eingeordnet.
  // Gleicher Weg wie der Upload im Kapitel, gleicher Eintrag im Ereignisprotokoll.
  const handleAddSharedDocument = async (doc) => {
    await docAktionen.hinzufuegen({ ...doc, id: Date.now().toString(), chapter: doc.chapter || 'basis' });
    runtimeEventBus.publish({
      id: crypto.randomUUID(),
      eventType: 'DOCUMENT_UPLOADED',
      timestamp: new Date().toISOString(),
      actor: 'user',
      workflowId: 'document-tresor',
    });
  };

  const handleDeleteDocument = (docId) => {
    // Verwaisten Blob aus IndexedDB entfernen (fire-and-forget).
    docAktionen.loeschen(docId).catch((e) => console.warn('[app] Blob-Löschen fehlgeschlagen:', e.message));
    runtimeEventBus.publish({
      id: crypto.randomUUID(),
      eventType: 'DOCUMENT_DELETED',
      timestamp: new Date().toISOString(),
      actor: 'user',
      workflowId: 'document-tresor',
    });
  };

  const handleDownloadDocument = async (doc) => {
    // doc.data deckt noch-nicht-migrierte / aus inline-Backup restaurierte
    // Dokumente ab; sonst aus IndexedDB nachladen.
    const dataUrl = doc.data || await getDocBlob(doc.id);
    if (dataUrl) {
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = doc.fileName || 'document';
      a.click();
    } else {
      console.warn('[app] Kein Dokument-Inhalt gefunden für', doc.id);
    }
  };

  const handleNavigate = (viewName, chapterIdx, extra) => {
    const umleitung = UMLEITUNGEN[viewName];
    // Eine Ansicht, die es nicht mehr als eigene Seite gibt (utils/hashRouter.js): an ihr Ziel,
    // dort zur Sprungmarke. finanzuebersicht → Kapitel Finanzen, Auswertung (24.10.2026).
    if (umleitung) {
      handleNavigate(umleitung.view, umleitung.chapterIndex, umleitung.wahl || extra);
      springeZuAnker(umleitung.anker);
      return;
    }
    merkeStelle();
    stillBleiben.current = false; // ein Vorwärts-Schritt blendet ein, auch nach einem leeren «Zurück»
    // B-1/E22: Schnellcheck-Zahlen nur für den direkten Weg in den IPV-Rechner (nie ins Profil).
    setIpvUebergabe(viewName === 'premium' && extra ? extra.schnellcheck : null);
    setWahl(extra);
    if (SEITEN_MIT_WAHL.includes(viewName)) merkeWahl(viewName, typeof extra === 'string' ? extra : undefined);
    if (viewName === 'chapter' && chapterIdx !== undefined) {
      setActiveChapter(chapterIdx);
    }
    if (viewName === 'legal' && extra) {
      setLegalSection(extra);
    }
    if (viewName === 'tresor') {
      setTresorInitialTab(extra || 'all');
    }
    if (viewName === 'kvg') {
      setKvgInitialTab(extra || 'katalog');
    }
    if (viewName === 'briefe') {
      // `extra`: Vorlagen-Schlüssel, oder { template, angaben } aus einem Ablauf.
      const vorwahl = extra && typeof extra === 'object' ? extra : { template: extra };
      setBriefInitialTemplate(vorwahl.template || null);
      setBriefInitialAngaben(vorwahl.angaben || null);
    }
    // startTransition: erlaubt den Suspense-Fallback beim Wechsel auf einen Lazy-View.
    startTransition(() => setView(viewName));
    hauptteilFokussieren();
  };

  // Nach einem Ansichtswechsel: nach oben, Fokus auf <main>. Auch für den Sprung aus der
  // Einführung (onSicherungEinspielen) — dort verschwindet der fokussierte Knopf mit der
  // Einführung, ohne das hier läge der Fokus danach auf <body>.
  const hauptteilFokussieren = () => {
    requestAnimationFrame(() => {
      // Das Dokument scrollt, nicht mehr <main> — der Sprung nach oben geht ans Fenster.
      // `preventScroll` bleibt: der Fokus soll die Seite nicht ein zweites Mal bewegen.
      window.scrollTo({ top: 0, behavior: 'instant' });
      // Fokus auf den Seitentitel (30.11.2026, utils/fokusUeberschrift.js), sonst wie bisher auf <main>.
      if (fokusAbmelden.current) fokusAbmelden.current();
      fokusAbmelden.current = fokusAufUeberschrift(document.getElementById('mp-main'));
    });
  };

  // ─── Suche per Taste (10.11.2026) ────────────────────────
  // «/» und ⌘K bzw. Strg+K öffnen die Lupe. Zuhörer und Fokus stehen in utils/suchTaste.js, das
  // NACHGELADEN wird (eingebaut lag das Startbündel über seiner Grenze). Hier nur das Öffnen —
  // über eine Ref, damit der einmal angemeldete Zuhörer immer den aktuellen Stand sieht. Vor der
  // Einführungs-Weiche, weil ein Hook nicht hinter einem frühen return stehen darf.
  const zurSuche = React.useRef(null);
  zurSuche.current = () => {
    if (!onboardingDone) return false;
    if (view !== 'search') handleNavigate('search');
    return true;
  };
  useEffect(() => {
    let abmelden = null, weg = false;
    import('./utils/suchTaste.js').then((m) => { if (!weg) abmelden = m.suchTasteAnmelden(() => zurSuche.current()); }).catch(() => {});
    return () => { weg = true; if (abmelden) abmelden(); };
  }, []);

  // ─── Onboarding gate ─────────────────────────────────────
  if (!onboardingDone) {
    return React.createElement(React.Suspense, { fallback: React.createElement(CalmLoader, { palette, t }) },
      React.createElement(Onboarding, {
        palette, t, setLanguage, supportedLanguages,
        onComplete: () => setOnboardingDone(true),
        onUpdateData: updateData,
        // Leere installierte App: direkt zur Sicherungs-Seite (Begründung in Onboarding.jsx).
        onSicherungEinspielen: () => { setView('export'); setOnboardingDone(true); hauptteilFokussieren(); },
      })
    );
  }

  // Sekundäre Kopfzeilen-Bedienelemente — auf dem Desktop in der Kopfzeile,
  // auf dem Handy ins ☰-Menü eingeklappt (ruhigere, nicht überlaufende Kopfzeile).
  // Gemeinsamer Button-Stil: 44px Tap-Ziel (WCAG 2.5.8) + sichtbarer Ruhe-Rand
  // (`palette.border` statt transparent — die a11y-Schalter waren sonst selbst am
  // schwersten zu treffen). Ausgerichtet zentriert, Icon/Text mittig im 44px-Feld.
  // Fassung 9 (M8): eingeschaltet = gold getönt wie alle Auswahlen, Rand Sand.
  const ctrlBtn = (active, opts = {}) => ({
    padding: '8px 8px', minHeight: '44px', minWidth: '44px',
    background: active ? palette.sand + '30' : 'transparent',
    // Aktiv trägt der Text den Kontrast, die Tönung liegt in Fläche und Rand.
    color: active ? palette.text : palette.mid,
    border: '1px solid ' + (active ? palette.sand : palette.border),
    borderRadius: KNOPF_RADIUS, cursor: 'pointer',
    lineHeight: opts.lineHeight != null ? opts.lineHeight : 0,
    display: 'flex', alignItems: opts.alignItems || 'center', justifyContent: 'center',
    ...(opts.extra || {}),
  });
  // «‹ Übersicht» und «‹ Zurück zu …» führen nur zurück: Link (M2), 44px-Zeile.
  // Fusszeilen-Links: gold und unterstrichen (M2), klein.
  const fussLink = { ...linkStil(palette), fontSize: text.xs, minHeight: '44px', letterSpacing: '0.3px' };
  const zurueckLink = { ...linkStil(palette), padding: '0 0 ' + space.md + 'px 0', fontSize: text.sm, minHeight: '44px', display: 'flex', alignItems: 'center', gap: '8px' };
  const settingsControls = [
    React.createElement(VorlesenToggle, { key: 'voice', palette, t, vorlesen }),
    React.createElement('button', {
      key: 'readable',
      'aria-label': t('common.readable'), 'aria-pressed': readable, title: t('common.readable'),
      onClick: () => setReadable(r => !r),
      style: ctrlBtn(readable, { lineHeight: 1, alignItems: 'baseline', extra: { gap: '1px', fontFamily: "'Atkinson Hyperlegible', sans-serif" } })
    },
      React.createElement('span', { style: { fontSize: '15px', fontWeight: 700 } }, 'A'),
      React.createElement('span', { style: { fontSize: '10px', fontWeight: 700 } }, 'a')
    ),
    (lang === 'de' || lang === 'it' || lang === 'rm') ? (() => {
      const formal = lang === 'it' ? 'Lei' : lang === 'rm' ? 'Vus' : 'Sie';
      const informal = lang === 'it' ? 'Tu' : lang === 'rm' ? 'Ti' : 'Du';
      const tooltip = t('common.anredeTooltip', { formell: formal, informell: informal });
      const current = anrede === 'du' ? informal : formal;
      return React.createElement('button', {
        key: 'anrede',
        'aria-label': t('common.anredeLabel', { form: current }),
        title: tooltip,
        onClick: () => setAnrede(anrede === 'du' ? 'sie' : 'du'),
        style: { padding: '8px 8px', minHeight: '44px', minWidth: '44px', background: 'transparent', color: palette.mid, border: '1px solid ' + palette.border, borderRadius: KNOPF_RADIUS, cursor: 'pointer', fontSize: text.xs, fontWeight: 700, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }
      }, current);
    })() : null,
    React.createElement(LanguageSwitcher, { key: 'lang', palette }),
    React.createElement(ThemeToggle, { key: 'theme', palette, t, isDarkMode, onToggle: () => setIsDarkMode(!isDarkMode) }),
    React.createElement('button', {
      key: 'betraege',
      'aria-label': t('common.betraegeVerbergen'), 'aria-pressed': betraegeAus, title: t('common.betraegeVerbergen'),
      onClick: umschaltenBetraege,
      style: ctrlBtn(betraegeAus)
    },
      zeichen(betraegeAus ? 'augeZu' : 'auge', 17)
    ),
    React.createElement('button', {
      key: 'simpleview',
      'aria-label': t('common.simpleView'), 'aria-pressed': simpleView, title: t('common.simpleView'),
      // Beim Einschalten automatisch Vorlesen aktivieren (Inkrement-1-Entscheid).
      onClick: () => setSimpleView(v => { const next = !v; if (next) vorlesen.enable(); return next; }),
      style: ctrlBtn(simpleView)
    },
      // Icon: 2×2-Kachelraster = „grosse Symbole" (Outline, konsistent mit dem Icon-Set)
      zeichen('raster', 17)
    ),
    React.createElement('button', {
      key: 'grayscale',
      'aria-label': t('common.grayscale'), 'aria-pressed': grayscale, title: t('common.grayscale'),
      onClick: () => setGrayscale(g => !g),
      style: ctrlBtn(grayscale)
    },
      // Icon: halb gefüllter Kreis = Kontrast / Schwarzweiss
      zeichen('kontrast', 16)
    ),
    React.createElement('button', {
      key: 'colorblind',
      'aria-label': t('common.colorBlind'), 'aria-pressed': colorBlind, title: t('common.colorBlind'),
      onClick: () => setColorBlind(c => !c),
      style: ctrlBtn(colorBlind)
    },
      // Icon: ein gefüllter Kreis + ein Umriss-Quadrat = unterscheidbar an Farbe UND Form
      zeichen('farbsicher', 17)
    ),
    React.createElement('button', {
      key: 'reducemotion',
      'aria-label': t('common.reduceMotion'), 'aria-pressed': reduceMotion, title: t('common.reduceMotion'),
      onClick: () => setReduceMotion(m => !m),
      style: ctrlBtn(reduceMotion)
    },
      // Icon: Punkt mit radierenden Bewegungsbögen = „Bewegung" (aktiv = ruhiggestellt)
      zeichen('bewegung', 17)
    ),
    // Linkshänder-Modus — nur am Handy sinnvoll (spiegelt Schubladen + Boden-Anker).
    isMobile && React.createElement('button', {
      key: 'lefthand',
      'aria-label': t('common.leftHand'), 'aria-pressed': leftHand, title: t('common.leftHand'),
      onClick: () => setLeftHand(v => !v),
      style: ctrlBtn(leftHand)
    },
      // Icon: linke Hand (Daumen links) = Einhand-Bedienung links
      zeichen('hand', 17)
    ),
  ].filter(Boolean);

  // Feedback-Mail: Betreff + ein klar abgetrennter Kontext-Block (Version/Ansicht/Sprache),
  // damit sich Meldungen — vor allem Bugs — nachvollziehen lassen. Nichts wird automatisch
  // gesendet: die Person sieht den Entwurf im Mailprogramm und kann den Block löschen
  // (local-first, kein Tracking). Nur diese drei unkritischen Werte, keine Nutzerdaten.
  const feedbackBody = '\n\n\n— — —\n' + t('beta.feedbackContext') + '\n'
    + 'Version: ' + APP_VERSION + '\n'
    + 'Ansicht: ' + view + '\n'
    + 'Sprache: ' + lang;
  const feedbackHref = 'mailto:info@malojaplana.ch?subject='
    + encodeURIComponent('Maloja Plana Beta Feedback')
    + '&body=' + encodeURIComponent(feedbackBody);

  // Die Leistungs-Zeile hat seit 25.09.2026 einen festen Ort: die letzte Zeile JEDER Seite,
  // direkt über der Fusszeile (Entscheid Stebler Studios). Nicht IN der Fusszeile — die
  // steht im Web fest unten, der Satz hätte sie dort dauerhaft auf 130 px aufgebläht.
  // Stand vorher nur auf der leeren Übersicht, oben.
  const leistungEl = React.createElement('p', {
    style: {
      width: '100%', maxWidth: contentMax, margin: space.lg + 'px auto 0',
      boxSizing: 'border-box', color: palette.mid, fontSize: text.xs, lineHeight: leading.relaxed,
    },
  }, React.createElement(React.Suspense, { fallback: t('dashboard.tagline') + ' ' + t('dashboard.taglineBenefit') },
    React.createElement(GlossarText, { t, palette }, t('dashboard.tagline') + ' ' + t('dashboard.taglineBenefit'))));

  // Fusszeile — im Web pinned unten; auf Handy/Tablet als ruhige letzte Zeile im
  // Scroll-Inhalt (kein fixer zweiter Balken über dem Boden-Anker).
  const footerEl = React.createElement('footer', {
    role: 'contentinfo',
    style: {
      // Kein opacity mehr: 0.7 auf `mid` ergab 3.10:1 hell / 3.47:1 dunkel — die
      // Fusszeile trägt «Datenschutz & Rechtliches», den Melde-Weg und die Version
      // und steht auf JEDER Seite. Die Farbtafel ist auf ≥4.5:1 hin gebaut;
      // Deckkraft rechnet das wieder weg, ohne dass die Tafel es sehen kann.
      // Ruhig bleibt die Zeile über Schriftgrösse und Laufweite.
      fontSize: text.xs, color: palette.mid, letterSpacing: '0.3px',
      // Zeilenabstand 0: jeder Link trägt selbst 44 px Höhe (Tippfläche, Messung 23.10.2026).
      display: 'flex', flexWrap: 'wrap', gap: '0 ' + space.sm + 'px', alignItems: 'center',
      padding: '16px 24px', width: '100%', maxWidth: contentMax,
      marginLeft: 'auto', marginRight: 'auto', boxSizing: 'border-box',
    }
  },
    React.createElement('span', { style: { pointerEvents: 'none' } }, t('beta.bannerLabel') + ' · v' + APP_VERSION),
    React.createElement('span', { style: { pointerEvents: 'none' } }, '·'),
    React.createElement('a', {
      href: feedbackHref,
      style: { ...fussLink, display: 'inline-flex', alignItems: 'center' }
    }, t('beta.feedbackMail')),
    React.createElement('span', { style: { pointerEvents: 'none' } }, '·'),
    React.createElement('button', {
      onClick: () => handleNavigate('legal'),
      style: fussLink
    }, t('legal.footerLink')),
    React.createElement('span', { style: { pointerEvents: 'none' } }, '·'),
    React.createElement('button', {
      onClick: () => {
        if (demo) demo.onLeave();
        else if (demoMode) { beispielVerlassen(); setSandboxMode(false); setSandboxData(null); setView('dashboard'); }
        else beispielBetreten();
      },
      style: fussLink
    }, demoMode ? t('demo.leave') : t('demo.footerLink')),
    !demoMode && !sandboxMode && React.createElement(React.Fragment, null,
      React.createElement('span', { style: { pointerEvents: 'none' } }, '·'),
      React.createElement('button', {
        onClick: enterSandbox,
        style: fussLink
      }, t('sandbox.footerLink'))
    ),
    React.createElement('span', { style: { pointerEvents: 'none' } }, '·'),
    React.createElement(ExternerLink, {
      t,
      href: 'https://www.thegreenwebfoundation.org/green-web-check/?domain=malojaplana.ch',
      title: t('greenHostingFooter'),
      style: { color: palette.sageDeep, fontSize: text.xs, fontFamily: 'inherit', letterSpacing: '0.3px', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px', minHeight: '44px' }
    },
      React.createElement(Icon, { name: 'leaf', size: 13 }),
      React.createElement('span', { style: { textDecoration: 'underline', textUnderlineOffset: '2px' } }, t('greenHostingFooter'))
    )
  );

  return React.createElement(VorlesenContext.Provider, { value: vorlesen },
  // Abläufe bekommen keine Modus-Props; der Frist-Knopf liest `vorlaeufig` hier (AblaufSchale).
  React.createElement(VorlaeufigContext.Provider, { value: vorlaeufig },
  // minHeight statt fester height: das Dokument selbst scrollt, nicht ein Kasten
  // darin (siehe Kommentar am <main>). 100dvh statt 100vh, weil 100vh auf iOS die
  // eingeblendete Adressleiste nicht mitrechnet und unten abgeschnitten würde.
  React.createElement('div', { 'aria-label': t('common.appName'), style: { width: '100%', minHeight: '100dvh', background: seitenGrund, transition: 'background-color ' + duration.normal + 'ms ' + ease, color: palette.text, fontFamily: fontFamily, display: 'flex', flexDirection: 'column', boxSizing: 'border-box', ...(isMobile ? { paddingBottom: 'calc(58px + env(safe-area-inset-bottom))' } : {}) } },
    // Erster Auftritt über allem (aria-hidden, Antippen/Taste überspringt).
    auftritt && (auftritt === 'laedt'
      ? React.createElement('div', { 'aria-hidden': 'true', onClick: auftrittEnde, style: { position: 'fixed', inset: 0, zIndex: 1000, background: palette.bg } })
      : React.createElement(auftritt, { palette, onFertig: auftrittEnde })),
    // Skip-to-content link for keyboard users
    React.createElement('a', { href: '#mp-main', className: 'mp-skip-link' }, t('common.skipToContent')),
    // Nur einhängen, wenn offen — sonst lüde das nachgeladene Stück schon beim Start
    // und der Gewinn wäre keiner. `fallback: null` statt Ladeanzeige: die Schublade
    // soll auftauchen, wenn sie da ist, nicht erst ein Warte-Rechteck zeigen.
    // Fehlergrenze je Schublade (30.11.2026): scheitert das Nachladen, steht oben die Zeile
    // «Noch einmal versuchen» statt dass die ganze App in den Fehlerschirm fällt.
    mobileNavOpen && React.createElement(ViewErrorBoundary, { palette, t, key: 'nav' }, React.createElement(React.Suspense, { fallback: null },
    React.createElement(MobileNav, {
      palette, t,
      isOpen: mobileNavOpen,
      onClose: () => setMobileNavOpen(false),
      onNavigate: handleNavigate,
      activeChapter,
      activeView: view,
      chapters,
      completion: calculateCompletion(),
      leftHand,
      isDarkMode,
      // Fassung 5 (23.10.2026): unten im Menü Einfache Ansicht und Problem melden —
      // derselbe Schalter wie in der Kopfzeile, derselbe Mail-Entwurf wie in der Fusszeile.
      simpleView,
      onToggleSimpleView: () => setSimpleView(v => { const next = !v; if (next) vorlesen.enable(); return next; }),
      feedbackHref,
      // Nav-Schublade = reine Navigation; Einstellungen leben in der eigenen Schublade.
      // «Rundgang neu starten» steht seit Fassung 5 nur noch bei den Einstellungen
      // (Einstellungs-Schublade, am Handy und am Computer erreichbar).
      settingsControls: null,
      settingsLabel: t('nav.settings'),
    }))),
    // Einstellungen & Konto — eigene Schublade (oben-rechts-Eingang, entdoppelt das Menü).
    settingsOpen && React.createElement(ViewErrorBoundary, { palette, t, key: 'einstellungen' }, React.createElement(React.Suspense, { fallback: null },
    React.createElement(MobileNav, {
      palette, t,
      mode: 'settings',
      isOpen: settingsOpen,
      onClose: () => setSettingsOpen(false),
      onNavigate: handleNavigate,
      leftHand,
      settingsControls,
      settingsLabel: t('nav.settings'),
      onStartTour: () => { setSettingsOpen(false); setView('dashboard'); setTourOpen(true); },
    }))),
    // Kleine Tour (Overlay) — nur auf dem Dashboard, wo ihre Ziele liegen.
    (tourOpen && view === 'dashboard') && React.createElement(React.Suspense, { fallback: null, key: 'tour' },
      React.createElement(Tour, {
        palette, t, steps: TOUR_STEPS,
        // Letzte Station zeigt «Was ist jetzt dran?»; der Knopf öffnet genau diesen Schritt.
        abschluss: (() => {
          const schritt = naechsterSchritt(chapters, activeData);
          return schritt && {
            label: t('tour.startAction', { name: schritt.label }),
            onClick: () => startTransition(() => { setActiveChapter(schritt.chapterIdx); setView('chapter'); }),
          };
        })(),
        onFinish: () => setTourOpen(false),
        onLater: () => setTourOpen(false),
      })
    ),
    React.createElement('header', { role: 'banner', style: { background: palette.surface, borderBottom: '1px solid ' + palette.border, padding: '16px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: space.sm, flexWrap: 'wrap', position: 'sticky', top: 0, zIndex: 10 } },
      // Das h1 bleibt eine ECHTE Überschrift. Vorher trug es `role="link"` — eine
      // ARIA-Rolle ersetzt die native Semantik, damit hatte die Seite für
      // Screenreader gar kein h1 mehr (WCAG 1.3.1). Das Anklickbare ist jetzt ein
      // <button> IM h1: Überschrift und Bedienelement sind zwei Dinge, nicht eines.
      // `aria-label` bleibt am h1: das Logo ist ein SVG (aria-hidden), der Name steht
      // zusätzlich als versteckter Text darin (MarkenLogo.jsx).
      React.createElement('h1', {
        'aria-label': t('common.appName'),
        style: { fontSize: text.lg, fontWeight: weight.semi, margin: 0, letterSpacing: '0.3px', display: 'flex' }
      },
        React.createElement('button', {
          // handleNavigate, nicht setView: sonst springt die Seite nicht nach oben (gemessen von
          // der Sitzung «Rückkehr, Laden und Hover-Flow»: Übersicht landete bei scrollY 2494).
          onClick: () => handleNavigate('dashboard'),
          'aria-label': t('common.appName'),
          style: {
            font: 'inherit', color: 'inherit', letterSpacing: 'inherit',
            background: 'none', border: 'none', padding: 0, margin: 0,
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '2px',
          }
        },
          // Logo aus EINER Quelle (MarkenLogo.jsx) — Bildmarke + Schriftzug, Name als versteckter Text
          React.createElement(MarkenLogo, { palette, breite: 180 })
        )
      ),
      React.createElement('div', { style: { display: 'flex', gap: space.sm, alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' } },
        // Oben rechts, Handy wie Desktop: Lupe (Suche) und Zahnrad (Einstellungen-Schublade).
        // Die Lupe sitzt seit 23.10.2026 hier statt in der Fusszeile (dort waren sieben Plätze
        // zu viel). Am Desktop ersetzt das Zahnrad die frühere Barrierefreiheits-Figur — sie
        // öffnete dieselbe Schublade; Barrierefreiheit ist dort eine eigene Gruppe, der Tooltip
        // nennt sie. Desktop zusätzlich: Sprache + Erscheinungsbild inline und Hamburger; am
        // Handy liegt die Navigation am Boden-Anker.
        React.createElement('button', {
          key: 'search',
          'aria-label': t('nav.search'),
          // Am Desktop nennt der Hinweis die Taste (Suche per Taste, 10.11.2026); Vorleseprogramme
          // erfahren alle drei über aria-keyshortcuts. Am Handy keine Taste, kein Hinweis.
          title: isMobile ? undefined : t('nav.search') + ' (/)',
          'aria-keyshortcuts': isMobile ? undefined : '/ Control+K Meta+K',
          'aria-current': view === 'search' ? 'page' : undefined,
          onClick: () => handleNavigate('search'),
          style: { padding: '8px 12px', minWidth: '44px', minHeight: '44px', background: 'transparent', color: palette.text, border: '1px solid ' + palette.border, borderRadius: radius.md, cursor: 'pointer', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }
        },
          zeichen('search', 18, 1.5)
        ),
        ...(isMobile ? [] : settingsControls.filter(c => c.key === 'lang' || c.key === 'theme' || c.key === 'betraege')),
        React.createElement('button', {
          key: 'settings',
          'aria-label': t('nav.settings'),
          title: isMobile ? undefined : t('common.settingsTitle') + ' · ' + t('common.settingsAccessibility'),
          'aria-haspopup': 'dialog', 'aria-expanded': settingsOpen,
          onClick: () => setSettingsOpen(true),
          style: { padding: '8px 12px', minWidth: '44px', minHeight: '44px', background: 'transparent', color: palette.text, border: '1px solid ' + palette.border, borderRadius: radius.md, cursor: 'pointer', lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }
        },
          zeichen('settings', 18, 1.5)
        ),
        !isMobile && React.createElement('button', {
          key: 'menu',
          'aria-label': t('nav.menu'),
          onClick: () => setMobileNavOpen(!mobileNavOpen),
          style: { padding: '8px 12px', minWidth: '44px', minHeight: '44px', background: 'transparent', color: palette.text, border: '1px solid ' + palette.border, borderRadius: radius.md, cursor: 'pointer', fontSize: text.body, lineHeight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }
        },
          zeichen('sackmesser', 16, 1.5)
        )
      )
    ),
    !demoMode && React.createElement('div', {
      style: {
        background: palette.sage + '0A',
        borderBottom: '1px solid ' + palette.sage + '15',
        padding: '8px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
      }
    },
      React.createElement(TrustLockIcon, { size: 12, color: palette.sage }),
      React.createElement('span', { style: { fontSize: text.xs, color: palette.sageDeep, letterSpacing: '0.2px' } }, t('trust.localBadge')),
      isOffline && React.createElement('span', {
        role: 'status',
        // Kein opacity: mid@0.8 ergab 3.80:1 hell — und das hier ist eine Statusmeldung.
        style: { fontSize: text.xs, color: palette.mid, marginLeft: space.sm }
      }, '· offline')
    ),
    dbBlocked && React.createElement('div', {
      style: {
        padding: '12px 16px',
        background: palette.rose + '18',
        borderBottom: '1px solid ' + palette.rose,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
        flexWrap: 'wrap',
      }
    },
      React.createElement('div', { role: 'status', style: { flex: 1, minWidth: 0, fontSize: text.xs, color: palette.mid } }, t('trust.dbBlocked')),
      React.createElement('button', {
        onClick: () => setDbBlocked(false),
        style: { ...knopfStil(palette, 'neben'), flexShrink: 0 }
      }, t('common.close'))
    ),
    demoMode && React.createElement('div', {
      style: {
        padding: '12px 16px',
        background: palette.sky + '18',
        borderBottom: '1px solid ' + palette.sky,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
        flexWrap: 'wrap',
      }
    },
      React.createElement('div', { role: 'status', style: { flex: 1, minWidth: 0 } },
        React.createElement('div', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t('demo.bannerTitle')),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } }, t(demo ? 'beta.demoHint' : 'demo.bannerText'))
      ),
      React.createElement('button', {
        // Ohne das Klick-Ereignis weiterreichen (onLeave nimmt Orts-Objekte an, Fix 17.09.2026).
        onClick: demo ? () => demo.onLeave() : () => beispielVerlassen(),
        // a11y-Prüfung 26.10.2026: vorher 31 px — der Baustein hält 44 px, hier sichtbar für tippziele44.
        style: { ...knopfStil(palette, 'neben'), flexShrink: 0, minHeight: '44px' }
      }, t('demo.leave'))
    ),
    sandboxActive && React.createElement('div', {
      style: {
        padding: '12px 16px',
        background: palette.sage + '18',
        borderBottom: '1px solid ' + palette.sage + '30',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
        flexWrap: 'wrap',
      }
    },
      // Basis 240px statt 0: sonst bricht die Zeile auf dem Handy nie um und die
      // Knöpfe quetschen den Text auf ein Wort je Zeile (375 px, Tor-Vorlauf 21.10.).
      React.createElement('div', { style: { flex: '1 1 240px', minWidth: 0 } },
        React.createElement('div', { role: 'status' },
          React.createElement('div', { style: { fontSize: text.sm, fontWeight: weight.semi, color: palette.text } }, t('sandbox.bannerTitle')),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } }, t('sandbox.bannerText'))
        ),
        React.createElement('button', {
          onClick: blankSandbox,
          style: { ...knopfStil(palette, 'neben'), marginTop: '4px' },
        }, t('sandbox.startBlank'))
      ),
      // B5: Rückfrage an Stelle der zwei Knöpfe; der Fokus landet auf «Zurück».
      ersetzenFragen ? React.createElement('div', { role: 'group', 'aria-labelledby': 'probe-ersetzen-frage', style: { flexBasis: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' } },
        React.createElement('div', { id: 'probe-ersetzen-frage', style: { flex: '1 1 240px', fontSize: text.xs, color: palette.text } }, t('sandbox.replaceQuestion')),
        React.createElement('div', { style: { display: 'flex', gap: '8px', flexShrink: 0 } },
          React.createElement('button', {
            type: 'button', autoFocus: true, onClick: rueckfrageZurueck,
            style: knopfStil(palette, 'neben')
          }, t('sandbox.replaceBack')),
          React.createElement('button', {
            type: 'button', onClick: () => applySandbox(true),
            style: knopfStil(palette, 'gefahr')
          }, t('sandbox.replaceConfirm'))
        )
      ) :
      React.createElement('div', { style: { display: 'flex', gap: '8px', flexShrink: 0 } },
        React.createElement('button', {
          onClick: discardSandbox,
          style: knopfStil(palette, 'gefahr')
        }, t('sandbox.discard')),
        React.createElement('button', {
          ref: uebernehmenKnopf, onClick: () => applySandbox(false),
          style: knopfStil(palette)
        }, t('sandbox.apply'))
      )
    ),
    // Kein eigener Scroll-Kasten mehr (vorher `overflowY: 'auto'`). Ein innerer
    // Scroll-Container kostet auf iOS dauerhaft Platz: die Adressleiste blendet sich
    // nur aus, wenn das DOKUMENT scrollt — und der Tipp auf die Statusleiste springt
    // nur im Dokument nach oben. Dazu blieben die Leisten über <main> (Demo-/Sandbox-
    // Hinweis) permanent stehen, statt wegzuscrollen. Jetzt scrollt die Seite; klebend
    // bleibt nur der Kopf (position: sticky), und die Reiter darin hängen sich per
    // --mp-kopf-h darunter.
    // Auf der Übersicht ohne Abstand oben: das Bergpanorama schliesst direkt an die Kopfzeile bzw.
    // den Beispiel-Balken an (Entscheid 25.09.2026).
    React.createElement('main', { id: 'mp-main', role: 'main', tabIndex: -1, style: { flex: 1, padding: (view === 'dashboard' || view === 'chapter' ? '0' : '24px') + ' 20px 32px 20px', outline: 'none', width: '100%', maxWidth: contentMax, marginLeft: 'auto', marginRight: 'auto', boxSizing: 'border-box' } },
      // In den fünf Unter-Ansichten zeichnet die Ansicht selbst die Brotkrume (components/
      // Brotkrume.jsx, Entscheid 25.09.2026); hier steht dann kein zweites «Übersicht».
      // «Übersicht» über handleNavigate — vorher setView: seit das Dokument scrollt (#296)
      // sprang die Seite dabei nicht nach oben, und der Fokus blieb stehen.
      // Kam man von der Übersicht (Seitenrundgang 27.09.2026): history.back() statt
      // handleNavigate — man landet dort, wo man war (z. B. bei «Lebensereignisse»),
      // nicht am Anfang der Seite, und der Verlauf bleibt wie mit der Zurück-Taste.
      // Die Abläufe (Fassung 5 Umzug, seit Entwurf W alle im Register, F7-A1 27.10.2026) und seit dem
      // Muster M5 (25.10.2026) die Kapitel zeichnen ihre Brotkrume im eigenen Kopf (AblaufSchale, ChapterView),
      // seit Fassung G (27.10.2026) auch «Was ansteht». Ebenso ohne «Übersicht»: die Rechner in der Form X
      // (RECHNER_KAPITEL, components/RechnerForm.jsx, F7-A2 27.10.2026).
      view !== 'dashboard' && !PFADE[view] && !RECHNER_KAPITEL[view] && !ablaufBereich(view) && view !== 'chapter' && view !== 'calendar' && React.createElement('button', {
        onClick: () => (herkunft && herkunft.view === 'dashboard' ? window.history.back() : handleNavigate('dashboard')),
        'aria-label': t('nav.backToDashboard'),
        className: 'mp-link',
        style: zurueckLink,
      }, zurueckZeichen(), t('nav.backToDashboard')),
      // «Zurück zu …» — wenn man über einen Querverweis hierher kam (Entscheid 25.09.2026:
      // die Brotkrume zeigt die feste Ordnung, diese Zeile den eigenen Weg). Bis 27.09.2026
      // nur nach einem Kapitel; jetzt nach jeder Ansicht mit Namen (ansichtName), z. B.
      // Finanz-Übersicht → Steuer, Suche → Treffer, Heirat → Kind bekommen.
      // history.back(), nicht handleNavigate: der Verlauf bleibt derselbe wie mit der
      // Zurück-Taste, und man landet an der Stelle, an der man den Querverweis angetippt
      // hat (merkeStelle/onHashChange, nicht der Browser).
      (() => {
        const name = herkunftName(herkunft, view, chapters, t);
        return name && React.createElement('button', {
          type: 'button',
          className: 'mp-link',
          onClick: () => window.history.back(),
          style: zurueckLink,
        }, zurueckZeichen(), t('nav.zurueckZu', { name }));
      })(),
      !demoMode && !sandboxActive && SANDBOX_VIEWS.includes(view) && React.createElement('button', {
        onClick: enterSandbox,
        style: { ...knopfStil(palette, 'neben'), marginBottom: space.md + 'px' },
      }, t('sandbox.footerLink')),
      view === 'dashboard' && React.createElement(React.Fragment, null,
        React.createElement(React.Suspense, { fallback: null },
          React.createElement(StorageWarning, { palette, t })),
        // handleNavigate, nicht setView: nur so springt die Seite nach oben und der Fokus
        // auf <main> — seit das Dokument scrollt (#296), landete man sonst mitten im Kalender.
        React.createElement(React.Suspense, { fallback: null },
          React.createElement(OverdueBanner, { palette, t, onNavigate: handleNavigate })),
        // Eigene Grenze (30.11.2026): ein Fehler auf der Übersicht lässt Kopf, Leiste und Menü stehen.
        React.createElement(Fehlergrenze, { palette, t, key: 'dashboard' }, React.createElement(Dashboard, {
          // Der Weg auf den Startbildschirm: kleine Karte rechts oben im Bergpanorama (seit
          // 25.09.2026, vorher ein Kasten über den Bergen). Eigene, nachgeladene Datei — das
          // Hauptbundle hat kaum Luft. Begründung in InstallHinweis.jsx.
          // Als Funktion: die Landschaft sagt, ob sie im schmalen (Handy-)Ausschnitt steht.
          hatDokumente: (docs || []).length > 0,
          dokumente: docs,
          // Gruppe A D (11.11.2026): erst der Rundgang, dann die Karte — nie beide zugleich auf dem Bild.
          installKarte: !tourOpen && ((klein) => React.createElement(React.Suspense, { fallback: null },
            React.createElement(InstallHinweis, {
              palette, t, onNavigate: handleNavigate, installPrompt, klein,
              onPromptWeg: () => setInstallPrompt(null),
            }))),
          palette, t, chapters, data: activeData,
          onSelectChapter: (idx) => startTransition(() => { setActiveChapter(idx); setView('chapter'); }),
          completion: calculateCompletion(),
          // handleNavigate statt setView: sonst verschluckt der reine State-Setter das
          // zweite Argument (Kapitel-Index) — die Schutzschild-Kachel landete so auf
          // Kapitel 0 statt Versicherungen. handleNavigate ist Obermenge von setView.
          onNavigate: handleNavigate,
          simpleView,
          demoMode,
          onEnterDemo: beispielBetreten,
          onLeaveDemo: beispielVerlassen,
          isTablet,
          isMobile,
          isDarkMode,
        }))
      ),
      // Ladegerüst statt Berg (30.11.2026): der Titel des Kapitels steht schon, darunter Platzhalter.
      // Eigene Fehlergrenze: scheitert das Nachladen, bleiben Kopf und Leiste stehen.
      view === 'chapter' && React.createElement(ViewErrorBoundary, { palette, t, key: 'chapter' }, React.createElement(React.Suspense, { fallback: React.createElement(Ladegeruest, { palette, t, titel: chapters[activeChapter] && chapters[activeChapter].title }) },
        React.createElement(ChapterView, {
          palette, t,
          chapter: chapters[activeChapter],
          data: activeData[chapters[activeChapter].key] || {},
          allData: activeData,
          onUpdate: (field, value) => updateData(chapters[activeChapter].key, field, value),
          onUpdateIn: updateData,
          onAddDocument: handleAddDocument,
          onNavigate: handleNavigate,
          demoMode,
          simpleView,
          nextChapter: chapters[activeChapter + 1] || null,
          onNext: () => handleNavigate('chapter', activeChapter + 1),
          isDarkMode,
          // Lebensbaum im Kapitel Finanzen (Zusammenlegung mit der Finanz-Übersicht, 24.10.2026).
          chapters, lang,
          onSelectChapter: (idx) => startTransition(() => { setActiveChapter(idx); setView('chapter'); }),
          // «Neben dem eigenen Stand rechnen» — stand auf der Finanz-Übersicht (SANDBOX_VIEWS), seit
          // 24.10.2026 bei der Auswertung im Kapitel Finanzen. Gleiche Bedingung wie der Knopf oben.
          onEnterSandbox: !demoMode && !sandboxActive ? enterSandbox : undefined,
        })
      )),
      React.createElement(ViewErrorBoundary, { palette, t, key: view },
      React.createElement(React.Suspense, { fallback: React.createElement(Ladegeruest, { palette, t, titel: ladeTitel(view, t) }) },
        view === 'tresor' && React.createElement(DocumentTresor, {
          palette, t,
          documents: docs,
          chapters: chapters,
          onDownload: handleDownloadDocument,
          onDelete: handleDeleteDocument,
          onUpdateExpiry: docAktionen.ablaufAendern,
          // «Was oft zuerst hineingehört» (Fassung 5): ein Vorschlag öffnet sein Kapitel.
          onOpenChapter: (key) => { const i = chapters.findIndex((c) => c.key === key); if (i >= 0) handleNavigate('chapter', i); },
          initialTab: tresorInitialTab,
          isDarkMode,
          // «Meine Unterlagen» steht seit 24.10.2026 unten in der Ablage (UnterlagenWege).
          onNavigate: handleNavigate,
          // Teilen-Empfang: der Bereich kommt aus der Wahl im Eingang, nicht aus activeChapter.
          onAddShared: handleAddSharedDocument,
        }),
        view === 'kk' && React.createElement(KKScanner, {
          palette, t, data: activeData, vorlaeufig,
          onSave: (kkData) => {
            const franchiseKey = kkData.franchise ? 'f' + kkData.franchise : '';
            writeData(prev => {
              const next = { ...prev };
              next.versicherungen = { ...next.versicherungen,
                kkInsurer: kkData.insurer || next.versicherungen?.kkInsurer || '',
                kkCardNumber: kkData.cardNumber || next.versicherungen?.kkCardNumber || '',
                kkModel: kkData.model || next.versicherungen?.kkModel || '',
              };
              if (franchiseKey) next.versicherungen.franchise = franchiseKey;
              if (kkData.ahv && !next.basis?.ahv) {
                next.basis = { ...next.basis, ahv: kkData.ahv };
              }
              return next;
            });
          }
        }),
        view === 'schulden' && React.createElement(SchuldenManager, {
          key: datenModus,
          palette, t, vorlaeufig,
          data: activeData,
          onNavigate: handleNavigate,
          onSave: (schuldenData) => writeData(prev => nachSchuldenSpeichern(prev, schuldenData))
        }),
        view === 'tax' && React.createElement(TaxCalculator, {
          // key wie bei Schulden: der Rechner übernimmt taxData beim Öffnen und speichert data samt taxData —
          // ohne Neuaufbau nach «Beispiel verlassen» landeten die Beispielwerte im echten Profil (Seitenrundgang
          // 26.10.2026, J).
          key: datenModus,
          palette, t, vorlaeufig,
          data: activeData,
          onImport: (merged) => writeData(prev => ({ ...prev, finanzen: { ...prev.finanzen, ...merged } })),
          onSave: (updatedData) => writeData(prev => ({ ...prev, ...updatedData })),
          onNavigate: handleNavigate,
        }),
        view === 'organ' && React.createElement(OrganDonation, {
          palette, t, vorlaeufig, onNavigate: handleNavigate,
          data: activeData,
          onSave: (organData) => writeData(prev => ({ ...prev, ...organData }))
        }),
        // isDarkMode: das Miet-Barometer im Budget braucht die Frucht-Farbe („du" trägt die
        // Bereichsfarbe) — ohne den Prop läge `bereichFillColor` im Dunkelmodus stumm daneben.
        view === 'sync' && React.createElement(BudgetSync, { palette, t, data: activeData, isDarkMode, onImport: (updated) => writeData(prev => ({ ...prev, finanzen: { ...prev.finanzen, ...updated } })) }),
        view === 'premium' && React.createElement(PremiumSubsidy, { key: datenModus, palette, t, data: activeData, onNavigate: handleNavigate, onUpdateData: updateData, schnellcheckZahlen: ipvUebergabe }),
        view === 'praemien' && React.createElement(PraemienOrientierung, { palette, t, data: activeData, onNavigate: handleNavigate, onUpdateData: updateData }),
        view === 'mietzins' && React.createElement(MietzinsOrientierung, { palette, t, data: activeData, onNavigate: handleNavigate, onUpdateData: updateData, isDarkMode }),
        view === 'stundenlohn' && React.createElement(Stundenlohn, { palette, t, data: activeData, onUpdateData: updateData, onNavigate: handleNavigate }),
        view === 'kvgwechsel' && React.createElement(KVGWechsel, { palette, t, data: activeData, onNavigate: handleNavigate }),
        // Design-Vorschau des Tresor-LockScreens (nur DEV; onUnlock ist ein Stub —
        // Passphrase „test1234" = Erfolg, sonst Fehler). Noch NICHT an secureStore verdrahtet.
        import.meta.env.DEV && view === 'lockpreview' && React.createElement(LockScreen, {
          palette, t,
          onUnlock: async (pp) => { if (pp !== 'test1234') { const e = new Error('wrong'); throw e; } alert('Entsperrt (Stub) — echte Verdrahtung folgt in Phase 2b-UI.'); },
          onLegal: () => handleNavigate('legal'),
        }),
        view === 'umzug' && React.createElement(UmzugAblauf, { key: datenModus, palette, t, data: activeData, chapters, onNavigate: handleNavigate, datenModus }),
        view === 'unfallkrankheit' && React.createElement(UnfallKrankheit, { palette, t, chapters, onNavigate: handleNavigate }),
        view === 'neuerjob' && React.createElement(NeuerJob, { palette, t, chapters, onNavigate: handleNavigate }),
        view === 'stelleverloren' && React.createElement(StelleVerloren, { palette, t, onNavigate: handleNavigate }),
        view === 'kkerst' && React.createElement(KKErstAnmeldung, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'pensionierung' && React.createElement(Pensionierung, { palette, t, data: activeData, onNavigate: handleNavigate }),
        (view === 'mahnung' || view === 'betreibung') && React.createElement(RechnungOffen, { key: view, palette, t, onNavigate: handleNavigate, stufe: view }),
        view === 'selbstmahnen' && React.createElement(SelbstMahnen, { palette, t, onNavigate: handleNavigate }),
        view === 'dienst' && React.createElement(Dienst, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'digitaleordnung' && React.createElement(DigitaleOrdnung, { palette, t, onNavigate: handleNavigate }),
        view === 'volljaehrig' && React.createElement(Volljaehrig, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'lehre' && React.createElement(Lehre, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'betreibungsauszug' && React.createElement(BetreibungsAuszug, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'ausweis' && React.createElement(Ausweis, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'wegzug' && React.createElement(Wegzug, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'adoption' && React.createElement(Adoption, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'zusammenziehen' && React.createElement(Zusammenziehen, { palette, t, data: activeData, chapters, onNavigate: handleNavigate }),
        view === 'ergaenzungsleistungen' && React.createElement(Ergaenzungsleistungen, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'vorsorgeauftrag' && React.createElement(Vorsorgeauftrag, { palette, t, lang, data: activeData, chapters, onNavigate: handleNavigate, onUpdateData: updateData }),
        view === 'patientenverfuegung' && React.createElement(Patientenverfuegung, { palette, t, lang, data: activeData, onUpdateData: updateData, onNavigate: handleNavigate }),
        view === 'bestattung' && React.createElement(Bestattung, { palette, t, lang, data: activeData, onUpdateData: updateData, onNavigate: handleNavigate }),
        view === 'einbuergerung' && React.createElement(Einbuergerung, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'zuzug' && React.createElement(ZuzugAusland, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'quellensteuer' && React.createElement(Quellensteuer, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'wohnunggekuendigt' && React.createElement(WohnungGekuendigt, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'mietesteigt' && React.createElement(MieteSteigt, { palette, t, onNavigate: handleNavigate }),
        view === 'selbstaendigkeit' && React.createElement(Selbstaendigkeit, { palette, t, onNavigate: handleNavigate }),
        view === 'heirat' && React.createElement(Heirat, { palette, t, onNavigate: handleNavigate }),
        view === 'kind' && React.createElement(KindBekommen, { palette, t, onNavigate: handleNavigate, kanton: activeData?.basis?.canton }),
        view === 'trennung' && React.createElement(Trennung, { palette, t, onNavigate: handleNavigate, kanton: activeData?.basis?.canton }),
        view === 'bewilligung' && React.createElement(BewilligungFristen, { palette, t, onNavigate: handleNavigate }),
        view === 'fuehrerausweis' && React.createElement(Fuehrerausweis, { palette, t, onNavigate: handleNavigate }),
        view === 'todesfall' && React.createElement(Todesfall, { palette, t, onNavigate: handleNavigate }),
        view === 'iv' && React.createElement(IvVerfahren, { palette, t, onNavigate: handleNavigate }),
        view === 'pflege' && React.createElement(PflegeAblauf, { palette, t, onNavigate: handleNavigate }),
        view === 'vorsorge' && React.createElement(VorsorgeRechner, { palette, t, data: activeData, onNavigate: handleNavigate, onUpdateData: updateData }),
        view === 'alv' && React.createElement(AlvRechner, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'asyl' && React.createElement(AsylView, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'flyer' && React.createElement(FlyerView, { palette, t, lang }),
        // key: datenModus — wie beim Kalender: nach «Beispiel verlassen» keine Beispiel-Liste über die echte.
        view === 'search' && React.createElement(SearchView, { palette, t, chapters, onNavigate: handleNavigate }),
        view === 'eo' && React.createElement(EOrechner, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'stipendien' && React.createElement(StipendienView, { palette, t, data: activeData, onNavigate: handleNavigate }),
        // Seit 27.09.2026 eine Seite: Leistungs-Kompass und Anspruchs-Landkarte zusammen.
        // Beide alten Adressen bleiben gültig und zeigen dasselbe.
        view === 'anspruchcheck' && React.createElement(AnspruchCheck, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'obstgarten' && React.createElement(Obstgarten, { palette, t, data: activeData, onNavigate: handleNavigate, isDarkMode }),
        view === 'gepaeck' && React.createElement(Gepaeck, { palette, t, data: activeData, onNavigate: handleNavigate, isDarkMode, chapters }),
        view === 'situationen' && React.createElement(Lebenssituationen, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'cv' && React.createElement(CVGenerator, { palette, t, data: activeData, onNavigate: handleNavigate }),
        // chapters/onSelectChapter/isMobile seit 21.09.: der Lebensbaum steht jetzt
        // hier statt auf dem Dashboard und braucht die Kapitel für seine Äste.
        view === 'sozialhilfe' && React.createElement(SozialhilfeView, { palette, t, data: activeData, onNavigate: handleNavigate }),
        view === 'direktlinks' && React.createElement(DirektLinks, { palette, t, data: activeData }),
        // ③ Übernehmen: im Beispiel schreibt nichts (wie updateData), in der Probe nur in den Probe-Stand.
        ['impfausweis', 'karteikarten', 'blister', 'fieber'].includes(view) && React.createElement(NotfallFach, { fach: view, palette, t, lang, data: activeData, onUpdateData: updateData }),
        view === 'kvg' && React.createElement(KVGLeistungen, { palette, t, data: activeData, onUpdateData: updateData, initialTab: kvgInitialTab, onNavigate: handleNavigate, onUebernehmen: demoMode ? undefined : (id) => writeData(prev => uebernehmen(prev, id, inDays(0), Date.now())) }),
        view === 'drucken' && React.createElement(UnterlagenDrucken, { palette, t, data: activeData, chapters, documents: docs, onNavigate: handleNavigate, wahl, onWahl: waehle }),
        view === 'briefe' && React.createElement(BriefGenerator, { palette, t, data: activeData, onNavigate: handleNavigate, initialTemplate: briefInitialTemplate, initialAngaben: briefInitialAngaben }),
        view === 'notfallkarte' && React.createElement(NotfallVorlesekarte, { palette, t, data: activeData, chapters, onNavigate: handleNavigate }),
        view === 'notfallpass' && React.createElement(NotfallpassBlatt, { palette, t, data: activeData, chapters, onNavigate: handleNavigate }),
        view === 'export' && React.createElement(ZipExport, { palette, t, lang, data: activeData, documents: docs, demoMode }),
        // key: datenModus — sonst hielte der Kalender nach «Beispiel verlassen» die Beispiel-Liste
        // und schriebe sie über die echten Erinnerungen (wie der Schuldenmanager, 27.09.2026).
        view === 'calendar' && React.createElement(CalendarReminders, { key: datenModus, palette, t, data: activeData, onNavigate: handleNavigate, beispiel: datenModus === 'beispiel', reiter: wahl, onReiter: waehle }),
        view === 'installApp' && React.createElement(InstallGuide, {
          palette, t, onNavigate: handleNavigate, installPrompt, onPromptWeg: () => setInstallPrompt(null),
        }),
        // Eigene Grenze: die Seite wartet nicht auf ihren Schluss.
        SCHLUSS_ZIELE[view] && React.createElement(React.Suspense, { fallback: null }, React.createElement(SeitenSchluss, { palette, t, view, onNavigate: handleNavigate })),
        view === 'settings' && React.createElement(SettingsView, {
          palette, t, controls: settingsControls,
          onEditBasis: () => startTransition(() => { setActiveChapter(0); setView('chapter'); }),
          onExport: () => startTransition(() => setView('export')),
          demoMode,
        }),
      )),
      view === 'legal' && React.createElement(LegalView, { palette, t, lang, onNavigate: handleNavigate, section: legalSection, data: activeData }),
      leistungEl,
      // Handy/Tablet: Fusszeile als ruhige letzte Zeile im Scroll-Inhalt.
      isMobile && footerEl
    ),
    React.createElement(AutoSaveStatus, { palette, t, lastSave, isSaving, saveError, fremdGeaendert }),
    // Web: Fusszeile pinned unter dem Inhalt.
    !isMobile && footerEl,
    isMobile && React.createElement(BottomAnchor, { palette, t, view, onNavigate: handleNavigate, onMenu: () => setMobileNavOpen(true), menuOffen: mobileNavOpen, leftHand })
  )));
};

// Wrap in I18nProvider + ErrorBoundary + BetaGateTor (→ BetaGate nur ohne Zugang)
const App = () => React.createElement(I18nProvider, null,
  React.createElement(ErrorBoundary, null,
    React.createElement(BetaGateTor, null,
      React.createElement(AppInner)
    )
  )
);

// R4: Löschweg in einem anderen Maloja-Tab (utils/datenLoeschen.js, LOESCH_SIGNAL) —
// hier nichts mehr zurückschreiben, nach dem Löschen neu laden (leerer Stand).
// Kommt «neu» nie an (löschender Tab mitten im Löschen geschlossen), lädt dieser Tab
// nach einer Frist selbst neu — sonst tippte man hier weiter, ohne dass etwas
// gespeichert wird. Die Frist liegt über dem längsten Löschen (4 Datenbanken × 8 s),
// damit ein Neuladen nie alte Angaben liest, während das Löschen noch läuft.
// K66: Schlüssel bewusst als Text — der Import von LOESCH_SIGNAL zöge das ganze
// Löschmodul ins Hauptbundle (+0.57 kB gzip); die Gleichheit prüft k66Aufraeumen.test.js.
const LOESCH_FRIST_MS = 45000;
window.addEventListener('storage', (e) => {
  if (e.key !== 'or5_loeschsignal' || !e.newValue) return;
  try {
    Object.getPrototypeOf(localStorage).setItem = () => {};
    Object.getPrototypeOf(indexedDB).open = () => { throw new Error('Daten gelöscht'); };
  } catch { /* ohne Speicher nichts zu sperren */ }
  if (e.newValue === 'neu') location.reload();
  else setTimeout(() => location.reload(), LOESCH_FRIST_MS);
});

// Prevent duplicate createRoot calls during Vite HMR
const container = document.getElementById('root');
if (!container._reactRoot) {
  container._reactRoot = ReactDOM.createRoot(container);
}
container._reactRoot.render(React.createElement(App));
export default App;
