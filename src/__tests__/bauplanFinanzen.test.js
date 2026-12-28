// Wächter · Bauplan Lebensbereich, Finanzen (Entwurf Stebler Studios 20.11.2026: «Mischung aus S2 und S3 … gerne mal einbauen»).
// Der Monatsring ist die Szene; jedes Ring-Stück trägt das Bild seines Bereichs; Finanzen spricht in Fünflibern; jedes Bild
// einmal. Blatt: _werkbank/FINANZEN-BAUPLAN-2026-11-20.md, Skizze _werkbank/entwuerfe/finanzen-mischung.html.
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import de from '../i18n/de.js';
import { createT } from '../i18n/index.js';
import { LIGHT_PALETTE } from '../config/constants.js';
import { DEMO_DATA } from '../config/demoData.js';
import { FinanzenSzene, lohnMuenzen, steuerFranken, notgroschen, vermoegenMuenzen, VermoegenStapel, SteuerMuenzen, Sparschwein, LOHN_GRENZEN, VERMOEGEN_HOECHST } from '../bereiche/finanzen/finanzen.js';
import { ringDaten } from '../components/Monatsring.jsx';
import { lohnLage } from '../components/LohnEinordnung.jsx';
import { InstrumentePanel } from '../components/InstrumentePanel.jsx';
import FinanzenVerstehen, { FinanzenVergleich, rangLage } from '../bereiche/finanzen/verstehen.jsx';
import { MuenzRang } from '../bereiche/finanzen/bilder.jsx';
import { KARTEN } from '../data/kantonskarten.js';

const t = createT({ de }, 'de', 'sie');
const SRC = path.resolve(__dirname, '..');
const lies = (f) => fs.readFileSync(path.join(SRC, f), 'utf8');
const zaehle = (html, attr, wert) => (html.match(new RegExp(attr + '="' + wert + '"', 'g')) || []).length;
const szene = (d, offenAm = null) => renderToStaticMarkup(React.createElement(FinanzenSzene, {
  palette: LIGHT_PALETTE, t, data: d, isDarkMode: false, onNavigate: () => {}, offenAm,
  einkommen: 6200, verplant: 3965, titel: 'Jeden Monat bleiben', titelJahr: 'Jedes Jahr bleiben', zahl: 2235, kopf: () => null,
}));

