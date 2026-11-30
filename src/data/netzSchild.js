import { schildState, bvgAktiv, zahl } from './schutzschild.js';
import { hausratPflicht } from './hausratPflicht.js';
import { istAngestellt } from '../utils/anstellung.js';

// Netz-Schild (Fassung 7, F7-K3-6, Entscheid Stebler Studios 27.10.2026): EIN Bild statt Spinnennetz und zwei
// Schutzschilden. Ein Schild aus Teilen, das sich je Teil von der Mitte nach aussen füllt.
// Konzept: _werkbank/versicherung-schild-2026-10-27/ (Prototyp).
//
// Umbau am selben Tag (Stebler Studios: «Vorsorge mit drei Säulen, Unfall mit Zusatz und neuem Feld, Haushalt mit Haftpflicht
// und Hausrat, Hausrat-Pflicht je Kanton mit Prüf-Vermerk»). Jedes Teil besteht aus Versicherungen; es füllt sich nach
// der ZAHL der erfüllten, die für die Person gelten — die Stufen bauen rechtlich nicht aufeinander auf (eine 3a geht
// auch ohne Pensionskasse, Fachprüfung 27.10.2026):
//   Krankenkasse  KVG (Pflicht) · Zusatz (freiwillig, kkZusatz)
//   Unfall        UVG (Pflicht für Angestellte) · Zusatz (freiwillig, uvgZusatz) — nur für Angestellte, sonst deckt
//                 die Krankenkasse Unfälle (KVG Art. 1a Abs. 2 lit. b); kein Teil, keine falsche Lücke
//   Vorsorge      AHV (Pflicht, AHVG Art. 1a, 3) · Pensionskasse (wo Pflicht oder erfasst) · Säule 3a (freiwillig,
//                 nur mit Erwerbseinkommen, BVV 3 Art. 7) — Reihenfolge BV Art. 111–113
//   Haushalt      Privathaftpflicht · Hausrat (Pflicht je Kanton, siehe hausratPflicht.js mit verify)
//   Leben         Lebensversicherung (freiwillig), oben in der Mitte
// Welche Pflicht wann gilt, entscheidet weiter schildState (Eintrittsschwelle, Mindestalter, Referenzalter …).
//
// Rechts-Prüfung 01.11.2026 (Entscheid Stebler Studios): Das Schild zeigt, was EINGETRAGEN ist, nicht, was gedeckt ist.
// Darum zählt nur Pflicht als Lücke: Freiwilliges ohne Eintrag bleibt neutral (`zaehlt`), und die AHV ist es nie — wer
// hier wohnt oder arbeitet, ist versichert (AHVG Art. 1a), offen ist höchstens der Beitrag. Ein blosses Guthaben ist
// keine Pensionskasse (Freizügigkeit deckt Invalidität und Tod nicht, siehe absicherungRisiko.js).

const REIHE = ['haushalt', 'vorsorge', 'leben', 'kk', 'uvg'];
export const SCHILD_KERN = 0.34;

const has = (x) => x != null && String(x).trim() !== '';
const ERWERB = ['employed', 'apprentice', 'selfEmployed', 'freelance'];

// Füllung 0..1: ohne Erfülltes ein kleiner Kern, sonst anteilig bis ganz.
export const fuellung = (teil) => teil.erreicht === 0 ? SCHILD_KERN : SCHILD_KERN + (1 - SCHILD_KERN) * (teil.erreicht / teil.n);

export function netzSchildTeile(v = {}, opts = {}) {
  const st = schildState(v, opts);
  const pflichtItem = (key) => st.pflicht.items.find((p) => p.key === key);
  const art = opts.finanzen?.employmentType;
  const erwerb = ERWERB.includes(art) || opts.employed === true;
  const bvg = pflichtItem('bvg');
  const bvgKasse = bvgAktiv(v);
  const bvgErfasst = bvgKasse || zahl(v.bvgBalance) > 0;
  const hausrat = hausratPflicht(opts.kanton);

  const roh = {
    kk: [
      { key: 'kvg', art: 'pflicht', ok: has(v.kkInsurer) },
      { key: 'kkZusatz', art: 'freiwillig', ok: has(v.kkZusatz) },
    ],
    uvg: pflichtItem('uvg') ? [
      { key: 'uvg', art: 'pflicht', ok: pflichtItem('uvg').covered },
      { key: 'uvgZusatz', art: 'freiwillig', ok: v.uvgZusatz === 'yes' },
    ] : [],
    vorsorge: [
      // AHV: wer erwerbstätig ist, zahlt über Lohn bzw. Ausgleichskasse; im Ruhestand keine Lücke.
      // `abgeleitet`: kein Beitrag erfasst, der Stand folgt aus dem Erwerbsstatus — die Zeile sagt «laut Angaben», nicht «eingetragen».
      { key: 'ahv', art: 'pflicht', ok: erwerb || art === 'retired' || zahl(v.ahvContribution) > 0, abgeleitet: !(zahl(v.ahvContribution) > 0), luecke: false },
      (bvg || bvgErfasst) && { key: 'bvg', art: bvg ? 'pflicht' : 'freiwillig', ok: bvgKasse },
      (erwerb || zahl(opts.finanzen?.pension3a) > 0) && { key: 'saeule3a', art: 'freiwillig', ok: zahl(opts.finanzen?.pension3a) > 0 },
    ].filter(Boolean),
    haushalt: [
      { key: 'haftpflicht', art: 'haftpflicht', ok: v.liabilityInsurance === 'yes' },
      { key: 'hausrat', art: hausrat === 'pflicht' ? 'kantonPflicht' : 'jeNachKanton', ok: v.householdInsurance === 'yes' },
    ],
    leben: [{ key: 'leben', art: 'freiwillig', ok: v.lifeInsurance === 'yes' }],
  };

  const teile = REIHE
    .filter((key) => roh[key].length)
    .map((key) => {
      const teile = roh[key].map((x) => ({ ...x, betrag: betraegeFuer(x.key, v, opts.finanzen || {}) }));
      const erreicht = teile.filter((x) => x.ok).length;
      const zaehlt = (x) => x.ok || (x.luecke !== false && (x.art === 'pflicht' || x.art === 'kantonPflicht'));
      return { key, versicherungen: teile, n: teile.filter(zaehlt).length, erreicht };
    });
  return {
    teile,
    offen: teile.filter((t) => t.n > 0 && t.erreicht === 0).map((t) => t.key),
    teilweise: teile.filter((t) => t.erreicht > 0 && t.erreicht < t.n).map((t) => t.key),
    st,
  };
}

