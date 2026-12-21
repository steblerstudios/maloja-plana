// Kapitel 6 · Behörden & Rechtliches (Befund docs/design/kapitel-6-behoerden.html, Entscheid Stebler Studios
// 10.11.2026 «Ja, alles bauen»). Jeder Test pinnt die Sache, die jemanden falsch handeln liess.
import { describe, it, expect, beforeEach } from 'vitest';
import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';
import { LIGHT_PALETTE, getChapters } from '../config/constants.js';
import { DEMO_DATA } from '../config/demoData.js';
import { Wegzug } from '../Wegzug.jsx';
import { Fuehrerausweis } from '../Fuehrerausweis.jsx';
import { AsylView } from '../AsylView.jsx';
import { ChapterViewComplete } from '../ChapterView.jsx';
import { BehoerdenZuhause as BehoerdenInstrument } from '../bereiche/behoerden/behoerden.js';
import { erledigtesSteuerjahr } from '../utils/behoerdenGaenge.js';
import { freiwilligeAhv } from '../data/freiwilligeAhv.js';

beforeEach(() => { globalThis.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} }; });
const t = createT({ de }, 'de', 'sie');
const SPRACHEN = { de, fr, it: it_, en, rm };
const nurText = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ');
const render = (C, props = {}) => renderToStaticMarkup(React.createElement(C, { palette: LIGHT_PALETTE, t, onNavigate: () => {}, ...props }));

// Holt aus einer Ablauf-Seite die Props der Frist-Karte mit dieser id — die Hooks der Seite laufen dabei
// in einer echten (Server-)Darstellung, die Karte selbst wird nicht gezeichnet.
const fristKarte = (Seite, id) => {
  let baum = null;
  const Fang = () => { baum = Seite({ palette: LIGHT_PALETTE, t, onNavigate: () => {} }); return null; };
  renderToStaticMarkup(React.createElement(Fang));
  const suche = (k) => {
    if (!k || typeof k !== 'object') return null;
    if (Array.isArray(k)) { for (const x of k) { const r = suche(x); if (r) return r; } return null; }
    if (k.props && k.props.id === id && typeof k.props.frist === 'function') return k.props;
    return suche(k.props && k.props.children);
  };
  return suche(baum);
};

describe('L1 · Wegzug mit Ausländerausweis', () => {
  const h = render(Wegzug);
  const text = nurText(h);
  it('nennt die Frist des Bundes, das Erlöschen und die C-Aufrechterhaltung vorher', () => {
    expect(text).toContain('spätestens 14 Tage vor der Ausreise ab (VZAE Art. 15)');
    expect(text).toContain('Mit der Abmeldung erlischt Ihre Bewilligung');
    expect(text).toContain('das Gesuch muss vor Ablauf von sechs Monaten beim Migrationsamt sein (VZAE Art. 79 Abs. 2)');
  });
  it('sagt nicht mehr, der Kanton regle die Frist für alle', () => {
    expect(text).not.toContain('das Bundesrecht verpflichtet die Kantone nur');
    expect(text).toContain('Mit Schweizer Pass legt der Kanton Frist und Unterlagen fest');
  });
  it('fragt das Wegzugsdatum einmal, schon im ersten Schritt — die AHV-Frist nutzt dasselbe Datum', () => {
    expect((h.match(/type="date"/g) || []).length).toBe(2); // Wegzug + Kapitalauszahlung
    expect(h).toContain('id="wegzug-datum"');
    expect(h).not.toContain('id="wegzug-frist"');
    const ahvSchritt = h.indexOf('Mit dem Wohnsitz (und ohne Erwerb');
    expect(ahvSchritt).toBeGreaterThan(-1);
    expect(h.indexOf('id="wegzug-datum"')).toBeLessThan(ahvSchritt);
  });
  // Verhalten statt Schreibweise (a11y-Reste 16.11.2026): die Frist-Funktion der Karte selbst rechnen lassen.
  it('rechnet die Abmeldefrist 14 Tage vor dem Wegzug', () => {
    const karte = fristKarte(Wegzug, 'wegzug-datum');
    expect(karte.frist('2026-07-31')).toBe('2026-07-17');
    expect(karte.frist('2027-01-10')).toBe('2026-12-27');
  });
});

describe('L5 · Rückforderung der Quellensteuer nur mit Doppelbesteuerungsabkommen', () => {
  it('steht im Text und vor der Frist', () => {
    expect(t('wegzug.step4Steuer')).toContain('Sie dort im Sinne dieses Abkommens ansässig sind (QStV Art. 19 Abs. 2 Bst. b)');
    expect(t('wegzug.fristRueckHinweis', { date: '1.1.2030' })).toMatch(/^Nur mit Doppelbesteuerungsabkommen:/);
  });
});