describe('Bauplan Finanzen · jedes Bild einmal in der Szene', () => {
  const html = szene(DEMO_DATA);
  it('die Münzleiste ist aus unserer Icon-Münze', () => {
    const lohn = html.slice(html.indexOf('data-bild="muenz-lohn"'), html.indexOf('data-instrument-zahl="lohn"'));
    expect(lohn).toContain('data-muenze="icon"');
    expect(lohn).toContain('5 FR.');
  });
  it('Münz-Lohn, Steuer-Münzen, Sparschwein, Drittel-Haus, Thermometer und Kalenderblatt je genau einmal', () => {
    expect(zaehle(html, 'data-bild', 'muenz-lohn')).toBe(1);
    expect(zaehle(html, 'data-bild', 'steuer-muenzen')).toBe(1);
    expect(zaehle(html, 'data-bild', 'steuerfranken')).toBe(0);
    expect(zaehle(html, 'data-bild', 'sparschwein')).toBe(1);
    expect(zaehle(html, 'data-teil', 'drittel-haus')).toBe(1);
    expect(zaehle(html, 'data-teil', 'kalenderblatt')).toBe(1);
    expect((html.match(/data-franchise="klein"/g) || []).length).toBe(1);
    expect(zaehle(html, 'data-teil', 'monatsring')).toBe(1);
    expect(zaehle(html, 'data-bild', 'vermoegen-stapel')).toBe(1);
    expect(zaehle(html, 'data-teil', 'tuer')).toBe(1);
  });
  // 20.11.2026: «der Steuern-Balken sollte neben dran sein wie das Haus … und das Schild»; die Zeilen darunter klappen auf.
  it('die Bilder hängen neben ihren Ring-Stücken: Haus, Schild und Steuerstapel', () => {
    for (const k of ['wohnen', 'versicherungen', 'steuern']) expect(html).toContain('data-ring-bild="' + k + '"');
    expect(html).not.toContain('data-ring-bild="uebriges"');
    const steuern = html.slice(html.indexOf('data-ring-bild="steuern"'));
    expect(steuern.indexOf('data-bild="steuer-muenzen"')).toBeGreaterThan(-1);
    expect(steuern.indexOf('data-bild="steuer-muenzen"')).toBeLessThan(steuern.indexOf('data-gruppe="steuern"'));
  });
  it('die Zeilen darunter sind zugeklappt und erscheinen erst beim Aufklappen', () => {
    expect(html).not.toContain('data-teil="ring-unter-');
    expect(szene(DEMO_DATA, 'steuern')).toContain('data-teil="ring-unter-steuern"');
    expect(html).toMatch(/data-gruppe="steuern"[^>]*><button[^>]*aria-expanded="false"/);
  });
  it('«Was sich daraus ergibt» fliesst ein: IPV am Versicherungs-Stück, Vermögen am Sparschwein, Gesundheitskosten am Thermometer', () => {
    const offen = szene(DEMO_DATA, 'versicherungen');
    expect(offen.slice(offen.indexOf('data-teil="ring-unter-versicherungen"'))).toContain('Prämienverbilligung');
    const schwein = html.slice(html.indexOf('data-teil="szene-sparschwein"'), html.indexOf('data-teil="szene-rand"'));
    expect(schwein).toContain('Vermögen');
    expect(html.slice(html.indexOf('data-rand="franchise"'))).toContain('Bezahlte Gesundheitskosten');
  });
  it('Steuer-Münzen: eine Münze = 1 % vom Einkommen, der Bund grau zuerst', () => {
    const s = steuerFranken(DEMO_DATA);
    expect(s.anteilEinkommen).toBeGreaterThan(s.bundAnteilEinkommen);
    const m = html.match(/data-bild="steuer-muenzen" data-prozent="(\d+)"/);
    expect(Number(m[1])).toBe(Math.round(s.anteilEinkommen * 100));
  });
  it('unter der Münzleiste: Brutto und der Weg nach Ausbildung & Arbeit (F7-K4-1), dazu die Steuer am Steuerfranken', () => {
    expect(html).toContain('Wo steht Ihr Lohn? ›');
    expect(html).toContain('brutto');
    const offen = szene(DEMO_DATA, 'steuern');
    expect(offen).toContain('data-teil="ring-unter-steuern"');
    expect(offen).toContain('So viel Einkommenssteuer im Jahr, grob geschätzt');
    expect(offen).toContain('Eine Münze = 1\u202f%');
  });
  it('Hauptzahlen stehen unter bzw. neben ihrem Bild (Regel «Zahl»)', () => {
    expect(html.indexOf('data-instrument-zahl="lohn"')).toBeGreaterThan(html.indexOf('data-bild="muenz-lohn"'));
    expect(html.indexOf('data-instrument-zahl="notgroschen"')).toBeGreaterThan(html.indexOf('data-bild="sparschwein"'));
  });
});

