import React, { useState } from 'react';
import { ansichtIkon } from './config/ansichtenRegister.js';
import { GespeichertZeile } from './components/GespeichertZeile.jsx';
import { useIsMobile } from './hooks/useIsMobile.js';
import { PageTitle, PanelTitle } from './components/Heading.jsx';
import { LabeledField } from './components/LabeledField.jsx';
import { Icon, hinweisZeichen, aufklappZeichen } from './IconSystem.jsx';
import { text, weight, radius , space } from './config/tokens.js';
import { grenzsteuersatz, STEUER_DATA_VERSION, STEUER_PARAMS, WEITERBILDUNG_MAX } from './data/steuerRechner.js';
import { steuernFuerProfil, steuerEingabenAusDaten, tarifvergleichFuerProfil, tarifvergleichGrund, KANTONAL_DATA_VERSION, kantonsdatenAbgerufen } from './data/kantonaleSteuerdaten.js';
import { SAEULE3A_MAX, saeule3aGrenzePerson } from './data/saeule3a.js';
import { istSelbstaendig } from './utils/anstellung.js';
import { jahreslohnAusProfil } from './utils/jahreslohnAusProfil.js';
import { bvgKoordinationsabzug } from './data/lohnAbzuege.js';
import { getHouseholdInfo, getCantonName } from './config/cantonalData.js';
import { OfficialLinkBox } from './OfficialLinkBox.jsx';
import { ErklaerseiteLink, VerstehenImWerkzeug } from './components/ErklaerseiteLink.jsx';
import { SteuerSaeulen } from './components/SteuerSaeulen.jsx';
import { KantonssteuerOrientierung, bundOhneZahlText, ERKLAERT_IN_ORIENTIERUNG } from './components/KantonssteuerOrientierung.jsx';
import { steuerkantonVorbelegung } from './utils/steuerkanton.js';
import { giltAlsVerheiratet } from './utils/zivilstand.js';
import { partnerErwartet, partnerEinkommenRoh } from './utils/partnereinkommen.js';
import { chf, annahmenTexte } from './utils/steuerTexte.js';
import { visuallyHiddenStyle } from './components/ExternerLink.jsx';
import { GlossarText } from './GlossarBegriff.jsx';
import { betrag, PROZENT } from './utils/geld.js';
import { beitragsNotizKey } from './utils/monatsrechnung.js';
import { knopfStil, linkStil } from './components/PrimaryButton.jsx';
import { SteuerMuenzen } from './bereiche/finanzen/bilder.jsx';
import { DARK_PALETTE } from './config/constants.js';

const TaxImport = React.lazy(() => import('./TaxImport.jsx'));
const TAX_IMPORT_ANKER = 'mp-steuer-import';

// E38: Kantons-/Gemeindesteuer aus der ESTV-Stütztabelle (src/data/kantonaleSteuerdaten.js,
// docs/sources/kantonssteuer-tabelle-2026.md) — dieselbe Regel wie FinanzUebersicht und
// BehoerdenDossier. Zahl nur, wo die Tabelle trägt; sonst der Weg zum amtlichen Rechner.
const datumCH = (iso) => iso.split('-').reverse().join('.');

// E23 (B-2): Der Steuerrechner liest und schreibt den Steuerkanton im Profil
// (behoerden.cantoneOfTaxation). Leer → Wohnkanton (basis.canton).
// Dazwischen: der Schlüssel `canton` auf oberster Ebene. Dorthin schrieb der
// Steuerrechner bis 0.1.28 beim Speichern, gelesen hat ihn niemand. Er ist die
// einzige Spur einer früher gespeicherten Wahl — darum nur lesen, nie löschen,
// und nur solange cantoneOfTaxation leer ist. Das nächste Speichern schreibt
// cantoneOfTaxation, danach spielt er keine Rolle mehr.
// Die Vorbelegung selbst liegt seit K33 in src/utils/steuerkanton.js (auch FinanzUebersicht und
// OfficialLinkBox nutzen sie); hier weiter exportiert für bestehende Importe.
export { steuerkantonVorbelegung };

// Frage «auch Wohnkanton?» nur, wenn der gewählte Kanton vom Wohnkanton abweicht.
export const fragtNachWohnkanton = (data, canton) => Boolean(canton) && canton !== (data?.basis?.canton || '');

// Was gespeichert wird. Der Wohnkanton nur mit alsWohnkanton — also nur auf den Klick «Ja».
export const steuerkantonSpeichern = (data, canton, alsWohnkanton = false) => ({
  behoerden: { ...data?.behoerden, cantoneOfTaxation: canton },
  ...(alsWohnkanton ? { basis: { ...data?.basis, canton } } : {}),
});

// Ruhige Rückfrage unter dem Kantonsfeld. Ohne Hooks, damit sie direkt prüfbar ist.
export const WohnkantonFrage = ({ palette, t, canton, onJa, onNein }) => {
  return React.createElement('div', { role: 'group', 'aria-live': 'polite', style: { marginBottom: space.md, padding: space.sm + 'px', background: palette.up, borderRadius: radius.md, border: '1px solid ' + palette.border } },
    React.createElement('p', { style: { margin: 0, marginBottom: space.sm, fontSize: text.sm, color: palette.text, lineHeight: 1.5 } }, t('tax.wohnkantonFrage', { canton: getCantonName(canton, t) })),
    React.createElement('div', { style: { display: 'flex', flexWrap: 'wrap', gap: space.sm } },
      React.createElement('button', { type: 'button', onClick: onJa, style: knopfStil(palette, 'haupt') }, t('tax.wohnkantonJa')),
      React.createElement('button', { type: 'button', onClick: onNein, style: knopfStil(palette, 'neben') }, t('tax.wohnkantonNein'))
    )
  );
};