describe('A1 · Mindestbeitrag freiwillige AHV aus der Jahrestabelle', () => {
  // Vortor 12.11.2026: 870/888 war nur der AHV-Anteil. Der Mindestbeitrag der freiwilligen Versicherung ist AHV + IV
  // (AHVG Art. 2 Abs. 4/5, IVG Art. 3 Abs. 1bis; Beträge aus V vom 28.8.2024 Art. 2 Abs. 2 und Art. 6, ab 2027
  // V vom 2.10.2026 Art. 2 Abs. 2 und Art. 6; Merkblatt 10.02: «zwischen 1 010 Franken und …», Stand 2025).
  it('2026: AHV 870 + IV 140 = 1 010 Fr.; 2027: AHV 888 + IV 142 = 1 030 Fr.', () => {
    const a = freiwilligeAhv(2026), b = freiwilligeAhv('2027-01-01');
    expect([a.mindestbeitragAhv, a.mindestbeitragIv, a.mindestbeitrag]).toEqual([870, 140, 1010]);
    expect([b.mindestbeitragAhv, b.mindestbeitragIv, b.mindestbeitrag]).toEqual([888, 142, 1030]);
  });
  it('der Text nennt AHV und IV, nicht nur die AHV', () => {
    for (const [l, d] of Object.entries(SPRACHEN)) {
      for (const ph of ['{min}', '{ahv}', '{iv}']) expect(d.wegzug.step3Text, l).toContain(ph);
    }
  });
  it('kein fester Betrag mehr im Text, in keiner Sprache', () => {
    for (const [l, d] of Object.entries(SPRACHEN)) {
      expect(d.wegzug.step3Text, l).toContain('{min}');
      expect(d.wegzug.step3Text, l).not.toContain('870');
    }
  });
});

describe('L2 · Asyl: die Rechtsvertretung kann das Mandat beenden', () => {
  it('Beschwerde nennt AsylG Art. 102h und den sofortigen Weg zur Beratungsstelle', () => {
    const text = nurText(render(AsylView, { data: { basis: { canton: 'ZH' } } }));
    expect(text).toContain('kann sie das Mandat beenden (AsylG Art. 102h)');
    expect(text).toContain('die Frist läuft weiter');
    expect(text).not.toContain('Ihre Rechtsvertretung unterstützt Sie.');
  });
});

describe('L9 · F-Flüchtlinge reisen mit dem Reiseausweis für Flüchtlinge', () => {
  it('die F-Zeile trennt Flüchtlinge und ausländische Personen, kein «Pass beim SEM hinterlegt» für alle', () => {
    const f = t('asyl.alltag.f.reisen');
    expect(f).toContain('Reiseausweis für Flüchtlinge (AIG Art. 59)');
    expect(f).not.toContain('Ihr Pass wird beim SEM hinterlegt');
  });
});

describe('L3 · Pass und Identitätskarte nach der Fassung vom 1.11.2026', () => {
  it('Fingerabdrücke auch bei der Identitätskarte mit Chip; Notpass statt provisorischer Pass', () => {
    expect(t('ausweis.step3Text')).toContain('Identitätskarte mit Chip werden zwei Fingerabdrücke erfasst');
    expect(t('ausweis.step3Text')).not.toContain('werden heute keine erfasst');
    for (const k of ['ausweis.step4Text', 'ausweis.step4Dringend']) expect(t(k)).not.toMatch(/provisorische[nr]? Pass/);
    expect(t('ausweis.step4Dringend')).toContain('Notpass');
    expect(t('ausweis.step2Text')).toContain('Identitätskarte ohne Chip nehmen je nach Kanton');
  });
});

describe('L4 · Einsprache Wehrpflichtersatz: 30 Kalendertage', () => {
  it('kein Satz mehr, der nach Arbeitstagen klingt oder Puffer verspricht', () => {
    const s = t('dienst.ersatzHinweis', { date: '1.1.2030' });
    expect(s).toContain('30 Kalendertage; Wochenenden und Feiertage zählen mit');
    expect(s).not.toContain('früher ist nie falsch');
  });
});

describe('L6–L8 · EU/EFTA, Einbürgerungsjahre, Fahren ohne gültigen Ausweis', () => {
  it('L6: EU/EFTA bis drei Monate Meldung; L höchstens zwei Jahre', () => {
    expect(t('zuzug.step1Text')).toContain('Mit EU/EFTA-Pass genügt für eine Stelle bis drei Monate eine Meldung');
    expect(t('bewilligung.step3Text')).toContain('Eine L lässt sich höchstens bis zwei Jahre verlängern (AIG Art. 32)');
  });
  it('L7: Jahre mit L, N oder S zählen nicht', () => {
    expect(t('einbuergerung.step1Text')).toContain('Jahre mit L, N oder S gar nicht (BüG Art. 33)');
  });
  it('L8: nach der Probezeit ohne Kurs und nach zwölf Monaten Wohnsitz nicht mehr fahren', () => {
    expect(t('fuehrerausweis.step4Text')).toContain('ist Fahren nicht mehr erlaubt');
    // Inhalt statt Wortlaut: nach zwölf Monaten Wohnsitz nur noch mit Schweizer Ausweis (VZV Art. 42).
    expect(t('zuzug.step4Text')).toMatch(/zwölf Monaten[^.]*nur noch mit einem schweizerischen (Führer)?[aA]usweis/);
    expect(t('zuzug.step4Text')).toContain('VZV Art. 42');
  });
});