// Stebler Studios 20.11.2026 abends (Skizze finanzen-schwein-stapel.html, gewählt P2 · S-a · V3 · «Steuer eigenes Ring-Stück» ·
// «Tür am Mini-Haus»).
describe('Bauplan Finanzen · Stapel, Schwein, Ring-Stück, Tür', () => {
  const html = szene(DEMO_DATA);
  const svgAttr = (markup, bild) => {
    const m = markup.match(new RegExp('<svg width="(\\d+)" height="(\\d+)"[^>]*data-bild="' + bild + '"'));
    return m ? { b: Number(m[1]), h: Number(m[2]) } : null;
  };
  it('Steuer steht als senkrechter Stapel: höher als breit, leere Münzen bis zur nächsten Zehnerstelle', () => {
    const m = svgAttr(html, 'steuer-muenzen');
    expect(m.h).toBeGreaterThan(m.b);
    const einzeln = renderToStaticMarkup(React.createElement(SteuerMuenzen, { palette: LIGHT_PALETTE, anteil: 0.113, bundAnteil: 0.013 }));
    // 11 volle Münzen (1 Bund grau + 10 gold) und 9 leere bis 20
    expect((einzeln.match(/<ellipse/g) || []).length).toBe(11);
    expect((einzeln.match(/fill="none"/g) || []).length).toBe(9);
  });
  it('Vermögen: dieselbe Münze wie die Steuer (1 % vom Jahreseinkommen), je zehn ein Stapel', () => {
    const vm = vermoegenMuenzen(18500, DEMO_DATA);
    expect(vm.muenzen).toBe(Math.round(18500 / (6200 * 12) * 100));
    expect(html).toContain('data-muenzen="' + vm.muenzen + '" data-stapel="' + Math.ceil(vm.muenzen / 10) + '"');
    expect(vermoegenMuenzen(0, DEMO_DATA)).toBeNull();
    const viel = renderToStaticMarkup(React.createElement(VermoegenStapel, { palette: LIGHT_PALETTE, muenzen: 340 }));
    expect(viel).toContain('data-stapel="' + VERMOEGEN_HOECHST + '"');
    const schwein = html.slice(html.indexOf('data-teil="szene-sparschwein"'), html.indexOf('data-teil="szene-rand"'));
    expect(schwein).toContain('data-bild="vermoegen-stapel"');
    expect(schwein).toContain('vom Einkommen im Jahr');
  });
  it('Sparschwein von vorne: runder Körper als Gefäss, Füllung und Marke «empfohlen»', () => {
    const s = renderToStaticMarkup(React.createElement(Sparschwein, { palette: LIGHT_PALETTE, monate: 4.7 }));
    expect(s).toContain('data-teil="sparschwein-fuellung"');
    expect(s).toContain('data-teil="sparschwein-marke"');
    expect(s).toMatch(/<clipPath[^>]*><circle/);
    expect(s).toContain('data-anteil="78"');
  });
  it('die Steuer ist ein eigenes Ring-Stück; Versicherungen & Vorsorge ein Stück mit zwei Farben im Balken', () => {
    expect(html).toContain('data-gruppe="steuern"');
    expect(html).not.toContain('Steuern &amp; Vorsorge');
    expect(html).toContain('Versicherungen &amp; Vorsorge');
    const r = ringDaten({ data: DEMO_DATA, t, palette: LIGHT_PALETTE, einkommen: 6200, verplant: 3965, steuerEigen: true });
    const steuern = r.gruppen.find((g) => g.key === 'steuern');
    expect(steuern.posten.map((p) => p.key)).toEqual(['tax']);
    expect(r.gruppen.some((g) => g.key === 'vorsorge')).toBe(false);
    const vers = r.gruppen.find((g) => g.key === 'versicherungen');
    expect(vers.posten.some((p) => p.key === 'pension3a')).toBe(true);
    expect(vers.teile).toHaveLength(2);
    expect(vers.teile[0].farbe).not.toBe(vers.teile[1].farbe);
    const balken = html.slice(html.indexOf('data-gruppe="versicherungen"'));
    expect(balken.slice(0, balken.indexOf('</button>'))).toContain('data-balken-teil="1"');
    expect(r.gruppen.find((g) => g.key === 'uebriges')?.posten.some((p) => p.key === 'pension3a') ?? false).toBe(false);
    // ohne Schalter bleibt die alte Gruppe (Monatsbudget F8-F1)
    const alt = ringDaten({ data: DEMO_DATA, t, palette: LIGHT_PALETTE, einkommen: 6200, verplant: 3965 });
    expect(alt.gruppen.some((g) => g.key === 'vorsorge')).toBe(false);
  });
  it('die Tür sitzt im Mini-Haus am Wohnen-Stück, nirgends sonst', () => {
    const wohnen = html.slice(html.indexOf('data-ring-bild="wohnen"'));
    expect(wohnen.indexOf('data-teil="tuer"')).toBeGreaterThan(-1);
    expect(wohnen.indexOf('data-teil="tuer"')).toBeLessThan(wohnen.indexOf('data-gruppe="wohnen"'));
  });
});