// Deploy-Gate 0.1.37 (a11y): welche Teile des Ergebnisses gerade einen Hinweis statt einer Zahl
// zeigen — Bundessteuer (E39/R4), Kantons- und Gemeindesteuer (E38/K87/K98), Satz und
// Nettoeinkommen (K86). Ohne Kanton steht «Kanton wählen», das ist kein Wechsel Zahl → Hinweis.
export const hinweisTeile = ({ taxResult, canton, kantonal, gemeinsamDirekt }) => [
  !taxResult && 'bund',
  canton && !kantonal && 'kanton',
  taxResult && gemeinsamDirekt && 'netto',
].filter(Boolean);

// K62.5: warum der Zivilstand-Vergleich keine Zahl zeigt (tarifvergleichGrund).
const VERGLEICH_OHNE_ZAHL_TEXT = { konkubinatPartner: 'tax.saeulen.konkubinatPartner', konkubinatPartnerOffen: 'tax.saeulen.konkubinatPartnerOffen' };

const TEIL_TEXT = { bund: 'tax.federalTax', kanton: 'tax.cantonalAndMunicipal', netto: 'tax.netIncome' };

// Was die kleine Live-Region sagt, wenn sich hinweisTeile ändert (nicht bei jeder neuen Zahl).
export const steuerAnsageText = (t, teile) => teile.length
  ? t('tax.ansageHinweis', { teile: teile.map((k) => t(TEIL_TEXT[k])).join(', ') })
  : t('tax.ansageZahlen');

// Säule-3a-Grenze einer Person im Steuer-Rechner (BVV 3 Art. 7 Abs. 1) — als eigene Funktion, damit sie mit
// echten Profilen getestet werden kann (saeule3aGrenzePerson.test.js). Angestellte: der kleine Betrag; selbständig
// ohne eingetragene Kasse: der grosse als oberste Grenze. Bewusst nicht der Hauptlohn als Einkommen: bei
// Selbständigen zählt das ganze Erwerbseinkommen (auch Nebenerwerb), und ×13 passt dort nicht (Fachprüfung 11.11.2026).
export const steuer3aGrenzePerson = (data, steuerjahr) => {
  const hatPensionskasse = !istSelbstaendig(data?.finanzen) || !!data?.versicherungen?.bvgInsurer;
  return saeule3aGrenzePerson({ steuerjahr, hatPensionskasse }) ?? SAEULE3A_MAX;
};

// Angestellte mit bekanntem Bruttolohn bis zur BVG-Eintrittsschwelle (BVG Art. 2 Abs. 1) gehören ohne freiwillige
// Versicherung keiner Pensionskasse an — für sie zählen höchstens 20 % des Erwerbseinkommens (BVV 3 Art. 7 Abs. 1
// Bst. b). Darauf wird nur HINGEWIESEN, nicht gekappt (Entscheid Stebler Studios 11.11.2026, Entwurf #868): viele
// Kassen versichern schon unter der gesetzlichen Schwelle, und eine Kappung auf 20 % wäre für sie zu tief.
// Gibt den 20-%-Betrag zurück oder null (selbständig, Kasse eingetragen, Lohn unbekannt oder über der Schwelle).
export const steuer3aHinweisOhnePk = (data, steuerjahr) => {
  if (istSelbstaendig(data?.finanzen) || data?.versicherungen?.bvgInsurer) return null;
  const lohn = Number(jahreslohnAusProfil(data?.finanzen)) || 0;
  if (lohn <= 0 || bvgKoordinationsabzug(lohn, steuerjahr).versichert) return null;
  return saeule3aGrenzePerson({ steuerjahr, hatPensionskasse: false, erwerbseinkommen: lohn });
};

// 3a bei Verheirateten (Fachpunkte 16.11.2026, Entscheid Stebler Studios «Eigene + kleine Grenze»): Die Grenze gilt je
// Person, und nur wer erwerbstätig ist, kann einzahlen (BVV 3 Art. 7 Abs. 2, Fassung 1.1.2025). Das Profil kennt von der
// Partnerperson nur das Einkommen, nicht Pensionskasse oder Selbständigkeit: Eingerechnet wird darum der Betrag mit
// Pensionskasse (Abs. 1 Bst. a), ein Hinweis nennt den grösseren. Ist die Person selbst selbständig ohne Kasse, gilt für
// die Partnerperson dieselbe Lage (swiss-precision 16.11.2026: gemeinsamer Betrieb) — so nie tiefer als vorher (× 2). Ist ihr Einkommen ausdrücklich 0, zählt nur die eigene
// Grenze; ist es leer, lieber mitrechnen als still kappen. Vorher: eigene Grenze × 2.
export const steuer3aGrenzePartner = (data, steuerjahr) => {
  if (!giltAlsVerheiratet(data?.basis?.maritalStatus)) return null;
  const roh = partnerEinkommenRoh(data?.basis);
  if (roh !== undefined && roh !== null && roh !== '' && Number(roh) === 0) return 0;
  const klein = saeule3aGrenzePerson({ steuerjahr, hatPensionskasse: true }) ?? SAEULE3A_MAX;
  return Math.max(klein, steuer3aGrenzePerson(data, steuerjahr));
};

