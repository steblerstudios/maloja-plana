import React, { useState, useEffect, useRef, useContext } from 'react';
import { useIsMobile } from './hooks/useIsMobile.js';
import { PageTitle } from './components/Heading.jsx';
import { getLetterTemplates, generateLetter, getFristInfo, getJobOptions, briefCanRender, BRIEF_ANGABEN, leseAngaben, angabenEingetippt, feldSichtbar, rechtsvorschlagFrist, klageFrist336b, brauchtZustimmungFamilienwohnung, briefVorbelegung } from './briefGenerator.js';
import { istVorbei, heuteIso } from './utils/fristen.js';
import { kvgKuendigungsTermin, zeigeSemesterHinweis } from './utils/festeFristen.js';
import { formatDE } from './utils/helpers.js';
import { Icon, hinweisZeichen } from './IconSystem.jsx';
import { text as textTokens, weight, radius , leading , space, ease, duration } from './config/tokens.js';
import { PrimaryButton, knopfStil, linkStil, KNOPF_RADIUS } from './components/PrimaryButton.jsx';
import { Kalenderblatt } from './components/Kalenderblatt.jsx';
import { ExportVorschau } from './components/ExportVorschau.jsx';
import { openPrintWindow } from './utils/helpers.js';
import { erinnerungSichern } from './utils/reminders.js';
import { useVorlaeufig } from './hooks/vorlaeufigContext.js';
import { GlossarText } from './GlossarBegriff.jsx';
import { zahl, betrag, betraegeVerborgen } from './utils/geld.js';
import { Brotkrume } from './components/Brotkrume.jsx';
import { visuallyHiddenStyle } from './components/ExternerLink.jsx';
import { I18nContext, deutschT } from './i18n/index.js';

// Brieftypen mit einer Frist, die in den Kalender gelegt werden kann.
const FRIST_TEMPLATES = ['wageClaim', 'unpaidWage'];
// Brieftypen, die sich auf eine konkrete Anstellung beziehen (Haupt- oder Nebenerwerb).
const JOB_TEMPLATES = ['wageClaim', 'unpaidWage', 'workReference', 'dismissalObjection'];
// Deploy-Gate 27.09.2026 (Rechts-Prüfer): der rm-Brieftext dieser vier ist noch nicht
// gegengelesen → der BRIEF kommt auf Deutsch, die Ansicht bleibt rätoromanisch.
// Mahnung-Briefe (27.09.2026): gleich behandelt. Die rm-Texte liegen inzwischen vor (Prüfung
// 29.11.2026), sind aber wie die vier oben noch nicht rechtlich gegengelesen.
const BRIEF_DEUTSCH_BEI_RM = ['workReference', 'dismissalObjection', 'debtObjection', 'deathNotice', 'paymentReminder', 'claimDispute', 'installmentRequest'];
// Übersetzer für den BRIEF (nicht die Ansicht). `geladen` nur für Unit-Tests.
export function briefUebersetzer({ lang, anrede, selected, t, geladen }) {
  if (lang !== 'rm' || !BRIEF_DEUTSCH_BEI_RM.includes(selected)) return t;
  return (geladen ? deutschT(anrede, geladen) : deutschT(anrede)) || t;
}

// ─── Lebensereignis-Briefe: Hinweise und Angaben (26.09.2026) ───
// Die Hinweise stehen VOR dem Formular: bei Rechtsvorschlag und Todesfall ist die Frist
// bzw. die Erbschafts-Falle wichtiger als der Brief selbst. Blau wie alle Fristen und Hinweise (Farbrollen Fassung 9, 05.11.2026).
// Deploy-Gate 27.09.2026 (a11y): `id` + `tabIndex: -1` — Ziel des Fokus beim Sprung aus einem
// Ablauf; die fett gesetzten Zeilen (Fristen) werden bei jeder Änderung höflich vorgelesen.
const hinweisBox = (palette, title, zeilen, icon = 'info') => React.createElement('div', {
  role: 'note', id: 'brief-hinweis', tabIndex: -1,
  style: {
    padding: '16px 16px', background: palette.sky + '18', border: '1px solid ' + palette.sky,
    borderRadius: radius.lg, marginBottom: space.md,
  },
},
  React.createElement('div', {
    style: { fontWeight: weight.semi, fontSize: textTokens.body, color: palette.skyDeep, marginBottom: space.xs },
  }, hinweisZeichen(icon), title),
  zeilen.filter(Boolean).map((z, i) => React.createElement('p', {
    key: i,
    style: { fontSize: textTokens.sm, color: palette.text, lineHeight: leading.normal, margin: i ? space.xs + 'px 0 0' : 0, fontWeight: z.stark ? weight.semi : undefined },
  }, z.text || z)),
  React.createElement('div', { role: 'status', 'aria-live': 'polite', style: visuallyHiddenStyle },
    zeilen.filter((z) => z && z.stark).map((z) => z.text).join(' ')),
);