// Stebler Studios 20.11.2026: «Yes, switch tiles» — die Kacheln zeigen dieselben Bilder wie das Kapitel.
describe('Bauplan Finanzen · Kacheln wie das Kapitel', () => {
  const panel = renderToStaticMarkup(React.createElement(InstrumentePanel, { palette: LIGHT_PALETTE, t, data: DEMO_DATA, onNavigate: () => {}, nur: ['steuer', 'tank'] }));
  it('Steuer-Kachel = Münzstapel mit demselben Prozent wie das Kapitel, Tank-Kachel = Sparschwein', () => {
    expect(zaehle(panel, 'data-bild', 'steuer-muenzen')).toBe(1);
    expect(zaehle(panel, 'data-bild', 'sparschwein')).toBe(1);
    const m = panel.match(/data-bild="steuer-muenzen" data-prozent="(\d+)"/);
    expect(Number(m[1])).toBe(Math.round(steuerFranken(DEMO_DATA).anteilEinkommen * 100));
  });
  it('keine Säule und kein Tank mehr in der Kachel', () => {
    const q = lies('components/InstrumentePanel.jsx');
    expect(q).not.toMatch(/miniSaeule\(|h\(ReserveTank|import \{ ReserveTank/);
  });
});

// Stebler Studios 20.11.2026: «Zum Verstehen» abgebildet (Seitenzeichen-Kacheln). Die Münz-Kachelkarten sind seit 29.11.2026
// durch «Kanton im Vergleich» ersetzt (unten).
describe('Bauplan Finanzen · Verstehen als Bild', () => {
  const kacheln = renderToStaticMarkup(React.createElement(FinanzenVerstehen, { palette: LIGHT_PALETTE, t, isDarkMode: false }));
  it('unten nur die zwei Seitenzeichen-Kacheln, keine Karte', () => {
    expect(kacheln).toContain('href="/sozialhilfe/"');
    expect(kacheln).toContain('href="/steuern/"');
    expect(kacheln).not.toContain('data-kanton=');
  });
  it('nachgeladen: die Atlas-Daten stehen nicht in ErklaerseiteLink und nicht in der Szene', () => {
    expect(lies('components/ErklaerseiteLink.jsx')).toContain("import('../bereiche/finanzen/verstehen.jsx')");
    expect(lies('components/ErklaerseiteLink.jsx')).not.toMatch(/import [^;]*kantonskarten/);
    expect(lies('bereiche/finanzen/zuhause.jsx')).toContain("import('./verstehen.jsx')");
    expect(lies('bereiche/finanzen/zuhause.jsx')).not.toMatch(/import [^;]*kantonskarten/);
  });
});

// Stebler Studios 29.11.2026 (Skizze finanzen-set-bildarten-2.html; BAUPLAN-FINANZEN.md): Steuern im Vergleich als Rangfolge
// aus Münzstapeln. Abends: «nur steuern» — Prämie und Prämienlast gehören zur Gesundheit, darum kein Set mit Kacheln.
describe('Bauplan Finanzen · Steuern im Vergleich', () => {
  const vergleich = (props = {}) => renderToStaticMarkup(React.createElement(FinanzenVergleich, { palette: LIGHT_PALETTE, t, kanton: 'ZH', isDarkMode: false, ...props }));
  const html = vergleich();
  it('nur die Steuern: eine Rangfolge aus Münzstapeln, keine Kacheln, keine Prämie', () => {
    expect(html).toContain('data-bild="muenz-rang"');
    expect(html).not.toContain('data-kachel=');
    expect(html).not.toMatch(/Prämie|data-form="koffer"/);
    expect(lies('bereiche/finanzen/verstehen.jsx')).not.toMatch(/KARTEN\.(praemie|lastNachIpv|sozialhilfe)/);
  });
  it('26 Stapel, Zürich markiert, Rang aus den Atlas-Werten, keine erfundene Linie «Schweiz»', () => {
    expect((html.match(/<g data-kanton="/g) || []).length).toBe(26);
    expect(html).toMatch(/data-kanton="ZH" data-muenzen="\d+" data-ihr="ja"/);
    expect(KARTEN.steuer.ch).toBeNull();
    expect(html).not.toContain('rang-schweiz');
    const zahlen = Object.fromEntries(Object.entries(KARTEN.steuer.werte).map(([k, v]) => [k, Number(v.text.replace(/[ %]/g, '').replace(',', '.'))]));
    const r = rangLage(zahlen, 'ZH');
    expect(html).toContain('Zürich: ' + KARTEN.steuer.werte.ZH.text + '.');
    expect(html).toContain(r.hoeher + ' von 26 Kantonen liegen höher.');
    expect(html).toContain('nicht dieselbe Zahl wie Ihr Stapel');
    expect(html).toContain(KARTEN.steuer.quellen[0].text.slice(0, 30));
  });
  it('höchster Stapel links, die Höhen folgen den Werten', () => {
    const rang = renderToStaticMarkup(React.createElement(MuenzRang, { palette: LIGHT_PALETTE, werte: { A: 10, B: 5, C: 2.5 }, kanton: 'B' }));
    expect(rang.indexOf('data-kanton="A"')).toBeLessThan(rang.indexOf('data-kanton="C"'));
    expect(rang).toContain('data-kanton="A" data-muenzen="16"');
    expect(rang).toContain('data-kanton="B" data-muenzen="8"');
    expect(rang).toContain('data-kanton="C" data-muenzen="4"');
  });
  it('ohne Kanton: kein «Ihr Kanton», trotzdem alle Stapel', () => {
    const ohne = vergleich({ kanton: '' });
    expect(ohne).not.toContain('data-ihr="ja"');
    expect(ohne).not.toContain('data-teil="vergleich-ihr"');
    expect((ohne.match(/<g data-kanton="/g) || []).length).toBe(26);
  });
});

// Stebler Studios 21.11.2026: «schau mal, wie es Wohnen gemacht hat … verschiedene Varianten» → alle vier.
describe('Bauplan Finanzen · Varianten wie Wohnen', () => {
  // 29.11.2026 (1B): kein «Mehr dazu» mehr; der Regler steht offen wie bei Wohnen, der Vergleich lädt nach.
  it('kein «Mehr dazu»: Vergleich, offener Regler «anderer Lohn», dann der Rand — Reihenfolge wie Wohnen', () => {
    const html = szene(DEMO_DATA);
    expect(html).not.toContain('finanzen-mehr');
    expect(html).not.toContain('<details data-teil="finanzen');
    const i = (teil) => html.indexOf(teil);
    expect(i('data-teil="finanzen-vergleich"')).toBeGreaterThan(i('data-bild="sparschwein"'));
    expect(i('id="finanzen-lohn-regler"')).toBeGreaterThan(i('data-teil="finanzen-vergleich"'));
    expect(i('data-teil="szene-rand"')).toBeGreaterThan(i('id="finanzen-lohn-regler"'));
    expect(lies('bereiche/finanzen/zuhause.jsx')).toMatch(/h\(Suspense, \{ fallback: null \}, h\(FinanzenVergleich/);
  });
  it('Ausprobieren: ein anderer Lohn bewegt Münzleiste, Steuerstapel und «bleiben»; nichts wird gespeichert', () => {
    const probe = (lohn) => renderToStaticMarkup(React.createElement(FinanzenSzene, {
      palette: LIGHT_PALETTE, t, data: DEMO_DATA, isDarkMode: false, onNavigate: () => {}, probeAm: lohn,
      einkommen: 6200, verplant: 3965, titel: 'Jeden Monat bleiben', titelJahr: 'Jedes Jahr bleiben', kopf: () => null,
    }));
    const prozent = (html) => Number(html.match(/data-bild="steuer-muenzen" data-prozent="(\d+)"/)[1]);
    const tief = probe(4000), hoch = probe(9000);
    expect(prozent(hoch)).toBeGreaterThan(prozent(tief));
    expect(hoch).toContain('CHF\u00a05’035');
    expect(tief).toContain('CHF\u00a035');
    expect(hoch).toContain('Zurück auf den heutigen Lohn');
    expect(szene(DEMO_DATA)).not.toContain('Zurück auf den heutigen Lohn');
    expect(DEMO_DATA.finanzen.monthlyIncome).toBe('6200');
  });
  it('Bild je Fall: mögliche Quellensteuer → leerer Stapel und der Satz, keine erfundene Höhe', () => {
    const quelle = { ...DEMO_DATA, ausbildung: { ...DEMO_DATA.ausbildung, workPermit: 'b' } };
    expect(steuerFranken(quelle)).toEqual({ quelle: true });
    expect(szene(quelle)).toContain('data-bild="steuer-muenzen" data-prozent="0"');
    expect(szene(quelle, 'steuern')).toContain('data-teil="steuer-quelle"');
  });
  it('Grösse je Ort: derselbe Steuerstapel im Steuerrechner (mittel), in der Kachel (klein) und im Kapitel', () => {
    expect(lies('TaxCalculator.jsx')).toMatch(/React\.createElement\(SteuerMuenzen, \{[^}]*px: 40/);
    expect(lies('components/InstrumentePanel.jsx')).toMatch(/h\(SteuerMuenzen, \{[^}]*px: 24/);
  });
});

describe('Bauplan Finanzen · keine eigene Rechnung, nur die bestehenden', () => {
  it('rechnung.js ruft lohnLage, steuernFuerProfil und reserveTankState', () => {
    const r = lies('bereiche/finanzen/rechnung.js');
    for (const f of ['lohnLage(', 'steuernFuerProfil', 'reserveTankState']) expect(r).toContain(f);
    // Der Lohn hat EINE Rechnung (Kapitel-Matrix S7-PR, 06.12.2026): kein eigener lohnBandState-Aufruf in Finanzen.
    expect(r).not.toMatch(/lohnBandState\(/);
  });
  describe('Lohn: Finanzen und Ausbildung zeigen dieselbe Lage (eine Rechnung)', () => {
    const fall = ({ finanzen = {}, basis = {}, ausbildung = {} }) => ({
      ...DEMO_DATA,
      basis: { ...DEMO_DATA.basis, ...basis },
      finanzen: { ...DEMO_DATA.finanzen, ...finanzen },
      ausbildung: { ...DEMO_DATA.ausbildung, ...ausbildung },
    });
    const gleich = (d) => {
      const l = lohnMuenzen(d);
      const lage = lohnLage(d);
      expect(l.vergleichbar).toBe(lage.vergleichbar);
      expect(l.sperre).toBe(lage.sperre);
      // Gesperrt oder nicht vergleichbar → keine Münze gefüllt (nur die Zahl), wie das Barometer keinen Balken zeigt.
      if (!lage.vergleichbar) expect(l.fuell.every((x) => x === 0)).toBe(true);
      return l;
    };
    it('Demo-Profil: vergleichbar, Münzen gefüllt', () => {
      const l = gleich(DEMO_DATA);
      expect(l.vergleichbar).toBe(true);
    });
    it('Arbeitskanton ≠ Wohnkanton', () => gleich(fall({ finanzen: { workCanton: 'GE' }, basis: { canton: 'VD' } })));
    it('Rentenalter, nicht angestellt: Sperre «keinLohn», keine Münzen', () => {
      const l = gleich(fall({ finanzen: { employmentType: 'retired' }, basis: { dateOfBirth: '1950-01-01' } }));
      expect(l.sperre).toBe('keinLohn');
    });
    it('Netto mit möglicher Quellensteuer (Bewilligung B): Sperre, keine Münzen', () => {
      const l = gleich(fall({ finanzen: { incomeType: 'netto' }, ausbildung: { workPermit: 'B' } }));
      expect(l.sperre).toBe('quellensteuer');
    });
    it('Rentenalter ohne Anstellungsart: Sperre «keinLohn» (Zweig Rentenalter, nicht einkommenIstKeinLohn)', () => {
      const l = gleich(fall({ finanzen: { employmentType: '' }, basis: { dateOfBirth: '1950-01-01' } }));
      expect(l.sperre).toBe('keinLohn');
    });
    // Lernende: BFS LSE 2016, Kap. 11.2 wörtlich (branchenLohn.js:60). Für die LSE 2024 nicht eigens nachgelesen.
    it('Lehre: Sperre «lernend», keine Münzen', () => {
      const l = gleich(fall({ finanzen: { employmentType: 'apprentice' } }));
      expect(l.sperre).toBe('lernend');
    });
  });
  it('Lohn-Münzen: dieselben vier Zonen wie das Lohn-Barometer', () => {
    expect(LOHN_GRENZEN).toHaveLength(5);
    const l = lohnMuenzen(DEMO_DATA);
    expect(l.show).toBe(true);
    expect(l.fuell).toHaveLength(4);
    // gefüllt ist von links nach rechts: keine Zone ist voller als die vor ihr
    for (let i = 1; i < 4; i++) expect(l.fuell[i] <= l.fuell[i - 1] || l.fuell[i - 1] === 1).toBe(true);
  });
  it('Steuerfranken: Bund ist ein Teil der ganzen Steuer', () => {
    const s = steuerFranken(DEMO_DATA);
    expect(s.total).toBeGreaterThan(s.bund);
    expect(s.bundAnteil).toBeGreaterThan(0);
    expect(s.bundAnteil).toBeLessThan(1);
  });
  it('Sparschwein rechnet wie der Tank (Monate, Empfehlung 3, voll 6)', () => {
    const n = notgroschen(DEMO_DATA);
    expect(n.mode).toBe('months');
    expect(n.recommendMonths).toBe(3);
    expect(n.fullMonths).toBe(6);
  });
});

describe('Bauplan Finanzen · nichts doppelt im Kapitel', () => {
  const a = lies('components/FinanzAuswertung.jsx');
  it('kein grosser Tank mehr unter «Was sich daraus ergibt» (das Sparschwein ist der Notgroschen)', () => {
    expect(a).not.toMatch(/React\.createElement\(ReserveTank/);
  });
  it('der Lohn-Kasten zeigt im Kapitel nur noch den Armutsgrenzen-Befund', () => {
    expect(a).toContain("nurArmutsbefund: true");
  });
  it('das Kapitel ruft die Szene, nicht den Ring allein', () => {
    const k = lies('ChapterView.jsx');
    expect(k).toContain("import('./bereiche/finanzen/finanzen.js')");
    expect(k).not.toContain("import('./components/Monatsring.jsx')");
  });
});