// Beträge je Versicherung (Stebler Studios 27.10.2026: «überall die Zahlen, was es kostet monatlich, jährlich und wie viel schon
// drin ist»). Nur aus erfassten Feldern, nie geschätzt; dieselben Felder und Umrechnungen wie die eine Monatsrechnung
// (utils/monatsrechnung.js: Jahresprämien ÷ 12). mt/jahr = Kosten, guthaben = was angespart ist, summe = Deckung,
// lohn = wird über den Lohn abgezogen, arbeitgeber = läuft über den Arbeitgeber (beides ohne eigenen Betrag).
export function betraegeFuer(key, v = {}, finanzen = {}) {
  // «Über den Lohn» stimmt nur für Angestellte mit netto erfasstem Lohn (Regel aus VersicherungenInstrument,
  // Fachprüfung 25.10.2026): bei brutto steckt der Beitrag noch im Betrag, Selbständige zahlen selbst.
  const lohnAbzug = istAngestellt(finanzen) && finanzen.incomeType === 'netto' ? { lohn: true } : {};
  const monat = (x) => { const m = zahl(x); return m > 0 ? { mt: m, jahr: Math.round(m * 12 * 100) / 100 } : {}; };
  const jahr = (x) => { const j = zahl(x); return j > 0 ? { mt: Math.round((j / 12) * 100) / 100, jahr: j } : {}; };
  const mehr = (o, k, x) => (zahl(x) > 0 ? { ...o, [k]: zahl(x) } : o);
  switch (key) {
    case 'kvg': return monat(v.kkPremium);
    case 'kkZusatz': return has(v.kkZusatz) ? { ...monat(v.kkZusatzPremium), name: String(v.kkZusatz).trim() } : {};
    case 'uvgZusatz': return ['no', 'unknown'].includes(v.uvgZusatz) ? {} : jahr(v.uvgZusatzPremium);
    case 'leben': return v.lifeInsurance === 'no' ? {} : jahr(v.lifeInsurancePremium);
    // Nicht «Lohnabzug»: die Berufsunfall-Prämie trägt der Arbeitgeber (UVG Art. 91), nur die Nichtberufsunfall-Prämie
    // kann vom Lohn abgehen. Ein Betrag ist nicht erfasst.
    case 'uvg': return v.uvg === 'employer' ? { arbeitgeber: true } : {};
    // «In der Regel»: Lernende bis 17, Löhne unter dem Rentner-Freibetrag u. Ä. kennt diese Rechnung nicht (Fachprüfung 01.11.2026).
    case 'ahv': return { ...jahr(v.ahvContribution), ...(lohnAbzug.lohn ? { lohnRegel: true } : {}) };
    case 'bvg': return mehr({ ...monat(v.bvgContribution), ...(zahl(v.bvgContribution) > 0 ? lohnAbzug : {}) }, 'guthaben', v.bvgBalance);
    case 'saeule3a': return mehr(jahr(finanzen.pension3a), 'guthaben', finanzen.pension3aBalance);
    case 'haftpflicht': return mehr(v.liabilityInsurance === 'no' ? {} : jahr(v.liabilityPremium), 'summe', v.liabilityAmount);
    case 'hausrat': return v.householdInsurance === 'no' ? {} : jahr(v.householdInsuranceAmount);
    default: return {};
  }
}

// Mittelwinkel (Grad, 0 = rechts, 90 = unten, 270 = oben) je Teil: «Leben» steht immer genau oben in der
// Mitte, die übrigen gleichmässig im Uhrzeigersinn darum.
export const teilWinkel = (i, n, iLeben) => 270 + (360 / n) * (i - iLeben);