function lebensereignisHinweis(selected, a, palette, t, data) {
  if (selected === 'debtObjection') {
    const k = 'briefe.debtObjection.frist.';
    const frist = rechtsvorschlagFrist(a.zustelldatum);
    const datum = frist
      ? { text: t(istVorbei(frist) ? k + 'vorbei' : k + 'datum', { date: formatDE(frist) }), stark: true }
      : t(k + 'ohne');
    return hinweisBox(palette, t(k + 'title'), [t(k + 'text'), datum, t(k + 'muendlich'), t(k + 'post'), t(k + 'sprache')], 'calendar');
  }
  if (selected === 'dismissalObjection') {
    const k = 'briefe.dismissalObjection.frist.';
    const klage = klageFrist336b(a.ende);
    return hinweisBox(palette, t(k + 'title'), [
      t(k + 'einsprache'),
      // Deploy-Gate 27.09.2026 (Fach-Prüfer): ein vergangenes Ende wird nicht mehr als
      // «spätestens an diesem Tag» angezeigt, sondern als «möglicherweise zu spät».
      a.ende && klage ? { text: t(k + (istVorbei(a.ende) ? 'einspracheVorbei' : 'einspracheDatum'), { date: formatDE(a.ende) }), stark: true } : null,
      t(k + 'klage'),
      klage ? { text: t(k + (istVorbei(klage) ? 'klageVorbei' : 'klageDatum'), { date: formatDE(klage) }), stark: true } : null,
      // Nachprüfung 27.09.2026 (Fach + Recht): Einsprache verpasst, Klagefrist läuft noch → das
      // Klage-Datum darf keinen Weg vortäuschen, den es ohne Einsprache nicht gibt (OR 336b Abs. 1).
      a.ende && klage && istVorbei(a.ende) && !istVorbei(klage) ? { text: t(k + 'klageNurMitEinsprache'), stark: true } : null,
      t(k + 'fristlos'),
      t(k + 'beratung'),
    ], 'calendar');
  }
  if (selected === 'deathNotice') {
    const k = 'briefe.deathNotice.erbe.';
    return hinweisBox(palette, t(k + 'title'), [t(k + 'text'), { text: t(k + 'brief'), stark: true }, t(k + 'miete')]);
  }
  // Mahnung (27.09.2026): die Anerkennungs-Falle steht VOR dem Ratengesuch (OR Art. 135 Ziff. 1),
  // und beim Bestreiten der Hinweis, dass ein Zahlungsbefehl einen anderen Weg braucht.
  if (selected === 'installmentRequest') {
    const k = 'briefe.installmentRequest.hinweis.';
    return hinweisBox(palette, t(k + 'title'), [{ text: t(k + 'anerkennung'), stark: true }, t(k + 'budget')]);
  }
  if (selected === 'claimDispute') {
    const k = 'briefe.claimDispute.hinweis.';
    return hinweisBox(palette, t(k + 'title'), [t(k + 'text'), { text: t(k + 'zahlungsbefehl'), stark: true }]);
  }
  if (selected === 'paymentReminder') {
    const k = 'briefe.paymentReminder.hinweis.';
    return hinweisBox(palette, t(k + 'title'), [t(k + 'text')]);
  }
  // Gruppe B L1 (11.11.2026): Zustimmung zur Kündigung der Familienwohnung, eigenhändig und eingeschrieben.
  if (selected === 'leaseTermination') {
    const k = 'briefe.leaseTermination.hinweis.';
    return hinweisBox(palette, t(k + 'title'), [brauchtZustimmungFamilienwohnung(data) && { text: t(k + 'zustimmung'), stark: true }, t(k + 'form')]);
  }
  // Gruppe B L2/L3 (11.11.2026): Frist mit Jahr, nach dem Stichtag das nächste Jahr; Anmeldung und Ausstände zuerst.
  if (selected === 'insuranceSwitch') {
    const k = 'briefe.insuranceSwitch.hinweis.';
    const tm = kvgKuendigungsTermin(heuteIso());
    const p = { jahr: tm.jahr, frist: formatDE(tm.frist), verpasstJahr: tm.verpasstJahr, verpasstFrist: formatDE(tm.verpasstFrist) };
    return hinweisBox(palette, t(k + 'title'), [
      { text: t(tm.nachFrist ? k + 'nachFrist' : k + 'frist', p), stark: true },
      zeigeSemesterHinweis(heuteIso()) && t(k + 'semester'), t(k + 'anmelden'), t(k + 'ausstaende'),
    ], 'calendar');
  }
  if (selected === 'taxExtension') {
    return hinweisBox(palette, t('briefe.taxExtension.hinweis.title'), [t('briefe.taxExtension.hinweis.text')]);
  }
  if (selected === 'workReference') {
    return hinweisBox(palette, t('briefe.workReference.title'), [t('briefe.workReference.hinweis')]);
  }
  return null;
}