describe('A2 · Kontrolluntersuchung ab 75 rechnet ab der letzten Untersuchung', () => {
  it('Datumsfeld statt 730 Tage ab dem Klick', () => {
    const h = render(Fuehrerausweis);
    expect(h).toContain('id="fuehrerausweis-kontrolle"');
    const quelle = fs.readFileSync(path.resolve(__dirname, '../Fuehrerausweis.jsx'), 'utf8');
    expect(quelle).not.toContain('inDays(730)');
    expect(quelle).toMatch(/frist: \(d\) => plusMonate\(d, 24\)/);
    // Blocker aus der Rechtsprüfung: der 75. Geburtstag ist kein Startpunkt für «zwei Jahre später».
    expect(t('fuehrerausweis.kontrolleLabel')).not.toContain('75');
    expect(t('fuehrerausweis.step3Text')).toContain('kurz nach dem 75. Geburtstag');
  });
});

describe('Kapitelseite', () => {
  const chapters = getChapters(t);
  const kapitel = (basis = DEMO_DATA.basis) => renderToStaticMarkup(React.createElement(ChapterViewComplete, {
    palette: LIGHT_PALETTE, t, chapter: chapters.find((c) => c.key === 'behoerden'), data: DEMO_DATA.behoerden,
    allData: { ...DEMO_DATA, basis }, onUpdate: () => {}, onUpdateIn: () => {}, onNavigate: () => {},
  }));
  it('A: die Abläufe des Kapitels stehen unter «Passend», mit Schweizer Pass ohne Bewilligung und Einbürgerung', () => {
    const swiss = nurText(kapitel({ ...DEMO_DATA.basis, nationality: 'swiss' }));
    for (const k of ['nav.ausweis', 'nav.fuehrerausweis', 'nav.wegzug']) expect(swiss).toContain(t(k));
    expect(swiss).not.toContain(t('nav.bewilligung'));
    const andere = nurText(kapitel({ ...DEMO_DATA.basis, nationality: 'de' }));
    for (const k of ['nav.bewilligung', 'nav.einbuergerung', 'nav.zuzug', 'nav.asyl']) expect(andere).toContain(t(k));
  });
  it('A: Dienst nur in den Jahren der Dienst- und Ersatzpflicht', () => {
    const jahr = new Date().getFullYear();
    expect(nurText(kapitel({ ...DEMO_DATA.basis, dateOfBirth: (jahr - 20) + '-05-01' }))).toContain(t('nav.dienst'));
    expect(nurText(kapitel({ ...DEMO_DATA.basis, dateOfBirth: (jahr - 50) + '-05-01' }))).not.toContain(t('nav.dienst'));
  });
  // Seit der zweiten Runde Behörden (23.11.2026) ohne eigene Überschriften wie Wohnen: Kopf, Szene, Gang-Karte, Rand.
  it('B: Kopf, Szene, Gang-Karte und Rand, keine Überschriften unter der Kapitelüberschrift', () => {
    const h = renderToStaticMarkup(React.createElement(BehoerdenInstrument, { palette: LIGHT_PALETTE, t, behoerden: DEMO_DATA.behoerden, onNavigate: () => {}, onToggle: () => {} }));
    expect(h).not.toMatch(/<h[34]/);
    // Seit 28.11.2026 zeigt die Karte unter dem Haus anfangs die Steuerfrist; der Rahmen der Karte heisst weiter «behoerdengaenge».
    for (const teil of ['behoerden-kopf', 'behoerden-strasse', 'behoerdengaenge', 'behoerden-rand']) expect(h, teil).toContain('data-teil="' + teil + '"');
  });
  it('C: kein Intro mehr, das «Ansprechpersonen» verspricht', () => {
    expect(nurText(kapitel())).not.toContain('Ansprechpersonen');
    for (const [l, d] of Object.entries(SPRACHEN)) expect(d.chapters.behoerden.intro, l).toBeUndefined();
  });
  it('K: Steuerjahr bei verlängerter Frist im laufenden Jahr', () => {
    const heute = new Date(2026, 10, 10);
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2026-11-30', pendingTaxReturns: '0' }, heute)).toBe(2025);
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2027-03-31', pendingTaxReturns: '0' }, heute)).toBe(2025);
    expect(erledigtesSteuerjahr({ taxFilingDeadline: '2026-03-31', pendingTaxReturns: '0' }, heute)).toBe(2025);
  });
});

describe('S5 · kein «ruhiger Überblick» in den neun Einleitungen', () => {
  const NS = ['bewilligung', 'fuehrerausweis', 'asyl', 'zuzug', 'einbuergerung', 'wegzug', 'ausweis', 'betreibungsAuszug', 'dienst'];
  it.each(Object.keys(SPRACHEN))('%s', (l) => {
    for (const ns of NS) {
      const v = SPRACHEN[l][ns].intro;
      const s = typeof v === 'string' ? v : v.sie + ' ' + v.du;
      expect(s, ns).not.toMatch(/ruhig|calme|sereine|tranquillité|tranquill|\bcalm\b/i);
    }
  });
});
