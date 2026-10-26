import React, { useState, useEffect } from 'react';
import { PageTitle } from './components/Heading.jsx';
import { Icon, hinweisZeichen } from './IconSystem.jsx';
import { text, weight, space, radius, leading } from './config/tokens.js';
import { EmptyState } from './components/EmptyState.jsx';
import { useVorlaeufig } from './hooks/vorlaeufigContext.js';
import {
  RAEUME, RHYTHMEN, VORLAGEN, loadHaus, saveHaus, ablaufBauen, dingBauen, ablaufErledigt,
  eintragEntfernen, faelligJeRaum, ablaeufeImRaum, dingeImRaum, merkpunktZuAblauf,
} from './utils/haus.js';
import { aufgabeAnlegen } from './utils/merkliste.js';
import { inDays } from './utils/helpers.js';

// «Mein Zuhause» — die Wohnung Raum für Raum, mit Dingen und Hausabläufen.
// Konzept: docs/design/haus-ablaeufe-automation.md (Phase 1, Stufe 1: nur Vorschläge).
// Im Beispiel und beim Ausprobieren (vorlaeufig) beginnt die Ansicht leer und speichert nie,
// wie die Merkliste; main.jsx hängt sie beim Moduswechsel neu ein (key: datenModus).

export const ZuhauseView = ({ palette, t, onNavigate }) => {
  const vorlaeufig = useVorlaeufig();
  const [items, setItems] = useState(() => (vorlaeufig ? [] : loadHaus()));
  const [raum, setRaum] = useState(null); // null = Raumliste
  const [formular, setFormular] = useState(null); // 'ablauf' | 'ding' | null
  const [titel, setTitel] = useState('');
  const [schritte, setSchritte] = useState('');
  const [rhythmus, setRhythmus] = useState('monatlich');
  const [tag, setTag] = useState(inDays(0));
  const [garantie, setGarantie] = useState('');
  const [fehler, setFehler] = useState(false);
  const [gemerkt, setGemerkt] = useState({}); // id → 'gespeichert' | 'vorlaeufig'

  useEffect(() => {
    if (vorlaeufig) return;
    setFehler(!saveHaus(items));
  }, [items, vorlaeufig]);

  const heute = inDays(0);
  const LOCALE = t('calendar.locale') || 'de-CH';
  const datumKurz = (iso) => {
    const d = new Date(iso + 'T00:00:00');
    return isNaN(d.getTime()) ? iso : d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' });
  };
  const raumName = (r) => t('zuhause.raum.' + r);

  const formularZu = () => { setFormular(null); setTitel(''); setSchritte(''); setGarantie(''); setRhythmus('monatlich'); setTag(inDays(0)); };

  const ablaufHinzu = () => {
    const a = ablaufBauen({ raum, titel, schritte: schritte.split('\n'), rhythmus, naechsterTag: tag }, heute);
    if (!a) return;
    setItems((prev) => [...prev, a]);
    formularZu();
  };
  const dingHinzu = () => {
    const d = dingBauen({ raum, titel, garantieBis: garantie || null });
    if (!d) return;
    setItems((prev) => [...prev, d]);
    formularZu();
  };
  const vorlageUebernehmen = (v) => {
    const a = ablaufBauen({ raum, titel: t('zuhause.vorlage.' + v.key), rhythmus: v.rhythmus }, heute);
    if (a) setItems((prev) => [...prev, a]);
  };
  const erledigt = (id) => setItems((prev) => ablaufErledigt(prev, id, heute));
  const entfernen = (id) => setItems((prev) => eintragEntfernen(prev, id));
  const inWasAnsteht = (a) => {
    const ergebnis = aufgabeAnlegen(merkpunktZuAblauf(a, a.titel + ' · ' + raumName(a.raum)), vorlaeufig);
    if (ergebnis) setGemerkt((g) => ({ ...g, [a.id]: ergebnis }));
    else setFehler(true);
  };

  const s = {
    card: { maxWidth: '680px', background: palette.surface, padding: space.lg + 'px', borderRadius: radius.md + 'px', border: '1px solid ' + palette.border },
    intro: { fontSize: text.sm, color: palette.mid, lineHeight: 1.6, marginBottom: space.lg + 'px', maxWidth: '520px' },
    raster: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: space.sm + 'px' },
    raumKnopf: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '4px', minHeight: '64px', padding: space.md + 'px', background: palette.up, border: '1px solid ' + palette.border, borderRadius: radius.sm + 'px', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left', color: palette.text },
    raumName: { fontSize: text.body, fontWeight: weight.semi, color: palette.text },
    raumZahl: (f) => ({ fontSize: text.xs, color: f ? (palette.sageDeep || palette.text) : palette.mid, fontWeight: f ? weight.semi : weight.normal }),
    zurueck: { display: 'block', background: 'none', border: 'none', padding: '0', minHeight: '44px', cursor: 'pointer', fontFamily: 'inherit', fontSize: text.sm, color: palette.sageDeep || palette.text },
    sectionTitle: { fontSize: text.xs, fontWeight: weight.semi, color: palette.mid, textTransform: 'uppercase', letterSpacing: '0.5px', margin: space.lg + 'px 0 ' + space.sm + 'px' },
    row: { display: 'flex', alignItems: 'flex-start', gap: space.sm + 'px', padding: space.sm + 'px 0', borderBottom: '1px solid ' + palette.border + '66' },
    spalte: { flex: 1, minWidth: 0 },
    titel: { display: 'block', fontSize: text.sm, color: palette.text, lineHeight: 1.4, fontWeight: weight.semi },
    unter: (betont) => ({ display: 'block', fontSize: text.xs, color: betont ? (palette.sageDeep || palette.text) : palette.mid, marginTop: '2px', lineHeight: leading.normal }),
    schritte: { margin: '4px 0 0', paddingLeft: '18px', fontSize: text.xs, color: palette.text, lineHeight: leading.normal },
    knopfZeile: { display: 'flex', flexWrap: 'wrap', gap: space.sm + 'px', marginTop: space.xs + 'px' },
    knopf: { background: 'none', border: '1px solid ' + palette.border, borderRadius: radius.sm + 'px', padding: '4px 10px', minHeight: '36px', fontSize: text.xs, color: palette.text, cursor: 'pointer', fontFamily: 'inherit' },
    knopfHaupt: { background: palette.sageBtn, color: '#fff', border: 'none', borderRadius: radius.sm + 'px', padding: space.sm + 'px ' + space.lg + 'px', minHeight: '40px', fontSize: text.sm, fontWeight: weight.semi, cursor: 'pointer', fontFamily: 'inherit' },
    del: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, minWidth: '44px', minHeight: '44px', background: 'none', border: 'none', color: palette.mid, cursor: 'pointer', padding: '4px' },
    feld: { width: '100%', boxSizing: 'border-box', padding: space.sm + 'px ' + space.md + 'px', fontSize: text.body, border: '1px solid ' + palette.border, borderRadius: radius.sm + 'px', background: palette.up, color: palette.text, fontFamily: 'inherit' },
    label: { display: 'block', fontSize: text.xs, color: palette.mid, margin: space.sm + 'px 0 4px' },
    formular: { padding: space.md + 'px', background: palette.up, border: '1px solid ' + palette.border, borderRadius: radius.sm + 'px', marginTop: space.sm + 'px' },
    hinweis: { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal, margin: '0 0 ' + space.sm + 'px' },
    meldung: { marginTop: space.md + 'px', padding: space.sm + 'px ' + space.md + 'px', background: palette.up, border: '1px solid ' + palette.border, borderRadius: radius.sm + 'px', fontSize: text.sm, color: palette.text },
  };

  const fehlerMeldung = React.createElement('div', { role: 'status', 'aria-live': 'polite' },
    fehler && React.createElement('div', { style: s.meldung }, hinweisZeichen(), t('zuhause.speicherFehler'))
  );

  // ── Raumliste ──
  if (!raum) {
    const faellig = faelligJeRaum(items, heute);
    return React.createElement('div', { style: s.card },
      React.createElement(PageTitle, { palette, icon: React.createElement(Icon, { name: 'home', size: 22 }), style: { marginBottom: space.md + 'px' } }, t('zuhause.title')),
      React.createElement('p', { style: s.intro }, t('zuhause.intro')),
      React.createElement('div', { style: s.raster },
        RAEUME.map((r) => {
          const n = faellig[r] || 0;
          const anzahl = items.filter((i) => i.raum === r).length;
          return React.createElement('button', { key: r, type: 'button', style: s.raumKnopf, onClick: () => setRaum(r) },
            React.createElement('span', { style: s.raumName }, raumName(r)),
            React.createElement('span', { style: s.raumZahl(n > 0) },
              n > 0 ? t('zuhause.faellig', { n: String(n) }) : (anzahl ? t('zuhause.nichtsFaellig') : t('zuhause.leer')))
          );
        })
      ),
      fehlerMeldung
    );
  }

  // ── Ein Raum ──
  const ablaeufe = ablaeufeImRaum(items, raum);
  const dinge = dingeImRaum(items, raum);
  const vorhandeneTitel = new Set(ablaeufe.map((a) => a.titel));
  const vorlagen = (VORLAGEN[raum] || []).filter((v) => !vorhandeneTitel.has(t('zuhause.vorlage.' + v.key)));

  const ablaufZeile = (a) => {
    const einmaligFertig = a.rhythmus === 'einmalig' && !a.naechsterTag;
    let stand;
    if (einmaligFertig) stand = t('zuhause.erledigtAm', { datum: datumKurz(a.erledigtAm) });
    else if (a.naechsterTag < heute) stand = t('zuhause.faelligSeit', { datum: datumKurz(a.naechsterTag) });
    else if (a.naechsterTag === heute) stand = t('zuhause.faelligHeute');
    else stand = t('zuhause.naechsterAm', { datum: datumKurz(a.naechsterTag) });
    const faellig = !einmaligFertig && a.naechsterTag <= heute;
    const merk = gemerkt[a.id];
    return React.createElement('div', { key: a.id, style: s.row },
      React.createElement('div', { style: s.spalte },
        React.createElement('span', { style: s.titel }, a.titel),
        React.createElement('span', { style: s.unter(faellig) }, (a.rhythmus !== 'einmalig' ? t('zuhause.rhythmus.' + a.rhythmus) + ' · ' : '') + stand),
        a.schritte && a.schritte.length > 0 && React.createElement('ol', { style: s.schritte }, a.schritte.map((x, n) => React.createElement('li', { key: n }, x))),
        !einmaligFertig && React.createElement('div', { style: s.knopfZeile },
          React.createElement('button', { type: 'button', style: s.knopf, onClick: () => erledigt(a.id) }, t('zuhause.erledigt')),
          merk
            ? React.createElement('span', { style: s.unter(true) }, merk === 'vorlaeufig' ? t('common.savedTemporary') : t('zuhause.inWasAnstehtOk'))
            : React.createElement('button', { type: 'button', style: s.knopf, onClick: () => inWasAnsteht(a) }, t('zuhause.inWasAnsteht'))
        )
      ),
      React.createElement('button', { type: 'button', style: s.del, 'aria-label': t('common.delete') + ': ' + a.titel, onClick: () => entfernen(a.id) }, React.createElement(Icon, { name: 'kreuz', size: 16 }))
    );
  };

  const dingZeile = (d) => {
    let garantieText = null;
    if (d.garantieBis) garantieText = d.garantieBis < heute ? t('zuhause.garantieAbgelaufen', { datum: datumKurz(d.garantieBis) }) : t('zuhause.garantieBisDatum', { datum: datumKurz(d.garantieBis) });
    return React.createElement('div', { key: d.id, style: s.row },
      React.createElement('div', { style: s.spalte },
        React.createElement('span', { style: s.titel }, d.titel),
        garantieText && React.createElement('span', { style: s.unter(false) }, garantieText),
        onNavigate && React.createElement('div', { style: s.knopfZeile },
          React.createElement('button', { type: 'button', style: s.knopf, onClick: () => onNavigate('tresor', undefined, 'wohnen') }, t('zuhause.belegAblegen'))
        )
      ),
      React.createElement('button', { type: 'button', style: s.del, 'aria-label': t('common.delete') + ': ' + d.titel, onClick: () => entfernen(d.id) }, React.createElement(Icon, { name: 'kreuz', size: 16 }))
    );
  };

  const formularAblauf = React.createElement('div', { style: s.formular },
    React.createElement('label', { style: s.label, htmlFor: 'zh-titel' }, t('zuhause.ablaufTitel')),
    React.createElement('input', { id: 'zh-titel', style: s.feld, type: 'text', value: titel, onChange: (e) => setTitel(e.target.value) }),
    React.createElement('label', { style: s.label, htmlFor: 'zh-schritte' }, t('zuhause.schritteLabel')),
    React.createElement('textarea', { id: 'zh-schritte', style: { ...s.feld, minHeight: '72px' }, value: schritte, onChange: (e) => setSchritte(e.target.value) }),
    React.createElement('label', { style: s.label, htmlFor: 'zh-rhythmus' }, t('zuhause.rhythmusLabel')),
    React.createElement('select', { id: 'zh-rhythmus', style: s.feld, value: rhythmus, onChange: (e) => setRhythmus(e.target.value) },
      RHYTHMEN.map((r) => React.createElement('option', { key: r, value: r }, t('zuhause.rhythmus.' + r)))
    ),
    React.createElement('label', { style: s.label, htmlFor: 'zh-tag' }, t('zuhause.ersterTag')),
    React.createElement('input', { id: 'zh-tag', style: s.feld, type: 'date', value: tag, onChange: (e) => { const v = e.target.value; if (v && Number(v.slice(0, 4)) >= 1900) setTag(v); } }),
    React.createElement('div', { style: { ...s.knopfZeile, marginTop: space.md + 'px' } },
      React.createElement('button', { type: 'button', style: s.knopfHaupt, onClick: ablaufHinzu, disabled: !titel.trim() }, t('zuhause.hinzufuegen')),
      React.createElement('button', { type: 'button', style: s.knopf, onClick: formularZu }, t('zuhause.abbrechen'))
    )
  );

  const formularDing = React.createElement('div', { style: s.formular },
    React.createElement('label', { style: s.label, htmlFor: 'zh-ding' }, t('zuhause.dingTitel')),
    React.createElement('input', { id: 'zh-ding', style: s.feld, type: 'text', value: titel, onChange: (e) => setTitel(e.target.value) }),
    React.createElement('label', { style: s.label, htmlFor: 'zh-garantie' }, t('zuhause.garantieBis')),
    React.createElement('input', { id: 'zh-garantie', style: s.feld, type: 'date', value: garantie, onChange: (e) => setGarantie(e.target.value) }),
    React.createElement('div', { style: { ...s.knopfZeile, marginTop: space.md + 'px' } },
      React.createElement('button', { type: 'button', style: s.knopfHaupt, onClick: dingHinzu, disabled: !titel.trim() }, t('zuhause.hinzufuegen')),
      React.createElement('button', { type: 'button', style: s.knopf, onClick: formularZu }, t('zuhause.abbrechen'))
    )
  );

  return React.createElement('div', { style: s.card },
    React.createElement('button', { type: 'button', style: s.zurueck, onClick: () => { setRaum(null); formularZu(); } }, '‹ ' + t('zuhause.alleRaeume')),
    React.createElement(PageTitle, { palette, icon: React.createElement(Icon, { name: 'home', size: 22 }), style: { marginBottom: space.sm + 'px' } }, raumName(raum)),

    React.createElement('div', { style: s.sectionTitle }, t('zuhause.ablaeufeTitel')),
    ablaeufe.length === 0 && formular !== 'ablauf' && React.createElement(EmptyState, {
      palette,
      icon: React.createElement(Icon, { name: 'check', size: 26, color: palette.mid }),
      title: t('zuhause.leerAblaeufeTitel'),
      description: t('zuhause.leerAblaeufe'),
    }),
    ablaeufe.map(ablaufZeile),
    formular === 'ablauf'
      ? formularAblauf
      : React.createElement('div', { style: s.knopfZeile }, React.createElement('button', { type: 'button', style: s.knopf, onClick: () => { formularZu(); setFormular('ablauf'); } }, '+ ' + t('zuhause.neuerAblauf'))),

    vorlagen.length > 0 && React.createElement('div', null,
      React.createElement('div', { style: s.sectionTitle }, t('zuhause.vorlagenTitel')),
      React.createElement('p', { style: s.hinweis }, t('zuhause.vorlagenHinweis')),
      vorlagen.map((v) => React.createElement('div', { key: v.key, style: s.row },
        React.createElement('div', { style: s.spalte },
          React.createElement('span', { style: s.titel }, t('zuhause.vorlage.' + v.key)),
          React.createElement('span', { style: s.unter(false) }, t('zuhause.rhythmus.' + v.rhythmus))
        ),
        React.createElement('button', { type: 'button', style: s.knopf, onClick: () => vorlageUebernehmen(v) }, t('zuhause.uebernehmen'))
      ))
    ),

    React.createElement('div', { style: s.sectionTitle }, t('zuhause.dingeTitel')),
    dinge.length === 0 && formular !== 'ding' && React.createElement('p', { style: s.hinweis }, t('zuhause.leerDinge')),
    dinge.map(dingZeile),
    formular === 'ding'
      ? formularDing
      : React.createElement('div', { style: s.knopfZeile }, React.createElement('button', { type: 'button', style: s.knopf, onClick: () => { formularZu(); setFormular('ding'); } }, '+ ' + t('zuhause.neuesDing'))),

    fehlerMeldung
  );
};

export default ZuhauseView;