// Angaben-Formular aus BRIEF_ANGABEN — dieselbe Liste, aus der der Generator liest.
function angabenFormular(selected, roh, setRoh, palette, t, isMobile) {
  const felder = BRIEF_ANGABEN[selected];
  if (!felder) return null;
  const a = leseAngaben(selected, roh);
  const set = (key, v) => setRoh(r => ({ ...r, [key]: v }));
  const base = (f) => `briefe.${selected}.felder.${f.key}`;
  const labelStil = { display: 'block', fontSize: textTokens.sm, color: palette.text, fontWeight: weight.medium, marginBottom: space.xs };
  const inputStil = {
    width: '100%', boxSizing: 'border-box', padding: '12px 12px', borderRadius: radius.md,
    border: '1px solid ' + palette.feldrand, background: palette.surface, color: palette.text,
    fontSize: textTokens.sm, fontFamily: 'inherit',
  };
  const zeile = { display: 'flex', alignItems: 'center', gap: '12px', fontSize: textTokens.sm, cursor: 'pointer', color: palette.text, ...(isMobile ? { minHeight: '44px' } : {}) };
  const sichtbar = felder.filter(f => feldSichtbar(f, a));
  return React.createElement('div', {
    style: { padding: '16px 16px', background: palette.up, border: '1px solid ' + palette.border, borderRadius: radius.lg, marginBottom: space.md },
  },
    React.createElement('div', { style: { fontWeight: weight.semi, fontSize: textTokens.body, color: palette.text, marginBottom: space.xs } }, t('briefe.angaben.title')),
    React.createElement('div', { style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal, marginBottom: space.sm } }, t('briefe.angaben.intro')),
    React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: space.md } },
      sichtbar.map(f => {
        const id = `brief-${selected}-${f.key}`;
        const hilfeKey = base(f) + '.hilfe';
        const hilfe = t(hilfeKey) !== hilfeKey ? React.createElement('div', { id: id + '-hilfe', style: { fontSize: textTokens.xs, color: palette.mid, lineHeight: leading.normal, marginTop: space.xs } }, t(hilfeKey)) : null;
        if (f.type === 'wahl') {
          return React.createElement('fieldset', { key: f.key, style: { border: 'none', padding: 0, margin: 0 } },
            React.createElement('legend', { style: { ...labelStil, padding: 0 } }, t(base(f) + '.label')),
            React.createElement('div', { style: { display: 'flex', flexDirection: 'column', gap: '8px' } },
              f.optionen.map(o => React.createElement('label', { key: o, style: zeile },
                React.createElement('input', { type: 'radio', name: id, checked: a[f.key] === o, onChange: () => set(f.key, o), style: { flexShrink: 0 } }),
                React.createElement('span', { style: { color: palette.text } }, t(base(f) + '.' + o))
              ))
            ),
            // Hilfe auch bei Wahlfeldern (Mahnung 27.09.2026: Fristwahl bei Einschreiben).
            hilfe
          );
        }
        if (f.type === 'ja') {
          return React.createElement('label', { key: f.key, style: { ...zeile, alignItems: 'flex-start' } },
            React.createElement('input', { type: 'checkbox', checked: a[f.key], onChange: (e) => set(f.key, e.target.checked), style: { marginTop: '4px', flexShrink: 0 } }),
            React.createElement('span', { style: { color: palette.text } }, t(base(f) + '.label'))
          );
        }
        return React.createElement('div', { key: f.key },
          React.createElement('label', { htmlFor: id, style: labelStil }, t(base(f) + '.label')),
          React.createElement('input', {
            id,
            type: f.type === 'date' ? 'date' : 'text',
            inputMode: f.type === 'betrag' ? 'decimal' : undefined,
            value: roh[f.key] == null ? '' : String(roh[f.key]),
            onChange: (e) => set(f.key, e.target.value),
            'aria-describedby': hilfe ? id + '-hilfe' : undefined,
            autoComplete: 'off',
            style: inputStil,
          }),
          hilfe,
          // Betrag: zeigen, was im Brief steht — eine falsch gelesene Zahl fiele sonst erst
          // beim Betreibungsamt auf (Fach-Prüfer 26.09.2026).
          f.type === 'betrag' && String(roh[f.key] == null ? '' : roh[f.key]).trim() !== '' && React.createElement('div', {
            'aria-live': 'polite',
            style: { fontSize: textTokens.xs, color: a[f.key] > 0 ? palette.text : palette.roseDeep, lineHeight: leading.normal, marginTop: space.xs, fontWeight: weight.medium },
          }, a[f.key] > 0 ? t('briefe.angaben.betragErkannt', { amount: zahl(a[f.key], { stellen: Number.isInteger(a[f.key]) ? 0 : 2 }) }) : t('briefe.angaben.betragUnklar'))
        );
      })
    )
  );
}
// FIX A: getrennte Reminder-Notiz je Weg — wageClaim → Kontrollstelle,
// unpaidWage → Schlichtungsbehörde/Arbeitsgericht (nicht dieselbe Stelle).
const REMINDER_NOTES_KEY = { wageClaim: 'briefe.wageReminder.notesWageClaim', unpaidWage: 'briefe.wageReminder.notesUnpaid' };

// ISO-Datum → TT.MM.JJJJ für die Anzeige in der Beleg-Auswahl.
const fmtDate = (iso) => {
  if (!iso) return '';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso));
  return m ? `${m[3]}.${m[2]}.${m[1]}` : String(iso);
};

