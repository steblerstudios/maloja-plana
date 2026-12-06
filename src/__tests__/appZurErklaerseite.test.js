import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ErklaerseiteLink, ERKLAERSEITE, KANTONSKARTE, KANTONSSEITE_IPV, ZUM_VERSTEHEN, ZumVerstehen, MEHR_DAZU, MehrDazu } from '../components/ErklaerseiteLink.jsx';
import { createT } from '../i18n/index.js';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';
import { LIGHT_PALETTE } from '../config/constants.js';

// Verbesserungen D1 (docs/entscheide/verbesserungen-2026-11.md, 06.11.2026): seit E1 führte die Erklärseite ins
// Werkzeug, aber kein Werkzeug zurück zur eigenen Erklärseite. Jetzt tragen die vier Werkzeuge mit einer
// Erklärseite einen ruhigen Link dorthin. Ziel ist die deutsche Fassung, wie im Beta-Tor: fr/it/en/rm sind
// noch nicht gegengelesen; der Linktext sagt das in den anderen Sprachen.
const quelle = (datei) => fs.readFileSync(path.resolve(__dirname, '..', datei), 'utf8');
const t = createT({ de }, 'de', 'sie');

describe('Werkzeuge verlinken ihre Erklärseite', () => {
  it('sieben Werkzeuge, je eine Erklärseite, die es gibt', () => {
    expect(ERKLAERSEITE).toEqual({ sozialhilfe: '/sozialhilfe/', tax: '/steuern/', premium: '/praemienverbilligung/', praemien: '/krankenkasse/', ergaenzungsleistungen: '/ergaenzungsleistungen/', alv: '/arbeitslosigkeit/', pensionierung: '/ahv-pensionierung/' });
    for (const pfad of Object.values(ERKLAERSEITE)) {
      expect(fs.existsSync(path.resolve(process.cwd(), 'public', pfad.slice(1), 'index.html')), pfad).toBe(true);
    }
  });

  it.each([['SozialhilfeView.jsx', 'sozialhilfe'], ['TaxCalculator.jsx', 'tax'], ['PremiumSubsidy.jsx', 'premium'], ['PraemienOrientierung.jsx', 'praemien'], ['Ergaenzungsleistungen.jsx', 'ergaenzungsleistungen'], ['AlvRechner.jsx', 'alv'], ['Pensionierung.jsx', 'pensionierung']])(
    '%s zeigt den Link', (datei, view) => {
      // Prämienverbilligung gibt seit 29.11.2026 zusätzlich den Kanton mit (Kantonswege), darum ohne schliessende Klammer.
      expect(quelle(datei)).toContain(`ErklaerseiteLink, { palette, t, view: '${view}'`);
    });

  // Kantonswege (29.11.2026): Die App kennt den Kanton und führt im Werkzeug Prämienverbilligung direkt zur Kantonsseite.
  describe('Prämienverbilligung: Link zur eigenen Kantonsseite', () => {
    const ordner = path.resolve(process.cwd(), 'scripts', 'seiten', 'ipv-kantone');
    const slugAusTexten = (k) => (fs.readFileSync(path.join(ordner, `${k}.mjs`), 'utf8').match(/slug: '([a-z-]+)'/) || [])[1];

    it('jedes Kürzel hat dieselbe Adresse wie der Generator, und die Seite ist gebaut', () => {
      const kantone = fs.readdirSync(ordner).filter((f) => /^[A-Z]{2}\.mjs$/.test(f)).map((f) => f.slice(0, 2)).sort();
      expect(Object.keys(KANTONSSEITE_IPV).sort()).toEqual(kantone);
      for (const [k, slug] of Object.entries(KANTONSSEITE_IPV)) {
        expect(slug, k).toBe(slugAusTexten(k));
        expect(fs.existsSync(path.resolve(process.cwd(), 'public', 'praemienverbilligung', slug, 'index.html')), slug).toBe(true);
      }
    });

    it('mit Kanton: zuerst die Kantonsseite, dann die Hauptseite und die Karte', () => {
      const html = renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view: 'premium', kanton: 'TG', kantonName: 'Thurgau' }));
      expect(html).toContain('href="/praemienverbilligung/thurgau/"');
      expect(html).toContain(t('erklaerseite.kantonsseite', { kanton: 'Thurgau' }));
      expect(html.indexOf('/praemienverbilligung/thurgau/')).toBeLessThan(html.indexOf('href="/praemienverbilligung/"'));
      expect(html).toContain('href="/kantonsatlas/#karte-lastnachipv"');
    });

    it('ohne Kanton, mit unbekanntem Kanton oder in einem anderen Werkzeug: keine Kantonszeile', () => {
      const ohne = renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view: 'premium', kanton: '', kantonName: '' }));
      const fremd = renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view: 'premium', kanton: 'XX', kantonName: 'Atlantis' }));
      const steuer = renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view: 'tax', kanton: 'TG', kantonName: 'Thurgau' }));
      for (const html of [ohne, fremd, steuer]) expect(html).not.toMatch(/\/praemienverbilligung\/[a-z-]+\//);
      expect(ohne).toContain('href="/praemienverbilligung/"');
    });

    it('das Werkzeug gibt Kanton und Namen mit', () => {
      expect(quelle('PremiumSubsidy.jsx')).toContain("view: 'premium', kanton: canton, kantonName: kantonName(canton) }");
    });

    it('der Text steht in allen fünf Sprachen, mit Platzhalter; ausser Deutsch sagt er, dass die Seite deutsch ist', () => {
      const texte = [de, fr, it_, en, rm].map((l) => l.erklaerseite.kantonsseite);
      for (const x of texte) expect(x).toContain('{kanton}');
      expect(texte[1]).toMatch(/allemand/);
      expect(texte[2]).toMatch(/tedesco/);
      expect(texte[3]).toMatch(/German/);
      expect(texte[4]).toMatch(/tudestg/);
    });
  });

  it('öffnet in einem neuen Tab und kündigt das an, auf die deutsche Seite', () => {
    const html = renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view: 'tax' }));
    expect(html).toContain('href="/steuern/"');
    expect(html).toContain('hrefLang="de"');
    expect(html).toContain('target="_blank"');
    expect(html).toContain(t('a11y.neuerTab'));
    expect(html).toContain(t('erklaerseite.link'));
  });

  it('ohne Erklärseite: nichts', () => {
    expect(renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view: 'kvg' }))).toBe('');
  });

  // Ergänzung A (Wege durch Maloja, 07.11.2026): aus sieben Werkzeugen zur passenden Karte im Kantonsatlas.
  describe('Werkzeuge verlinken ihre Karte im Kantonsatlas', () => {
    const atlas = fs.readFileSync(path.resolve(process.cwd(), 'public', 'kantonsatlas', 'index.html'), 'utf8');
    const WERKZEUGE = [['PraemienOrientierung.jsx', 'praemien'], ['PremiumSubsidy.jsx', 'premium'], ['TaxCalculator.jsx', 'tax'],
      ['MietzinsOrientierung.jsx', 'mietzins'], ['AlvRechner.jsx', 'alv'], ['SozialhilfeView.jsx', 'sozialhilfe'], ['Ergaenzungsleistungen.jsx', 'ergaenzungsleistungen'],
      ['Stundenlohn.jsx', 'stundenlohn']]; // Stundenlohn seit 14.11.2026

    it('acht Werkzeuge, jedes Ziel ist eine Karte, die auf der Seite steht', () => {
      expect(Object.keys(KANTONSKARTE).sort()).toEqual(WERKZEUGE.map(([, v]) => v).sort());
      for (const ziel of Object.values(KANTONSKARTE)) {
        expect(ziel, ziel).toMatch(/^\/kantonsatlas\/#karte-[a-z]+$/);
        expect(atlas, ziel).toMatch(new RegExp(`<figure class="abb atlas" id="${ziel.split('#')[1]}"[^>]*>`));
      }
    });

    it.each(WERKZEUGE)('%s zeigt den Link zur Karte', (datei, view) => {
      expect(quelle(datei)).toContain(`ErklaerseiteLink, { palette, t, view: '${view}'`);
      const html = renderToStaticMarkup(React.createElement(ErklaerseiteLink, { palette: LIGHT_PALETTE, t, view }));
      expect(html).toContain(`href="${KANTONSKARTE[view]}"`);
      expect(html).toContain(t('erklaerseite.karte'));
    });

    it('der Kartentext steht in allen fünf Sprachen; ausser Deutsch sagt er, dass die Seite deutsch ist', () => {
      const texte = [de, fr, it_, en, rm].map((l) => l.erklaerseite.karte);
      expect(texte.every((x) => typeof x === 'string' && x.length > 5)).toBe(true);
      expect(texte[1]).toMatch(/allemand/);
      expect(texte[2]).toMatch(/tedesco/);
      expect(texte[3]).toMatch(/German/);
      expect(texte[4]).toMatch(/tudestg/);
    });
  });

  // Ergänzung B (07.11.2026): Sozialhilfe und Steuern führten als einzige Erklärseiten nicht zu den Kantonsseiten.
  it.each(['sozialhilfe', 'steuern', 'was-steht-mir-zu', 'praemienverbilligung'])('Erklärseite /%s/ führt zu beiden Kantonsseiten', (pfad) => {
    const html = fs.readFileSync(path.resolve(process.cwd(), 'public', pfad, 'index.html'), 'utf8');
    expect(html).toContain('href="/kantone-im-vergleich/"');
    expect(html).toContain('href="/kantonsatlas/"');
  });

  // Kantonswege (29.11.2026): Kantonsatlas und die 26 Kantonsseiten Prämienverbilligung führen zueinander.
  describe('Kantonsatlas und Kantonsseiten verlinken sich gegenseitig', () => {
    const lies = (...teile) => fs.readFileSync(path.resolve(process.cwd(), 'public', ...teile, 'index.html'), 'utf8');
    const atlas = lies('kantonsatlas');
    const slugs = Object.values(KANTONSSEITE_IPV);

    it('der Atlas führt zu jeder Kantonsseite, unter der Karte zur Prämienlast', () => {
      for (const slug of slugs) expect(atlas, slug).toContain(`href="/praemienverbilligung/${slug}/"`);
      expect(atlas.indexOf('id="kantonsseiten"')).toBeGreaterThan(atlas.indexOf('id="karte-lastnachipv"'));
    });

    it('die Liste trägt dieselben Brillen wie die Karte und klappt bei den anderen weg', () => {
      const karte = (atlas.match(/<figure class="abb atlas" id="karte-lastnachipv" data-brillen="([^"]+)"/) || [])[1];
      const block = (atlas.match(/<div class="kantonsseiten" data-brillen="([^"]+)"/) || [])[1];
      expect(karte).toBeTruthy();
      expect(block).toBe(karte);
      for (const id of ['person', 'firma', 'kanton', 'stiftung']) expect(atlas).toContain(`body:has(#fuer-${id}:target) .kantonsseiten:not([data-brillen~="${id}"]){ display:none }`);
    });

    it('jede Kantonsseite führt zur Karte im Atlas, und die Karte steht dort', () => {
      expect(atlas).toMatch(/<figure class="abb atlas" id="karte-lastnachipv"/);
      for (const slug of slugs) expect(lies('praemienverbilligung', slug), slug).toContain('href="/kantonsatlas/#karte-lastnachipv"');
    });
  });

  // C-A (07.11.2026): «Zum Verstehen» und «Auf der Karte» am Ende der Kapitelseiten, nach dem Organigramm.
  describe('Kapitelseiten: Zum Verstehen und Auf der Karte', () => {
    const atlas = fs.readFileSync(path.resolve(process.cwd(), 'public', 'kantonsatlas', 'index.html'), 'utf8');
    const kopf = (anker) => (atlas.match(new RegExp(`<figure class="abb atlas" id="${anker}"[^>]*>[\\s\\S]*?<p class="abb-kopf"[^>]*><span>[^<]*</span><span>([^<]*)</span>`)) || [])[1];

    it('fünf Kapitel, Behörden und Gesundheit ohne Zeile', () => {
      expect(Object.keys(ZUM_VERSTEHEN).sort()).toEqual(['ausbildung', 'basis', 'finanzen', 'versicherungen', 'wohnen']);
      for (const k of ['behoerden', 'notfall']) expect(renderToStaticMarkup(React.createElement(ZumVerstehen, { palette: LIGHT_PALETTE, t, kapitel: k }))).toBe('');
    });

    it('jede Erklärseite existiert, jede Karte steht auf der Seite und trägt dort denselben Namen', () => {
      const alle = Object.values(ZUM_VERSTEHEN);
      for (const [href] of alle.flatMap((z) => z.seiten)) expect(fs.existsSync(path.resolve(process.cwd(), 'public', href.slice(1), 'index.html')), href).toBe(true);
      const karten = alle.flatMap((z) => z.karten);
      // Wohnen seit 20.11.2026 ohne Atlas-Links: Miete und Leerwohnungen stehen als Bilder im Kapitel (Dreier-Set).
      expect(karten.length).toBe(8);
      for (const [href, name] of karten) expect(kopf(href.split('#')[1]), href).toBe(name);
    });

    it('die Kapitelseite zeigt den Baustein unter «Passend»', () => {
      const cv = quelle('ChapterView.jsx');
      expect(cv).toContain("React.createElement(ZumVerstehen, { palette, t: tr, kapitel: chapter.key })");
      expect(cv.indexOf('React.createElement(ZumVerstehen')).toBeGreaterThan(cv.indexOf('    renderPassend(),'));
    });

    it('Versicherungen: vier Erklärseiten und drei Karten, mit Überschriften', () => {
      const html = renderToStaticMarkup(React.createElement(ZumVerstehen, { palette: LIGHT_PALETTE, t, kapitel: 'versicherungen' }));
      expect(html).toContain(t('erklaerseite.zumVerstehen'));
      expect(html).toContain(t('erklaerseite.aufDerKarte'));
      expect((html.match(/<a /g) || []).length).toBe(7);
      expect(html).toContain('href="/ahv-pensionierung/"');
      expect(html).toContain('href="/krankenkasse/"');
      expect(html).toContain('href="/ergaenzungsleistungen/"');
      expect(html).toContain('href="/kantonsatlas/#karte-el"');
    });

    // Seit 20.11.2026 zeigt das Kapitel Wohnen Miete und Leerwohnungen selbst (Dreier-Set): keine Zeile, keine leere Sektion.
    it('Wohnen: keine Links mehr, und keine leere Sektion', () => {
      const html = renderToStaticMarkup(React.createElement(ZumVerstehen, { palette: LIGHT_PALETTE, t, kapitel: 'wohnen' }));
      expect(html).toBe('');
    });
  });

  // D-A (07.11.2026): «Mehr dazu: <Seite>» am passenden Schritt.
  describe('Abläufe: Mehr dazu', () => {
    it.each([['Einbuergerung.jsx', 'politsystem'], ['ZuzugAusland.jsx', 'politsystem'], ['UmzugAblauf.jsx', 'kantone']])('%s → %s', (datei, seite) => {
      expect(quelle(datei)).toContain(`MehrDazu, { `);
      expect(quelle(datei)).toContain(`seite: '${seite}'`);
      const html = renderToStaticMarkup(React.createElement(MehrDazu, { palette: LIGHT_PALETTE, t, seite }));
      expect(html).toContain(`href="${MEHR_DAZU[seite][0]}"`);
      expect(html).toContain(MEHR_DAZU[seite][1]);
      expect(html).toContain(t('erklaerseite.mehrDazu'));
      expect(fs.existsSync(path.resolve(process.cwd(), 'public', MEHR_DAZU[seite][0].slice(1), 'index.html'))).toBe(true);
    });

    it('Umzug: nur beim Wechsel in einen anderen Kanton', () => {
      expect(quelle('UmzugAblauf.jsx')).toContain("umzugType === 'extra' && React.createElement(MehrDazu");
    });

    it('die drei Überschriften stehen in allen fünf Sprachen', () => {
      for (const l of [de, fr, it_, en, rm]) for (const k of ['zumVerstehen', 'aufDerKarte', 'mehrDazu']) expect(typeof l.erklaerseite[k], k).toBe('string');
    });
  });

  it('der Linktext steht in allen fünf Sprachen; ausser Deutsch sagt er, dass die Seite deutsch ist', () => {
    const texte = [de, fr, it_, en, rm].map((l) => l.erklaerseite.link);
    expect(texte.every((x) => typeof x === 'string' && x.length > 5)).toBe(true);
    expect(texte[1]).toMatch(/allemand/);
    expect(texte[2]).toMatch(/tedesco/);
    expect(texte[3]).toMatch(/German/);
    expect(texte[4]).toMatch(/tudestg/);
  });
});