export const TaxCalculator = ({ palette, t, data, onSave, onImport, onNavigate, vorlaeufig }) => {
  const isMobile = useIsMobile();
  const hh = getHouseholdInfo(data);
  // Kapitel 3 F3 (09.11.2026): `max` ist nur dort eine Grenze, wo das Gesetz eine setzt — Säule 3a
  // (BVV 3 Art. 7 Abs. 1, pro Person; Selbständige ohne Pensionskasse bis 36 288; im Profil Verheiratete
  // dürfen den Betrag beider eintragen) und Weiterbildung (DBG Art. 33 Abs. 1 Bst. j: 13 000). Sonst
  // `hilfe`: ein Richtwert für die Eingabe, ausdrücklich keine Gesetzesgrenze (vorher «Max»).
  // Vortor 10.11.2026: eine Regel mit dem Vorsorge-Rechner (`saeule3aGrenzePerson`);
  // selbständig heisst «Selbstständig» oder «Freiberuflich», eine eingetragene Pensionskasse gibt den kleinen Betrag.
  // Das Jahr hängt am Tarif dieses Rechners (STEUER_DATA_VERSION), nicht am Kalender: der Höchstabzug
  // wechselt mit, wenn die Werte 2027 eingesetzt werden, und nicht schon am 1.1.
  const max3aPerson = steuer3aGrenzePerson(data, Number(STEUER_DATA_VERSION));
  const hinweis3aOhnePk = steuer3aHinweisOhnePk(data, Number(STEUER_DATA_VERSION));
  const max3aPartner = steuer3aGrenzePartner(data, Number(STEUER_DATA_VERSION));
  const max3a = max3aPerson + (max3aPartner || 0);
  const deductions = [
    { label: t('tax.workCosts'), key: 'workCosts', default: 0 },
    // An den Tarif gebunden (Stand Steuerjahr 2026), nicht ans Kalenderjahr — sonst ab 1.1.2027 der 3a-Höchstabzug 2027.
    { label: t('tax.pension3a'), key: 'pension3a', default: 0, max: max3a, gesetz: 'pension3a' },
    { label: t('tax.debtInterest'), key: 'debtInterest', default: 0 },
    { label: t('tax.maintenance'), key: 'maintenance', default: 0 },
    { label: t('tax.education'), key: 'education', default: 0, max: WEITERBILDUNG_MAX, gesetz: 'education' },
    { label: t('tax.otherDeductions'), key: 'other', default: 0 }
  ];
  const grenzeVon = (key) => (deductions.find((d) => d.key === key) || {}).max;

  const [taxData, setTaxData] = useState(data.taxData || {});
  const [canton, setCanton] = useState(() => steuerkantonVorbelegung(data));
  const [frage, setFrage] = useState(false);
  const [uebernommen, setUebernommen] = useState(false);
  const [importOffen, setImportOffen] = useState(false);
  const [verheiratet, setVerheiratet] = useState(giltAlsVerheiratet(data.basis?.maritalStatus));
  const [kinder, setKinder] = useState(hh.childrenCount);
  // Elterntarif (DBG Art. 36 Abs. 2bis) für Nicht-Verheiratete: nur mit ausdrücklicher Bestätigung
  // (Kinder im gleichen Haushalt, Unterhalt zur Hauptsache). Ohne sie: vorsichtiger Grundtarif.
  const elterntarif = taxData.elterntarif === true;

  // Steuerbares Einkommen — die Tarif-Basis (Brutto − Abzüge, DBG Art. 36), nicht das
  // Reineinkommen. Kann aus dem Steuer-Import kommen ODER direkt eingegeben werden (z.B.
  // vom Steuerbescheid). Wenn gesetzt, dient es 1:1 als Basis (Abzüge entfallen, kein
  // Doppel-Abzug). Geteilter Knoten data.finanzen.taxableIncome
  // — dieselbe Zahl, die EO/IPV/Sozialhilfe später bevorzugt nutzen können.
  const [taxableInput, setTaxableInput] = useState(data.finanzen?.taxableIncome ? String(data.finanzen.taxableIncome) : '');
  const enteredTaxable = Number(taxableInput) || 0;
  // R4: Das Häkchen wird gespeichert (taxData.useEnteredTaxable). Ohne gespeicherten Wert gilt der
  // eingetragene Wert — dieselbe Rückfall-Regel wie in steuerEingabenAusDaten().
  const [useEnteredTaxable, setUseEnteredTaxable] = useState(() => (typeof data.taxData?.useEnteredTaxable === 'boolean' ? data.taxData.useEnteredTaxable : enteredTaxable > 0));
  const useEntered = enteredTaxable > 0 ? useEnteredTaxable : undefined;

  // E39: EIN steuerbares Einkommen für Bund und Kanton — dieselbe Regel wie FinanzUebersicht und
  // BehoerdenDossier (steuernFuerProfil). R4: Die Live-Eingaben dieser Seite gehen als Profil in
  // steuerEingabenAusDaten() — so gelten Häkchen, 13. Monatslohn, Anstellungstyp und Partnerangabe
  // genau wie auf den anderen zwei Seiten.
  // Auch früher gespeicherte Beträge über der gesetzlichen Grenze zählen höchstens bis zur Grenze (F3).
  const kappe = (key) => (grenzeVon(key) != null ? Math.min(Number(taxData[key]) || 0, grenzeVon(key)) : taxData[key]);
  const liveDaten = {
    ...data,
    taxData: { ...taxData, pension3a: kappe('pension3a'), education: kappe('education'), useEnteredTaxable: useEntered },
    finanzen: { ...data.finanzen, taxableIncome: enteredTaxable > 0 ? enteredTaxable : undefined },
  };
  const profilEingaben = steuerEingabenAusDaten(liveDaten);
  const eingaben = {
    ...profilEingaben,
    kanton: canton,
    verheiratet, kinder, elterntarif,
    // Probiermodus: Wer im Profil nicht verheiratet ist und hier «verheiratet» ankreuzt, rechnet
    // ein gedachtes Alleinverdiener-Ehepaar (gekennzeichnet). Im Profil verheiratet → Angabe nötig.
    // K62-Nachlauf D: ebenso im Konkubinat — dort lebt eine zweite Person im Haushalt, deren
    // Einkommen offen ist; ohne Angabe «Angabe fehlt» statt eines gedachten Alleinverdiener-Ehepaars.
    partnerAngegeben: profilEingaben.partnerAngegeben || !partnerErwartet(data.basis?.maritalStatus),
    // K117: die Kantonssteuer im Konkubinat mit Kindern fragt die Angabe im Profil, nicht den Probiermodus.
    partnerAngegebenProfil: profilEingaben.partnerAngegeben,
  };
  const steuern = steuernFuerProfil(eingaben);
  // K62.5: der Vergleich richtet sich nach der Partnerangabe im Profil, nicht nach dem Probiermodus.
  const vergleichEingaben = { ...eingaben, partnerAngegebenProfil: profilEingaben.partnerAngegeben };
  const vergleich = tarifvergleichFuerProfil(vergleichEingaben);
  const ohneVergleich = vergleich ? null : tarifvergleichGrund(vergleichEingaben);
  const annahmen = annahmenTexte(t, steuern.annahmen);
  const income = eingaben.nettolohnJahr;
  const taxResult = steuern.bund;
  const taxableIncome = steuern.steuerbar ?? 0;
  const estimatedTax = taxResult ? taxResult.steuer : 0;

  // F7-L8: Der Import schreibt ins Kapitel Finanzen; was der Rechner aus dem Profil liest, kommt damit von selbst.
  // Nur das steuerbare Einkommen hält er in eigenem Zustand — es zählt ab jetzt, wenn das Feld leer war.
  const importUebernehmen = (merged) => {
    onImport(merged);
    if (!taxableInput && !data.finanzen?.taxableIncome && merged.taxableIncome) {
      setTaxableInput(String(merged.taxableIncome));
      setUseEnteredTaxable(true);
    }
  };

  const aus3aKnopf = (max) => {
    const wert = Math.min(Number(data.finanzen?.pension3a) || 0, max);
    if (wert <= 0 || Number(taxData.pension3a) === wert) return null;
    return React.createElement('button', {
      type: 'button', className: 'mp-link', 'data-teil': 'aus-3a-tracker',
      onClick: () => { handleInputChange('pension3a', wert); document.querySelector('[data-abzug="pension3a"]')?.focus(); }, // Der Knopf verschwindet danach: Fokus ins Feld.
      // Mobil 44 px Tippfläche (WCAG 2.5.5 / Kapitel 3) — vorher ~32 px hoch.
      style: { ...knopfStil(palette, 'neben'), padding: '8px 12px', fontSize: text.xs, textAlign: 'left', ...(isMobile ? { minHeight: '44px' } : {}) },
    }, t('tax.aus3aUebernehmen', { betrag: betrag(wert, { hoechstens: 2 }) }));
  };

  // Gesetzliche Grenzen (3a, Weiterbildung) gelten in der Schätzung: höher Eingetragenes wird gekappt und
  // das sichtbar gesagt — vorher senkte ein zu hoher 3a-Betrag die geschätzte Steuer zu stark (F3).
  const [gekappt, setGekappt] = useState({});
  const handleInputChange = (key, value) => {
    const roh = Number(value) || 0;
    const grenze = grenzeVon(key);
    const wert = grenze != null && roh > grenze ? grenze : roh;
    setGekappt((g) => ({ ...g, [key]: wert !== roh }));
    setTaxData(prev => ({ ...prev, [key]: wert }));
  };

  // «Gespeichert» gilt, solange die Eingaben dem gespeicherten Stand gleichen — wie bei der
  // Organspende. Bis 24.09.2026 speicherte der Knopf ohne ein Wort.
  const [gespeichertAls, setGespeichertAls] = useState(null);
  const stand = JSON.stringify({ taxData, useEntered, canton, enteredTaxable });
  const handleSave = () => {
    setGespeichertAls(stand);
    // taxableIncome als geteilten Knoten mitspeichern (oder tilgen, wenn leer), das Häkchen dazu.
    onSave({ ...data, taxData: { ...taxData, useEnteredTaxable: useEntered }, ...steuerkantonSpeichern(data, canton), finanzen: { ...data.finanzen, taxableIncome: enteredTaxable > 0 ? enteredTaxable : undefined } });
  };

  const inputStyle = {
    width: '100%',
    minHeight: '44px', boxSizing: 'border-box', // Kapitel 3: Tippfläche 44 px (vorher 35)
    padding: space.sm,
    marginBottom: space.sm,
    borderRadius: radius.md,
    border: '1px solid ' + palette.feldrand,
    background: palette.surface,
    color: palette.text,
    fontSize: text.sm
  };

  // Die Kantonstabelle wird mit demselben steuerbaren Einkommen gelesen.
  const schaetzung = steuern.kanton;
  const kantonal = schaetzung.kantonal;

  // a11y: Ansage nur beim Wechsel zwischen Zahl und Hinweis. Die Boxen selbst sind keine
  // Live-Region, sonst würde jede Eingabe vorgelesen (Muster: WohnkantonFrage, aria-live polite).
  // Zustand beim Rendern nachführen statt im Effekt (React: «Adjusting state when a prop changes»).
  const teileJetzt = hinweisTeile({ taxResult, canton, kantonal, gemeinsamDirekt: steuern.gemeinsamDirekt }).join('|');
  const [teileVorher, setTeileVorher] = useState(teileJetzt);
  const [ansage, setAnsage] = useState('');
  if (teileVorher !== teileJetzt) {
    setTeileVorher(teileJetzt);
    setAnsage(steuerAnsageText(t, teileJetzt ? teileJetzt.split('|') : []));
  }

  const buttonStyle = knopfStil(palette, 'haupt');

  return React.createElement('div', { style: { maxWidth: '720px', background: palette.surface, padding: '24px', borderRadius: radius.lg, border: '1px solid ' + palette.border } },
    React.createElement(PageTitle, { palette, icon: React.createElement(Icon, { name: ansichtIkon('tax', 'money'), size: 22 }), style: { marginBottom: space.sm } }, t('tax.title')),

    React.createElement('p', { style: { fontSize: text.body, color: palette.text, lineHeight: '1.6', marginTop: 0, marginBottom: space.md, padding: space.md + 'px', background: palette.up, borderRadius: radius.lg, border: '1px solid ' + palette.border } }, t('tax.intro')),

    React.createElement('div', { style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: space.md, marginBottom: '24px' } },
      // Left side: Input
      React.createElement('div', null,
        // F7-L8 (31.10.2026): der Steuer-Import als ruhige Zeile. `springeZuAnker` klappt sie für den alten Link
        // `#/taxImport` auf; erst offen wird TaxImport geladen.
        onImport && React.createElement('details', { id: TAX_IMPORT_ANKER, onToggle: (e) => setImportOffen(e.currentTarget.open), style: { marginBottom: space.md + 'px', borderBottom: '1px solid ' + palette.border + '88', scrollMarginTop: 'var(--mp-sprungabstand)' } },
          React.createElement('summary', { style: { cursor: 'pointer', padding: '12px 0', fontSize: text.sm, color: palette.text } }, t('tax.ausSteuererklaerung')),
          importOffen && React.createElement(React.Suspense, { fallback: null },
            React.createElement(TaxImport, { palette, t, currentFinanzen: data.finanzen || {}, onImport: importUebernehmen, vorlaeufig }))),
        React.createElement(PanelTitle, { palette, style: { marginBottom: '12px' } }, t('tax.inputs')),

        React.createElement(LabeledField, { palette, label: t('tax.taxCanton'), style: { marginBottom: space.md } },
          (id) => React.createElement('div', { style: { position: 'relative' } },
            React.createElement('select', { id, value: canton, onChange: (e) => { const c = e.target.value; setCanton(c); setUebernommen(false); setFrage(fragtNachWohnkanton(data, c)); }, style: { ...inputStyle, marginBottom: 0, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none', paddingRight: '36px' } },
              React.createElement('option', { value: '' }, t('common.select')),
              ['AG', 'AI', 'AR', 'BE', 'BL', 'BS', 'FR', 'GE', 'GL', 'GR', 'JU', 'LU', 'NE', 'NW', 'OW', 'SG', 'SH', 'SO', 'SZ', 'TG', 'TI', 'UR', 'VD', 'VS', 'ZG', 'ZH'].map(c => React.createElement('option', { key: c, value: c }, c))
            ),
            React.createElement('div', { style: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: palette.mid, fontSize: '10px' } }, aufklappZeichen(true))
          )
        ),
        frage && React.createElement(WohnkantonFrage, {
          palette, t, canton,
          // Nur dieser Klick ändert den Wohnkanton — und speichert beide Kantone sofort.
          onJa: () => { onSave(steuerkantonSpeichern(data, canton, true)); setFrage(false); setUebernommen(true); },
          onNein: () => setFrage(false),
        }),
        uebernommen && React.createElement('div', { role: 'status', style: { marginBottom: space.md, fontSize: text.xs, color: palette.mid } }, hinweisZeichen('check'), t('tax.wohnkantonUebernommen', { canton: getCantonName(canton, t) })),

        React.createElement('label', { style: { display: 'flex', alignItems: 'center', gap: space.sm, marginBottom: space.md, cursor: 'pointer', ...(isMobile ? { minHeight: '44px' } : {}) } },
          React.createElement('input', {
            type: 'checkbox',
            checked: verheiratet,
            onChange: (e) => setVerheiratet(e.target.checked),
            style: { accentColor: palette.sand }
          }),
          React.createElement('span', { style: { fontSize: text.sm, color: palette.text } }, t('tax.married'))
        ),

        React.createElement(LabeledField, { palette, label: t('tax.children'), style: { marginBottom: space.md } },
          (id) => React.createElement('div', { style: { position: 'relative' } },
            React.createElement('select', { id, value: kinder, onChange: (e) => setKinder(Number(e.target.value)), style: { ...inputStyle, marginBottom: 0, cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none', paddingRight: '36px' } },
              [0, 1, 2, 3, 4, 5, 6].map(n => React.createElement('option', { key: n, value: n }, n))
            ),
            React.createElement('div', { style: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: palette.mid, fontSize: '10px' } }, aufklappZeichen(true))
          )
        ),

        !verheiratet && kinder > 0 && React.createElement('label', { htmlFor: 'tax-elterntarif', style: { display: 'flex', alignItems: 'flex-start', gap: space.sm, marginBottom: space.xs, cursor: 'pointer', ...(isMobile ? { minHeight: '44px' } : {}) } },
          React.createElement('input', {
            type: 'checkbox',
            id: 'tax-elterntarif',
            checked: elterntarif,
            onChange: (e) => setTaxData(prev => ({ ...prev, elterntarif: e.target.checked })),
            style: { accentColor: palette.sand, marginTop: '2px' }
          }),
          React.createElement('span', { style: { fontSize: text.sm, color: palette.text } }, t('tax.elterntarifConfirm'))
        ),
        !verheiratet && kinder > 0 && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginBottom: space.md } },
          hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('tax.elterntarifHint', { value: STEUER_PARAMS.kinderabzugProKind }))
        ),

        React.createElement('div', { style: { display: 'block', fontSize: text.sm, color: palette.mid, marginBottom: space.xs, fontWeight: weight.medium } }, t('tax.grossIncome')),
        React.createElement('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.skyDeep, padding: space.sm, background: palette.up, borderRadius: radius.md, marginBottom: space.xs } }, betrag(income)),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginBottom: space.xs } }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t(beitragsNotizKey(data.finanzen)))),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginBottom: space.md, fontStyle: 'italic' } }, hinweisZeichen(), t(eingaben.dreizehnter === 'ja' ? 'tax.netIncomeNote13' : 'tax.netIncomeNote')),

        React.createElement(LabeledField, { palette, label: t('tax.taxableIncomeDirect'), style: { marginBottom: space.xs } },
          React.createElement('input', {
            type: 'number',
            inputMode: 'decimal',
            value: taxableInput,
            onChange: (e) => {
              const v = e.target.value;
              setTaxableInput(v);
              setUseEnteredTaxable((Number(v) || 0) > 0);
            },
            placeholder: t('tax.taxableIncomeDirectPlaceholder'),
            style: inputStyle
          })
        ),
        React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginBottom: space.md } }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('tax.taxableIncomeDirectHint'))),

        enteredTaxable > 0 && React.createElement('label', { htmlFor: 'tax-use-entered', style: { display: 'flex', alignItems: 'flex-start', gap: space.sm, marginBottom: space.md, cursor: 'pointer', ...(isMobile ? { minHeight: '44px' } : {}) } },
          React.createElement('input', {
            type: 'checkbox',
            checked: useEnteredTaxable,
            onChange: (e) => setUseEnteredTaxable(e.target.checked),
            id: 'tax-use-entered',
            style: { accentColor: palette.sand, marginTop: '2px' }
          }),
          React.createElement('span', { style: { fontSize: text.sm, color: palette.text } }, t('tax.useTaxableEntered'))
        ),

        useEntered !== true && deductions.map(ded => React.createElement('div', { key: ded.key, style: { marginBottom: '12px' } },
          React.createElement(LabeledField, { palette, label: ded.label, style: { marginBottom: 0 } },
            React.createElement('input', {
              type: 'number',
              inputMode: 'decimal',
              'data-abzug': ded.key,
              value: taxData[ded.key] || '',
              onChange: (e) => handleInputChange(ded.key, e.target.value),
              placeholder: '0',
              style: inputStyle
            })
          ),
          ded.max != null && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid } },
            t('tax.grenze_' + ded.gesetz, { max: betrag(ded.max, { hoechstens: 2 }), jahr: STEUER_DATA_VERSION })),
          gekappt[ded.key] && React.createElement('div', { role: 'status', style: { fontSize: text.xs, color: palette.text, marginTop: '2px' } },
            t('tax.gekappt', { max: betrag(ded.max, { hoechstens: 2 }) })),
          ded.key === 'pension3a' && hinweis3aOhnePk != null && React.createElement('div', { 'data-hinweis-3a-ohne-pk': 'true', style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } },
            t('tax.hinweis3aOhnePk', { betrag: betrag(hinweis3aOhnePk) })),
          ded.key === 'pension3a' && max3aPartner > 0 && React.createElement('div', { 'data-hinweis-3a-partner': 'true', style: { fontSize: text.xs, color: palette.mid, marginTop: '2px' } },
            t('tax.hinweis3aPartner', { betrag: betrag(max3aPartner) })),
          // F7-L8: Die Einzahlungen stehen im Kapitel Finanzen (Säule-3a-Tracker). Hier auf Klick, nicht still —
          // der Abzug ändert die Schätzung, und im Rechner darf man bewusst etwas anderes durchspielen.
          ded.key === 'pension3a' && aus3aKnopf(ded.max)
        ))
      ),

      // Right side: Result
      React.createElement('div', { style: { background: palette.up, padding: space.md, borderRadius: radius.lg, border: '1px solid ' + palette.border } },
        React.createElement(PanelTitle, { palette, style: { marginBottom: space.md } }, t('tax.calculation')),
        React.createElement('div', { 'data-testid': 'steuer-ansage', role: 'status', 'aria-live': 'polite', style: visuallyHiddenStyle }, ansage),

        React.createElement('div', { style: { marginBottom: '12px' } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, t('tax.grossIncome')),
          React.createElement('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text } }, betrag(income))
        ),

        React.createElement('div', { style: { height: '1px', background: palette.border, marginBottom: '12px' } }),

        steuern.quelle === 'estv' && React.createElement('div', { style: { marginBottom: '12px' } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, t('tax.abzuegeGeschaetzt')),
          // Seitenrundgang 26.10.2026 (S3/W11): vorher «Total (-)» und «- CHF …» mit Bindestrich — las sich wie
          // eine Gutschrift. Jetzt benannt und mit echtem Minus (betrag(-x) → «− CHF …»).
          React.createElement('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text } }, betrag(-(income - taxableIncome)))
        ),

        steuern.quelle === 'estv' && React.createElement('div', { style: { height: '1px', background: palette.border, marginBottom: '12px' } }),

        // E39: das eine steuerbare Einkommen — für Bund und Kanton.
        steuern.steuerbar != null && React.createElement('div', { 'data-testid': 'steuerbares-einkommen', style: { marginBottom: space.md, padding: '12px', background: palette.surface, borderRadius: radius.md, border: '1px solid ' + palette.border } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, steuern.quelle === 'estv' ? t('tax.taxableIncomeEstimated') : t('tax.taxableIncome')),
          React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text } }, betrag(taxableIncome)),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
            steuern.quelle === 'estv' ? t('tax.taxableEstimatedHint') : t('tax.taxableEnteredHint')
          ),
          // R4: die Annahmen hinter der Zahl, sichtbar am Ergebnis.
          annahmen.length > 0 && React.createElement('div', { 'data-testid': 'steuer-annahmen', style: { fontSize: text.xs, color: palette.text, marginTop: space.xs } },
            ...annahmen.map((a) => React.createElement('div', { key: a }, hinweisZeichen(), a))
          )
        ),

        taxResult && taxResult.kinderabzug > 0 ? React.createElement('div', { style: { marginBottom: '12px' } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, t('tax.childDeduction')),
          React.createElement('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text } }, betrag(-taxResult.kinderabzug, { hoechstens: 2 }))
        ) : null,

        React.createElement('div', { style: { height: '1px', background: palette.border, marginBottom: '12px' } }),

        // Bruttolohn: dieselbe Begründung steht gleich darunter bei der Kantonssteuer — hier nur kurz.
        !taxResult && React.createElement('div', { 'data-testid': 'bundessteuer-ohne-zahl', style: { marginBottom: '12px', padding: '12px', background: palette.surface, borderRadius: radius.md, border: '1px solid ' + palette.border } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, t('tax.federalTax')),
          React.createElement('p', { style: { margin: 0, fontSize: text.sm, color: palette.text, lineHeight: 1.5 } }, (canton && ERKLAERT_IN_ORIENTIERUNG.includes(steuern.grund)) ? t('tax.noTaxFigure') : bundOhneZahlText(t, steuern.grund))
        ),

        taxResult && React.createElement('div', { style: { marginBottom: '12px', padding: '12px', background: palette.surface, borderRadius: radius.md, border: '1px solid ' + palette.border } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } },
            t('tax.federalTax'),
            // K86: kein Satz, wenn das steuerbare Einkommen der gemeinsame Wert ist (effektiverSatz null).
            taxResult.effektiverSatz != null ? ' ~' + taxResult.effektiverSatz + PROZENT : ''
          ),
          React.createElement('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text } }, '~ ' + betrag(estimatedTax)),
          React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
            t('tax.tariff') + ': ' + (taxResult?.tarif === 'eltern' ? t('tax.parentTariff') : verheiratet ? t('tax.marriedTariff') : t('tax.singleTariff')),
            ' · ' + t('tax.marginalRate') + ': ' + grenzsteuersatz(taxableIncome, verheiratet || taxResult?.tarif === 'eltern').toFixed(2) + PROZENT
          ),
          // K86: warum hier kein Satz und unten kein Nettoeinkommen steht.
          steuern.gemeinsamDirekt && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('tax.gemeinsamDirektHinweis')))
        ),

        (() => {
          if (!canton) return React.createElement('div', { style: { marginBottom: '12px', padding: '12px', background: palette.surface, borderRadius: radius.md, border: '1px dashed ' + palette.border } },
            React.createElement('div', { style: { fontSize: text.sm, color: palette.soft, fontStyle: 'italic' } }, t('tax.selectCantonHint'))
          );
          // E38: wo die Tabelle nicht trägt, keine Zahl — ruhige Orientierung mit dem Weg zum amtlichen Rechner.
          if (!kantonal) return React.createElement(KantonssteuerOrientierung, { palette, t, canton, schaetzung, jahr: KANTONAL_DATA_VERSION });
          return React.createElement(React.Fragment, null,
            React.createElement('div', { style: { marginBottom: '12px', padding: '12px', background: palette.surface, borderRadius: radius.md, border: '1px solid ' + palette.border } },
              React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: space.xs, marginBottom: space.xs, flexWrap: 'wrap' } },
                React.createElement('span', { style: { fontSize: text.sm, color: palette.mid } },
                  t('tax.cantonalAndMunicipal') + ' (' + kantonal.hauptort + ')'
                ),
                // K13: am Ergebnis sichtbar als grobe Schätzung kennzeichnen (Bauliste §9-E20/K13).
                React.createElement('span', {
                  style: { fontSize: text.xs, fontWeight: weight.medium, color: palette.soft, background: palette.up, border: '1px solid ' + palette.border, borderRadius: radius.full, padding: '1px 8px' }
                }, t('tax.roughEstimateBadge'))
              ),
              React.createElement('div', { style: { fontSize: text.body, fontWeight: weight.semi, color: palette.text } }, '~ ' + betrag(kantonal.kantonalUndGemeinde, { hoechstens: 2 })),
              React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
                t('tax.basedOnHauptort', { year: KANTONAL_DATA_VERSION })
              )
            ),
            React.createElement('div', { 'aria-live': 'polite', style: { marginBottom: space.md, padding: '12px', background: palette.sky + '18', borderRadius: radius.md, border: '1px solid ' + palette.sky, display: 'flex', gap: space.md + 'px', alignItems: 'flex-end' } },
              // Grösse je Ort (Bauplan Finanzen, 21.11.2026): derselbe Steuerstapel wie im Kapitel, hier mittel. Eine Münze = 1 %
              // des Nettolohns im Jahr, wie ihn dieser Rechner nimmt; Bund grau unten.
              income > 0 && React.createElement('div', { 'aria-hidden': 'true', 'data-ort': 'werkzeug', style: { flexShrink: 0 } },
                React.createElement(SteuerMuenzen, { palette, isDarkMode: palette.bg === DARK_PALETTE.bg, px: 40, anteil: kantonal.total / income, bundAnteil: (steuern.bund?.steuer || 0) / income })),
              React.createElement('div', { style: { minWidth: 0 } },
                React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, t('tax.totalEstimate')),
                React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text } }, '~ ' + betrag(kantonal.total, { hoechstens: 2 })),
                React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
                  t('tax.totalNote')
                ),
                income > 0 && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } }, t('instrumente.steuerMuenzLegende'))
              )
            )
          );
        })(),

        // K86: eigener Nettolohn minus Steuer auf das gemeinsame Einkommen ergibt keine Aussage.
        taxResult && !steuern.gemeinsamDirekt && React.createElement('div', { style: { padding: '12px', background: palette.up, borderRadius: radius.md, border: '1px solid ' + palette.border } },
          React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginBottom: space.xs } }, t('tax.netIncome')),
          React.createElement('div', { style: { fontSize: text.lg, fontWeight: weight.semi, color: palette.text } },
            betrag(income - (kantonal ? kantonal.total : estimatedTax))
          ),
          !kantonal && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } }, t('tax.netIncomeFederalOnly'))
        )
      )
    ),

    // R4: je Zivilstand das passende steuerbare Einkommen (tarifvergleichFuerProfil).
    taxResult && vergleich && React.createElement(SteuerSaeulen, {
      palette, t,
      istVerheiratet: verheiratet,
      vergleich,
      onSelect: (v) => setVerheiratet(v),
    }),
    taxResult && vergleich && React.createElement('div', { style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs } },
      hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('tax.saeulen.abzuegeNote', { ledig: chf(vergleich.steuerBaresEinkommen), verheiratet: chf(vergleich.steuerBaresEinkommenVerheiratet) }))
    ),
    taxResult && !vergleich && React.createElement('div', { style: { marginTop: space.lg, padding: space.md, background: palette.up, borderRadius: radius.lg, border: '1px solid ' + palette.border } },
      React.createElement(PanelTitle, { palette, style: { marginBottom: space.xs } }, t('tax.saeulen.title')),
      React.createElement('div', { 'data-testid': 'tarifvergleich-ohne-zahl', style: { fontSize: text.sm, color: palette.mid } }, t(VERGLEICH_OHNE_ZAHL_TEXT[ohneVergleich] || 'tax.saeulen.nurGeschaetzt'))
    ),

    React.createElement('button', { onClick: handleSave, style: { ...buttonStyle, width: '100%' } }, hinweisZeichen('check'), t('tax.saveData')),
    React.createElement(GespeichertZeile, { palette, t, sichtbar: gespeichertAls === stand, vorlaeufig }),

    React.createElement('div', { style: { marginTop: space.md, padding: '12px', background: palette.up, borderRadius: radius.md, fontSize: text.sm, color: palette.mid } },
      hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('tax.disclaimer'))
    ),

    React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.sm } }, hinweisZeichen(), t('tax.federalTax') + ': DBG Art. 36, ' + t('tax.dataVersion') + ': ' + STEUER_DATA_VERSION),
    canton && React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } }, hinweisZeichen(), t('tax.cantonalAndMunicipal') + ': ' + t('tax.dataVersion') + ': ' + t('tax.bandChecked', { year: KANTONAL_DATA_VERSION, date: datumCH(kantonsdatenAbgerufen(canton)) })),
    React.createElement(OfficialLinkBox, { palette, t, data, ids: 'steuern', cantonalKey: 'steuererklaerung' }),
    // D1 (06.11.2026): zur öffentlichen Erklärseite «Steuern in der Schweiz».
    // Karte (09.11.2026): markiert der Kanton, für den gerechnet wird, nicht zwingend der Wohnkanton.
    React.createElement(VerstehenImWerkzeug, { palette, t, view: 'tax', kanton: canton }),
    React.createElement(ErklaerseiteLink, { palette, t, view: 'tax' }),

    React.createElement('div', { style: { fontSize: text.sm, color: palette.mid, marginTop: space.xs } }, hinweisZeichen(), t('trust.localOnly')),

    onNavigate && React.createElement('button', {
      onClick: () => onNavigate('finanzuebersicht'),
      style: { ...linkStil(palette), fontSize: text.sm, fontWeight: weight.medium, marginTop: space.md }
    }, t('nav.finanzUebersicht')),

    // Crosslink: Frist nicht zu schaffen? → Fristverlängerungs-Brief (Vorlage existiert)
    onNavigate && React.createElement('button', {
      onClick: () => onNavigate('briefe', undefined, 'taxExtension'),
      style: { ...linkStil(palette), display: 'block', fontSize: text.sm, fontWeight: weight.medium, marginTop: space.sm }
    }, t('briefe.taxExtension.title'))
  );
};

export default TaxCalculator;