const BriefGenerator = ({ palette, t, data, onNavigate, initialTemplate, initialAngaben }) => {
  const isMobile = useIsMobile();
  const [selected, setSelected] = useState(initialTemplate || null);
  const [preview, setPreview] = useState(false);
  // Sichtschutz «Beträge verbergen»: die Vorschau ist das Dokument und zeigt darum echte Beträge
  // (mitEchtenBetraegen). Am Bildschirm liegt sie unscharf, bis man sie antippt — wie die
  // Betragsfelder (tokens.css). Entscheid Stebler Studios 16.11.2026, Auswahl «Unscharf, antippen».
  const [offenFuer, setOffenFuer] = useState(null);
  const vorschauRef = useRef(null);
  // Aufgedeckt gilt nur für diese Vorlage und diesen Sichtschutz: Vorlagenwechsel oder Sichtschutz
  // aus → wieder zu, beim nächsten Einschalten liegt die Vorschau wieder unscharf (a11y-Prüfung 16.11.).
  // Im Rendern abgeleitet, nicht per Effekt zurückgesetzt — sonst stünde sie einen Frame lang offen.
  const sichtschutzAn = betraegeVerborgen();
  const vorschauOffen = offenFuer === selected;
  useEffect(() => { if (!sichtschutzAn) setOffenFuer(null); }, [sichtschutzAn]);
  const [printed, setPrinted] = useState(false);
  // Frist in den Kalender gelegt (ruhige Bestätigung statt Doppel-Anlage).
  // false | 'gespeichert' | 'vorlaeufig' (Beispiel/Ausprobieren: nichts im echten Kalender).
  const vorlaeufig = useVorlaeufig();
  const [reminderAdded, setReminderAdded] = useState(false);
  // Export-Vorschau (K3): vor dem Öffnen zeigen, welche Angaben im Brief stehen.
  const [exportVorschau, setExportVorschau] = useState(false);

  // Um welche Anstellung geht es? Nur nötig, wenn ein Nebenerwerb erfasst ist —
  // sonst bleibt es bei der Hauptanstellung und die Auswahl erscheint gar nicht.
  const [jobKey, setJobKey] = useState('main');

  // Eigene Wahl per Karte schlägt die Vorwahl (Browser-Prüfung 29.11.2026): wer aus dem Umzug kam und
  // die Mietkündigung danach selbst anklickt, bekam sonst weiter die leeren Umzug-Angaben statt des Profils.
  const eigeneWahlRef = useRef(false);
  // Kommt der Aufruf vom Befund („→ nächster Schritt"), ist eine Vorlage vorgewählt.
  useEffect(() => {
    if (initialTemplate) { eigeneWahlRef.current = false; setSelected(initialTemplate); setPreview(false); setPrinted(false); setReminderAdded(false); }
  }, [initialTemplate]);

  // Vorwahl aus einem Ablauf («→ Brief: Rechtsvorschlag erheben»): die Ansicht hat nur eine
  // Spalte, das Formular steht unter der Vorlagen-Liste. Ohne Sprung sah man nur die Liste und
  // merkte nicht, dass der Brief schon offen ist (27.09.2026). Zwei Frames Abstand, weil
  // `handleNavigate` im nächsten Frame noch ganz nach oben scrollt. Eigene Wahl per Karte
  // springt NICHT — dort hat die Person selbst geklickt und sieht, was aufgeht.
  const formAnfangRef = useRef(null);
  // Gruppe B Gestaltung A (11.11.2026): auch die eigene Wahl per Karte springt — auf dem Handy stand das Formular
  // rund 3700 px unter der Liste, und nach dem Antippen geschah sichtbar nichts. Bis dahin sprang nur die Vorwahl.
  const [sprung, setSprung] = useState(0);
  useEffect(() => {
    if (!initialTemplate && !sprung) return undefined;
    let id2;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => {
        const el = formAnfangRef.current;
        if (!el || typeof el.scrollIntoView !== 'function') return;
        let gespeichert = false;
        try { gespeichert = localStorage.getItem('or5_reducemotion') === '1'; } catch { /* Speicher gesperrt → Systemeinstellung */ }
        const reduce = gespeichert || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        // Deploy-Gate 27.09.2026 (a11y): der Fokus folgt dem Sprung — sonst begann ein
        // Screenreader weiter oben bei der Vorlagen-Liste.
        const hinweis = document.getElementById('brief-hinweis') || document.getElementById('brief-form-titel');
        if (hinweis) hinweis.focus({ preventScroll: true });
      });
    });
    return () => { cancelAnimationFrame(id1); if (id2) cancelAnimationFrame(id2); };
  }, [initialTemplate, sprung]);

  // Vorlagenwechsel setzt die Anstellungs-Wahl zurück — sonst trüge ein neuer Brief
  // stillschweigend die Wahl des vorherigen.
  useEffect(() => { setJobKey('main'); }, [selected]);
  // Eingetippte Angaben der Lebensereignis-Briefe — nur im Speicher dieser Ansicht, nie
  // gespeichert. Ein Vorlagenwechsel leert sie (sonst trüge ein neuer Brief alte Nummern).
  const [angaben, setAngaben] = useState(() => (initialTemplate && initialAngaben ? { ...initialAngaben } : {}));
  // Ausnahme: die vorgewählte Vorlage übernimmt, was der Ablauf mitgibt (Zustelldatum aus
  // «Betreibung erhalten», 27.09.2026) — eine Rechnung, ein Datum.
  // Eigene Wahl: was das Profil schon weiss, steht prüfbar im Feld (briefVorbelegung, z. B. Wohnung
  // und Vermieterschaft der Mietkündigung). `data` bewusst NICHT in den Abhängigkeiten: eine
  // Profiländerung im Hintergrund soll Eingetipptes nicht überschreiben.
  useEffect(() => {
    setAngaben(selected && !eigeneWahlRef.current && selected === initialTemplate && initialAngaben ? { ...briefVorbelegung(selected, data), ...initialAngaben } : briefVorbelegung(selected, data));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, initialTemplate, initialAngaben]);
  // Für den Reklamationsbrief: vom Nutzer gewählte Belege (kein Auto-Raten).
  const [belegIds, setBelegIds] = useState([]);
  // Geführter „was stimmt nicht"-Schritt: gewählte Beanstandungsgründe.
  const [reasons, setReasons] = useState([]);
  const REKLAMATION_GRUENDE = ['nichtErhalten', 'doppelt', 'falscherBetrag', 'franchiseSelbstbehalt', 'nichtGedeckt', 'falschePerson'];

  const i18n = useContext(I18nContext);
  const briefDeutsch = i18n?.lang === 'rm' && BRIEF_DEUTSCH_BEI_RM.includes(selected);
  const tBrief = briefUebersetzer({ lang: i18n?.lang, anrede: i18n?.anrede, selected, t });

  const templates = getLetterTemplates(t, data);
  const selectedTmpl = templates.find(tmpl => tmpl.key === selected);

  const jobOptions = getJobOptions(data);
  const kkBelege = Array.isArray(data?.versicherungen?.kkBelege) ? data.versicherungen.kkBelege : [];
  const reklamationBelege = selected === 'kkReklamation' ? kkBelege.filter(b => belegIds.includes(b.id)) : [];

  const handlePrint = () => {
    // `briefCanRender`: eine ruhende Vorlage (WAGECLAIM_BEREIT=false) wird nicht gedruckt,
    // auch nicht über einen Deep-Link auf `selected` (Predeploy-Runde 8, dritte Prüfung).
    if (!selected || !briefCanRender(selected)) return;
    const html = generateLetter(selected, data, tBrief, { belege: reklamationBelege, reasons, job: jobKey, angaben });
    openPrintWindow(html);
    // Loop-Closure: nach dem Drucken ruhig zum Ablegen im Lebensordner führen
    setPrinted(true);
  };

  // Frist-Datum des gewählten Brieftyps (nur Lohn-Briefe) — dieselbe Quelle wie im Brieftext.
  const frist = FRIST_TEMPLATES.includes(selected) ? getFristInfo(selected) : null;

  const handleAddReminder = () => {
    if (!frist) return;
    const ergebnis = erinnerungSichern({
      title: t('briefe.' + selected + '.reminderTitle'),
      dueDate: frist.iso,
      category: 'work',
      recurrence: 'once',
      notes: t(REMINDER_NOTES_KEY[selected]),
    }, vorlaeufig);
    if (ergebnis) setReminderAdded(ergebnis);
  };

  // Vorschau nur für Vorlagen, die auch angeboten werden dürfen — sonst rendert ein
  // Deep-Link auf 'wageClaim' den ruhenden Anschuldigungsbrief (Predeploy-Runde 8, dritte Prüfung).
  const previewHtml = (selected && briefCanRender(selected)) ? generateLetter(selected, data, tBrief, { belege: reklamationBelege, reasons, job: jobKey, angaben }) : '';

  return React.createElement('div', {
    style: { maxWidth: '720px', margin: '0 auto' }
  },
    // Ein Weg zurück: die Brotkrume (Entscheid 25.09.2026) statt eines eigenen Zurück-Knopfs.
    React.createElement(Brotkrume, { palette, t, view: 'briefe', onNavigate }),

    // Title
    React.createElement(PageTitle, { palette, icon: React.createElement(Icon, { name: 'document', size: 22 }), style: { marginBottom: space.md + 'px' } }, t('briefe.title')),

    React.createElement('p', {
      style: { fontSize: textTokens.sm, color: palette.mid, marginBottom: '24px', lineHeight: '1.6' }
    }, t('briefe.intro')),

    // Template cards
    React.createElement('div', {
      style: { display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }
    },
      templates.map(tmpl => React.createElement('button', {
        key: tmpl.key,
        // Klick auf die schon gewählte Vorlage: nur hinspringen, nichts zurücksetzen.
        // Sonst überschreibt die Profil-Vorbelegung Eingetipptes (z. B. die alte
        // Wohnung in der Mietkündigung) — Befund Vortor 06.12.2026.
        onClick: () => { if (tmpl.key === selected) { setSprung((n) => n + 1); return; } eigeneWahlRef.current = true; setSelected(tmpl.key); setAngaben(briefVorbelegung(tmpl.key, data)); setPreview(false); setPrinted(false); setBelegIds([]); setReasons([]); setReminderAdded(false); setExportVorschau(false); setSprung((n) => n + 1); },
        'aria-pressed': selected === tmpl.key,
        style: {
          padding: '16px 16px', background: selected === tmpl.key ? palette.up : palette.surface,
          // Fassung 9: gewählt in Sand (Auswahl), nicht mehr Salbei; Rundung KNOPF_RADIUS.
          border: '1px solid ' + (selected === tmpl.key ? palette.sand : palette.border),
          borderRadius: KNOPF_RADIUS, cursor: 'pointer', textAlign: 'left',
          // Buttons erben color NICHT (UA-Reset auf schwarz) → im Dark Mode war der
          // Vorlagen-Titel unlesbar schwarz. Explizit auf palette.text setzen.
          color: palette.text,
          display: 'flex', alignItems: 'flex-start', gap: '12px',
          transition: `border-color ${duration.normal}ms ${ease}`,
        }
      },
        React.createElement(Icon, { name: tmpl.icon, size: 20, color: selected === tmpl.key ? palette.sandDeep : palette.mid }),
        React.createElement('div', null,
          React.createElement('div', {
            style: { fontWeight: weight.semi, fontSize: textTokens.body, marginBottom: space.xs }
          }, tmpl.title),
          React.createElement('div', {
            style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal }
          }, tmpl.description),
          tmpl.legalRef && React.createElement('div', {
            style: { fontSize: textTokens.xs, color: palette.soft, marginTop: space.xs }
          }, tmpl.legalRef)
        )
      ))
    ),

    // Sprungziel für die Vorwahl aus einem Ablauf (siehe `formAnfangRef`). Der Abstand zur
    // klebenden Kopfzeile kommt aus tokens.css (wie in Lebenssituationen).
    React.createElement('div', { ref: formAnfangRef, 'aria-hidden': 'true', style: { scrollMarginTop: 'var(--mp-sprungabstand)' } }),
    // Gestaltung A: über dem Formular steht, zu welchem Brief es gehört — Sprungziel für den Fokus.
    selected && React.createElement('h3', {
      id: 'brief-form-titel', tabIndex: -1,
      style: { fontSize: textTokens.lg, fontWeight: weight.semi, color: palette.text, margin: '0 0 ' + space.sm + 'px', outline: 'none' },
    }, t('briefe.formTitel', { name: (templates.find((x) => x.key === selected) || {}).title || '' })),

    // Anstellungs-Auswahl — erscheint NUR, wenn wirklich ein Nebenerwerb erfasst ist.
    // Wer einen Job hat, sieht hier nichts: kein Klick für die Mehrheit. Die Wahl steuert
    // Empfänger UND Zahlen, damit ein Brief über den Nebenjob nie den Hauptlohn nennt.
    JOB_TEMPLATES.includes(selected) && jobOptions.length > 1 && React.createElement('div', {
      style: {
        padding: '16px 16px', background: palette.up, border: '1px solid ' + palette.border,
        borderRadius: radius.lg, marginBottom: space.md,
      }
    },
      React.createElement('div', {
        style: { fontWeight: weight.semi, fontSize: textTokens.body, color: palette.text, marginBottom: space.xs }
      }, t('briefe.jobPicker.title')),
      React.createElement('div', {
        style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal, marginBottom: space.sm }
      }, t('briefe.jobPicker.intro')),
      React.createElement('div', {
        style: { display: 'flex', flexDirection: 'column', gap: '8px' }
      },
        jobOptions.map(o => React.createElement('label', {
          key: o.key,
          style: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: textTokens.sm, cursor: 'pointer', color: palette.text, ...(isMobile ? { minHeight: '44px' } : {}) }
        },
          React.createElement('input', {
            type: 'radio',
            name: 'brief-job',
            checked: jobKey === o.key,
            onChange: () => setJobKey(o.key),
            style: { flexShrink: 0 },
          }),
          React.createElement('span', { style: { color: palette.text } },
            t('briefe.jobPicker.' + o.key) + (o.employer ? ' — ' + o.employer : ''))
        ))
      )
    ),

    // Lebensereignis-Briefe: erst der Hinweis (Frist / Erbschaft), dann die Angaben.
    selected && lebensereignisHinweis(selected, leseAngaben(selected, angaben), palette, t, data),
    briefDeutsch && React.createElement('p', {
      style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal, margin: '0 0 ' + space.md + 'px' },
    }, t('briefe.angaben.rmDeutsch')),
    selected && angabenFormular(selected, angaben, setAngaben, palette, t, isMobile),

    // Grund-Auswahl — geführter „was stimmt nicht"-Schritt: die gewählten Gründe
    // werden im Brief als klare Beanstandung ausformuliert (statt Platzhalter).
    selected === 'kkReklamation' && React.createElement('div', {
      style: {
        padding: '16px 16px', background: palette.up, border: '1px solid ' + palette.border,
        borderRadius: radius.lg, marginBottom: space.md,
      }
    },
      React.createElement('div', {
        style: { fontWeight: weight.semi, fontSize: textTokens.body, marginBottom: space.xs }
      }, t('briefe.kkReasonPicker.title')),
      React.createElement('div', {
        style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal, marginBottom: space.sm }
      }, t('briefe.kkReasonPicker.intro')),
      React.createElement('div', {
        style: { display: 'flex', flexDirection: 'column', gap: '8px' }
      },
        REKLAMATION_GRUENDE.map(g => React.createElement('label', {
          key: g,
          style: { display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: textTokens.sm, cursor: 'pointer', color: palette.text, ...(isMobile ? { minHeight: '44px', alignItems: 'center' } : {}) }
        },
          React.createElement('input', {
            type: 'checkbox',
            checked: reasons.includes(g),
            onChange: () => setReasons(rs => rs.includes(g) ? rs.filter(x => x !== g) : [...rs, g]),
            style: { marginTop: '4px', flexShrink: 0 },
          }),
          React.createElement('span', null, t('briefe.kkReklamation.reasons.' + g))
        ))
      )
    ),

    // Beleg-Auswahl — nur für den Reklamationsbrief: du wählst die strittigen
    // Belege, Datum + Betrag fliessen in den Brief (Fallback: leeres Gerüst).
    selected === 'kkReklamation' && React.createElement('div', {
      style: {
        padding: '16px 16px', background: palette.up, border: '1px solid ' + palette.border,
        borderRadius: radius.lg, marginBottom: space.md,
      }
    },
      React.createElement('div', {
        style: { fontWeight: weight.semi, fontSize: textTokens.body, marginBottom: space.xs }
      }, t('briefe.kkBelegPicker.title')),
      React.createElement('div', {
        style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal, marginBottom: space.sm }
      }, t('briefe.kkBelegPicker.intro')),
      kkBelege.length === 0
        ? React.createElement('div', {
            style: { fontSize: textTokens.sm, color: palette.mid, fontStyle: 'italic' }
          }, t('briefe.kkBelegPicker.empty'))
        : React.createElement('div', {
            style: { display: 'flex', flexDirection: 'column', gap: '8px' }
          },
            kkBelege.map(b => React.createElement('label', {
              key: b.id,
              style: { display: 'flex', alignItems: 'center', gap: '12px', fontSize: textTokens.sm, cursor: 'pointer', ...(isMobile ? { minHeight: '44px' } : {}) }
            },
              React.createElement('input', {
                type: 'checkbox',
                checked: belegIds.includes(b.id),
                onChange: () => setBelegIds(ids => ids.includes(b.id) ? ids.filter(x => x !== b.id) : [...ids, b.id]),
              }),
              React.createElement('span', null,
                (fmtDate(b.datum) || t('briefe.kkBelegPicker.undated')) + ' · ' + (isFinite(Number(b.betrag)) ? betrag(Number(b.betrag), { hoechstens: 2 }) : String(b.betrag)))
            ))
          )
    ),

    // Data status + Disclaimer.
    // Der Disclaimer stand bis Predeploy-Runde 8 NUR im Brief selbst (`legal-note`) — und
    // wurde damit mitgedruckt, landete also beim Empfänger statt bei der Nutzerin. Jetzt
    // ist die `legal-note` `.no-print` (Bildschirm ja, Couvert nein), und der Hinweis steht
    // hier, wo er hingehört: bei der Person, die den Brief verantwortet.
    selected && React.createElement('div', {
      style: {
        padding: '12px 16px', background: palette.up, borderRadius: radius.md,
        fontSize: textTokens.sm, color: palette.mid, lineHeight: '1.6',
        marginBottom: space.md,
      }
    },
      React.createElement('div', null, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('briefe.dataNote'))),
      React.createElement('div', { style: { marginTop: space.xs } }, t('briefe.disclaimer'))
    ),

    // Actions
    selected && React.createElement('div', {
      style: { display: 'flex', gap: space.sm, marginBottom: space.md }
    },
      React.createElement('button', {
        onClick: () => setPreview(!preview),
        style: knopfStil(palette, 'neben'),
      }, preview ? t('briefe.hidePreview') : t('briefe.showPreview')),
      React.createElement(PrimaryButton, { palette, onClick: () => { if (selected && briefCanRender(selected)) setExportVorschau(true); }, icon: React.createElement(Icon, { name: 'drucker', size: 16 }) }, t('briefe.printLetter'))
    ),
    selected && exportVorschau && React.createElement('div', { style: { marginBottom: space.md } },
      React.createElement(ExportVorschau, {
        palette, t, art: 'brief',
        quelle: { data, templateKey: selected, belegeCount: reklamationBelege.length, job: jobKey, angabenEingetippt: angabenEingetippt(selected, angaben) },
        onWeiter: () => { setExportVorschau(false); handlePrint(); },
        onZurueck: () => setExportVorschau(false),
      })
    ),

    // Frist → Kalender: den berechneten Rückmelde-Termin ruhig in den Kalender legen.
    frist && React.createElement('div', {
      style: {
        padding: '16px 16px', background: palette.up, border: '1px solid ' + palette.border,
        borderRadius: radius.lg, marginBottom: space.md,
        display: 'flex', flexDirection: 'column', gap: space.sm,
      }
    },
      React.createElement('div', {
        style: { display: 'flex', alignItems: 'flex-start', gap: '12px' }
      },
        // F9-A14 Schritt 2: die Rückmelde-Frist als Kalenderblatt statt Kalender-Symbol.
        React.createElement(Kalenderblatt, {
          iso: frist.iso, palette, klein: true, vorbei: istVorbei(frist.iso),
          locale: (() => { const l = t('calendar.locale'); return typeof l === 'string' ? l : 'de-CH'; })(),
          thema: { bereich: 'arbeit', icon: 'lebenslauf' },
        }),
        React.createElement('div', null,
          React.createElement('div', {
            style: { fontWeight: weight.semi, fontSize: textTokens.body, marginBottom: space.xs, color: palette.text }
          }, t('briefe.wageReminder.title')),
          React.createElement('div', {
            style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal }
          }, t('briefe.wageReminder.text', { frist: frist.display, days: String(frist.days) }))
        )
      ),
      reminderAdded
        ? React.createElement('div', {
            style: { alignSelf: 'flex-start', fontSize: textTokens.sm, fontWeight: weight.medium, color: palette.sageDeep, display: 'flex', alignItems: 'center', gap: '8px' }
          }, hinweisZeichen('check'), t(reminderAdded === 'vorlaeufig' ? 'common.savedTemporary' : 'briefe.wageReminder.added'))
        : React.createElement('button', {
            onClick: handleAddReminder,
            style: { ...knopfStil(palette, 'neben'), alignSelf: 'flex-start' },
          }, t('briefe.wageReminder.cta'))
    ),

    // Loop-Closure: nach dem Drucken ruhig zum Ablegen im Lebensordner führen
    printed && React.createElement('div', {
      style: {
        padding: '16px 16px', background: palette.sage + '14',
        border: '1px solid ' + palette.sage + '44', borderRadius: radius.lg,
        marginBottom: space.md, display: 'flex', flexDirection: 'column', gap: space.sm,
      }
    },
      React.createElement('div', {
        style: { display: 'flex', alignItems: 'flex-start', gap: '12px' }
      },
        React.createElement(Icon, { name: 'document', size: 18, color: palette.sage }),
        React.createElement('div', null,
          React.createElement('div', {
            style: { fontWeight: weight.semi, fontSize: textTokens.body, marginBottom: space.xs }
          }, t('briefe.afterPrint.title')),
          React.createElement('div', {
            style: { fontSize: textTokens.sm, color: palette.mid, lineHeight: leading.normal }
          }, t('briefe.afterPrint.text'))
        )
      ),
      React.createElement('button', {
        onClick: () => onNavigate('tresor', undefined, selectedTmpl?.chapter || 'all'),
        // Fassung 9 (S10): führt nur zur Dokumentenablage → Link. Wortlaut bleibt.
        style: { ...linkStil(palette), alignSelf: 'flex-start', minHeight: '44px', fontSize: textTokens.sm },
      }, t('briefe.afterPrint.toTresor'))
    ),

    // Preview
    preview && previewHtml && (() => {
      const verdeckt = sichtschutzAn && !vorschauOffen;
      return React.createElement('div', {
        style: {
          position: 'relative',
          border: '1px solid ' + palette.border, borderRadius: radius.sm,
          overflow: 'hidden', background: '#fff',
        }
      },
        React.createElement('iframe', {
          srcDoc: previewHtml,
          // Leeres sandbox: kein Skript, kein Formular, eigene Herkunft. Der Brief ist reines
          // HTML aus Nutzereingaben; so kann eingetipptes Markup in der Vorschau nichts ausführen
          // und nicht auf den Speicher der App zugreifen (Predeploy-Ampel 02.11., «Kann»).
          sandbox: '',
          style: { width: '100%', height: '700px', border: 'none', filter: verdeckt ? 'blur(6px)' : 'none' },
          title: t('backup.letterPreview'),
          'aria-hidden': verdeckt || undefined, tabIndex: verdeckt ? -1 : undefined, ref: vorschauRef,
        }),
        // Die Fläche nimmt jedes Antippen an; fokussierbar ist nur der Knopf in der Mitte — so bleibt
        // sein Fokusring (tokens.css, outline-offset 2px) innerhalb des Rahmens sichtbar (WCAG 2.4.7).
        // Danach geht der Fokus in die Vorschau, statt auf <body> zu fallen.
        verdeckt && (() => {
          const aufdecken = () => { setOffenFuer(selected); requestAnimationFrame(() => vorschauRef.current?.focus()); };
          return React.createElement('div', {
            onClick: aufdecken,
            style: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' },
          }, React.createElement('button', {
            type: 'button', onClick: (e) => { e.stopPropagation(); aufdecken(); },
            style: { minHeight: '44px', padding: '10px 16px', background: palette.surface, color: palette.text, border: '1px solid ' + palette.border, borderRadius: KNOPF_RADIUS, cursor: 'pointer', fontSize: textTokens.body, fontWeight: weight.semi },
          }, t('backup.letterPreviewZeigen')));
        })()
      );
    })(),
  );
};

export default BriefGenerator;
