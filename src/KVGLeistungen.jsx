import React, { useState } from 'react';
import { RechnerForm, Einzelwahl } from './components/RechnerForm.jsx';
import { hinweisZeichen, erledigtZeichen, aufklappZeichen } from './IconSystem.jsx';
import { ExternerLink, visuallyHiddenStyle } from './components/ExternerLink.jsx';
import { text, weight, space, radius, leading } from './config/tokens.js';
import { KVG_KATALOG, KVG_CATEGORIES, VORSORGE_EMPFEHLUNGEN, KVG_DETAILS, VORSORGE_INTERVAL_MONATE, MAMMO_KANTONE_OHNE_PROGRAMM, MAMMO_GEO_STAND, MAMMO_GEO_URL, FRANCHISE_STUFEN, FRANCHISE_KINDER, SELBSTBEHALT_MAX, SELBSTBEHALT_MAX_KINDER, berechneFranchise, berechneArztrechnung, TAXPUNKTWERT, KVG_DATA_VERSION, TAXPUNKTWERT_DATA_VERSION, TAXPUNKTWERT_UNBELEGT_2026, TAXPUNKTWERT_QUELLEN, taxpunktwertFuer } from './data/kvgLeistungen.js';
import { erinnerungSichern, loadReminders } from './utils/reminders.js';
import { useVorlaeufig } from './hooks/vorlaeufigContext.js';
import { loadVorsorgeDates, saveVorsorgeDate } from './utils/vorsorge.js';
import { renderSource } from './utils/renderSource.js';
import { getCantonName } from './config/cantonalData.js';
import { GlossarText } from './GlossarBegriff.jsx';
import { StatusForm } from './components/StatusForm.jsx';
import { inDays } from './utils/helpers.js';
import { betrag } from './utils/geld.js';
import { AblaufLink } from './AblaufSchale.jsx';
import { ErklaerseiteLink } from './components/ErklaerseiteLink.jsx';
import { istBelegUebernehmbar } from './utils/offenePosten.js';
import { heuteIso } from './utils/fristen.js';
import { belegeImJahr } from './data/franchiseTacho.js';
import { FranchiseAblesung, naechsteVorsorge } from './bereiche/notfall/notfall.js';
import { bereichTextColor } from './data/bereichSchrift.js';
import { DARK_PALETTE } from './config/constants.js';
import { knopfStil, linkStil, auswahlStil } from './components/PrimaryButton.jsx';
import { Kalenderblatt } from './components/Kalenderblatt.jsx';
import { ansichtName } from './config/ansichtenRegister.js';
import { useRueckgaengig, wiederEinsetzen, nochEntfernt } from './hooks/useRueckgaengig.js';
import { RueckgaengigMeldung } from './components/RueckgaengigMeldung.jsx';

// Status-Punkt-Farben (Granit-Palette). „excluded" (nicht gedeckt) ist bewusst
// neutral-grau — es ist Information, kein Alarm (dignity-first, Faden 3-II/2).
const STATUS_COLORS = (palette) => ({
  covered: palette.sage || '#5a7a5a',
  limited: palette.gold || '#c47a20',
  excluded: palette.soft || '#9a978f',
});

// Ruhiges Status-Signal: feiner Punkt + Wort statt lauter Pille (Faden 3-II/2,
// Layout-Schritt 2/3). Das Wort steht zurückhaltend in Sekundärfarbe.
// Im Farbenblind-Modus (palette.colorBlind) trägt der Punkt zusätzlich eine
// unterscheidbare FORM (voll / Ring-mit-Kern / hohl) — Bedeutung nie nur über Farbe.
const StatusBadge = ({ status, label, palette }) => {
  const colors = STATUS_COLORS(palette);
  const dot = colors[status] || palette.mid;
  const marker = palette.colorBlind
    ? React.createElement(StatusForm, {
        form: status === 'covered' ? 'voll' : status === 'limited' ? 'kern' : 'hohl',
        color: dot,
      })
    : React.createElement('span', {
        style: { width: '7px', height: '7px', borderRadius: '50%', background: dot, flexShrink: 0 }
      });
  return React.createElement('div', {
    style: { display: 'flex', alignItems: 'center', gap: '8px', whiteSpace: 'nowrap' }
  },
    marker,
    React.createElement('span', {
      style: { fontSize: text.xs, color: palette.mid }
    }, label)
  );
};

// ─── Katalog Tab ───────────────────────────────────────────
// Eine Katalog-Zeile (Faden 3-II/1c): kein Box-pro-Eintrag mehr, sondern ruhiger
// Lese-Rhythmus — Raum + feine Trennlinie. Status rechts, Inhalt links.
const KatalogRow = ({ palette, t, item, isLast, canton }) => {
  // Faden 3-II/3 (Layout 3/3): die reiche WHO/EU-Empfehlung startet eingeklappt;
  // nur auf Wunsch öffnen (Info-Button-Prinzip, ruhige Grunddichte).
  const [open, setOpen] = React.useState(false);
  const emp = VORSORGE_EMPFEHLUNGEN[item.key];
  const sources = emp ? [emp.who && 'WHO', emp.eu && 'EU'].filter(Boolean).join(' · ') : '';
  const detailCount = KVG_DETAILS[item.key];
  const expandable = !!emp || !!detailCount;
  // Faden 3-II/2: opt-in persönlicher Intervall-Abgleich (nur für Screenings mit
  // belegbarem Monats-Intervall). Druckfrei, lokal, nie aggressiver als das Intervall.
  const recMonths = VORSORGE_INTERVAL_MONATE[item.key];
  // Beispiel/Ausprobieren: weder das echte Datum zeigen noch es überschreiben (speicherImBeispiel.test.js).
  const vorlaeufig = useVorlaeufig();
  const [lastVisit, setLastVisit] = React.useState(() => recMonths ? (loadVorsorgeDates(vorlaeufig)[item.key] || '') : '');
  // null | 'gespeichert' | 'vorlaeufig' (Beispiel/Ausprobieren: nichts im echten Kalender).
  const [reminderSaved, setReminderSaved] = React.useState(null);

  return React.createElement('div', {
    style: {
      padding: '16px 0',
      borderBottom: isLast ? 'none' : '1px solid ' + palette.border,
    }
  },
    React.createElement('div', {
      style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }
    },
      React.createElement('div', { style: { flex: 1 } },
        React.createElement('div', {
          style: { fontSize: text.sm, fontWeight: weight.semi, marginBottom: '2px' }
        }, t('kvg.' + item.key)),
        React.createElement('div', {
          style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal }
        }, t('kvg.' + item.key + 'Note')),
        item.intervalKey && React.createElement('div', {
          style: { fontSize: text.xs, color: palette.skyDeep, marginTop: '4px', fontWeight: weight.medium }
        }, hinweisZeichen(), t('kvg.' + item.intervalKey)),
        // Faden 3-II: einklappbarer Detail-Block — entweder die WHO/EU-Empfehlung
        // (Screenings) oder „Was genau gedeckt ist" (z. B. Schwangerschaft, Impfungen).
        expandable && React.createElement('div', {
          style: { marginTop: '8px', paddingTop: '8px', borderTop: '1px solid ' + palette.border }
        },
          React.createElement('button', {
            type: 'button',
            onClick: () => setOpen(!open),
            'aria-expanded': open,
            style: { ...knopfStil(palette, 'leise'), fontSize: text.xs, fontWeight: weight.medium, textAlign: 'left' }
          }, React.createElement('span', { 'aria-hidden': 'true' }, aufklappZeichen(open)), (emp
            ? (open ? t('kvg.empfehlungHide') : t('kvg.empfehlungShow', { sources }))
            : (open ? t('kvg.detailHide') : t('kvg.detailShow')))),
          // Screening-Empfehlung (WHO/EU)
          open && emp && React.createElement('div', {
            style: { fontSize: text.xs, color: palette.mid, marginTop: '8px', lineHeight: leading.normal }
          },
            emp.who && React.createElement('div', null,
              React.createElement('span', { style: { fontWeight: weight.semi } }, 'WHO: '),
              t('kvg.' + item.key + 'Who')
            ),
            emp.eu && React.createElement('div', null,
              React.createElement('span', { style: { fontWeight: weight.semi } }, 'EU: '),
              t('kvg.' + item.key + 'Eu')
            ),
            React.createElement('div', { style: { marginTop: '4px' } }, t('kvg.' + item.key + 'Synthese')),
            React.createElement('div', {
              style: { color: palette.soft, marginTop: '2px' }
            }, t('kvg.' + item.key + 'Quelle')),
            // Faden 3-II/4: dezentes Evidenz-Label — das empfohlene Intervall ist evidenzbasiert.
            React.createElement('div', { style: { marginTop: '4px' } },
              React.createElement('span', {
                style: {
                  fontSize: text.xs, color: palette.sageDeep,
                  border: '1px solid ' + palette.border, borderRadius: radius.full, padding: '1px 8px',
                }
              }, t('kvg.evidenceBased'))
            ),
            // Faden 3-II/2: opt-in persönlicher Abgleich — letzte Untersuchung eintragen,
            // dann ruhig „nächste empfohlene ~MM.JJJJ" + (wenn überfällig) sanfter Hinweis
            // und 1-Klick-Kalendereintrag. Kein Druck, keine Wertung über die Leitlinie hinaus.
            recMonths && React.createElement('div', {
              style: { marginTop: '8px', paddingTop: '8px', borderTop: '1px solid ' + palette.border }
            },
              // Das Feld war unbenannt: sichtbares Label ohne Verbindung, kein
              // aria-label. Die id traegt item.key, weil dieser Block je Leistung
              // einmal gerendert wird — eine feste id waere mehrfach da.
              React.createElement('label', {
                htmlFor: 'kvg-lastvisit-' + item.key,
                style: { display: 'block', color: palette.mid, marginBottom: '4px' }
              }, t('kvg.lastVisitLabel')),
              React.createElement('input', {
                id: 'kvg-lastvisit-' + item.key,
                type: 'date',
                value: lastVisit || '',
                max: inDays(0),
                onChange: (e) => { const v = e.target.value; setLastVisit(v); saveVorsorgeDate(item.key, v, vorlaeufig); setReminderSaved(false); },
                style: {
                  fontSize: text.xs, padding: '4px 8px', border: '1px solid ' + palette.feldrand,
                  borderRadius: radius.full, fontFamily: 'inherit', color: palette.text,
                  background: 'transparent',
                }
              }),
              lastVisit && (() => {
                // Eine Rechnung mit der Arztkoffer-Seite (bereiche/notfall/rechnung.js, Bauplan 18.11.2026).
                const nextIso = naechsteVorsorge(lastVisit, recMonths);
                if (!nextIso) return null;
                const nextStr = nextIso.slice(5, 7) + '.' + nextIso.slice(0, 4);
                const overdue = nextIso <= inDays(0);
                return React.createElement('div', { style: { marginTop: '4px' } },
                  React.createElement('div', { style: { color: palette.mid } }, t('kvg.nextRecommended', { date: nextStr })),
                  overdue && React.createElement('div', { style: { color: palette.mid, marginTop: '4px' } }, t('kvg.overdueHint')),
                  overdue && (reminderSaved
                    ? React.createElement('div', { style: { color: palette.sageDeep || '#4A6657', marginTop: '4px' } }, hinweisZeichen('check'), t(reminderSaved === 'vorlaeufig' ? 'common.savedTemporary' : 'kvg.reminderSaved'))
                    : React.createElement('button', {
                        type: 'button',
                        onClick: () => setReminderSaved(erinnerungSichern({ title: t('kvg.' + item.key), dueDate: inDays(0), category: 'health' }, vorlaeufig)),
                        style: { ...knopfStil(palette, 'neben'), marginTop: '4px', padding: '4px 12px', fontSize: text.xs }
                      }, t('kvg.addToCalendar'))
                  )
                );
              })()
            ),
            // Faden 3-II/3: geografische Programm-Realität — ruhige Orientierung, nur
            // Mammografie. Belegte „ohne Programm"-Liste (datengetrieben) + Live-Link,
            // da sich der Stand ändert. Personalisiert, wenn der Wohnkanton bekannt ist.
            item.key === 'mammografie' && React.createElement('div', {
              style: { marginTop: '8px', paddingTop: '8px', borderTop: '1px solid ' + palette.border }
            },
              React.createElement('div', {
                style: { fontWeight: weight.semi, color: palette.text, marginBottom: '4px' }
              }, t('kvg.mammoGeoTitle')),
              React.createElement('div', { style: { color: palette.mid } }, t('kvg.mammoGeoNote')),
              MAMMO_KANTONE_OHNE_PROGRAMM.includes(canton) && React.createElement('div', {
                style: { marginTop: '4px', color: palette.text, fontWeight: weight.medium }
              }, t('kvg.mammoGeoYourCantonNo', { canton: getCantonName(canton, t) })),
              React.createElement('div', { style: { marginTop: '4px', color: palette.mid } },
                t('kvg.mammoGeoOhne', { stand: MAMMO_GEO_STAND }) + ' ' + MAMMO_KANTONE_OHNE_PROGRAMM.map(c => getCantonName(c, t)).join(', ')),
              React.createElement('div', { style: { marginTop: '2px', color: palette.mid } }, t('kvg.mammoGeoWandel')),
              React.createElement('div', { style: { marginTop: '4px', color: palette.soft } }, t('kvg.mammoGeoTardoc')),
              React.createElement('div', { style: { marginTop: '4px', color: palette.soft } },
                t('kvg.mammoGeoCheck') + ' ',
                React.createElement(ExternerLink, {
                  t, href: MAMMO_GEO_URL,
                  style: linkStil(palette)
                }, t('kvg.mammoGeoLinkLabel'))
              )
            )
          ),
          // „Was genau gedeckt ist" — N belegbare Detail-Zeilen + Quelle
          open && !emp && detailCount && React.createElement('div', {
            style: { fontSize: text.xs, color: palette.mid, marginTop: '8px', lineHeight: leading.normal }
          },
            Array.from({ length: detailCount }, (_, i) =>
              React.createElement('div', { key: i, style: i > 0 ? { marginTop: '4px' } : null },
                t('kvg.' + item.key + 'Detail' + (i + 1)))
            ),
            React.createElement('div', {
              style: { color: palette.soft, marginTop: '4px' }
            }, t('kvg.' + item.key + 'DetailQuelle'))
          )
        )
      ),
      React.createElement('div', { style: { paddingTop: '1px' } },
        React.createElement(StatusBadge, {
          status: item.status,
          label: t('kvg.' + item.status),
          palette,
        })
      )
    )
  );
};

const KatalogTab = ({ palette, t, filterCat, canton }) => {
  // Editoriale Gruppierung: in der „Alle"-Ansicht nach Kategorie mit ruhigen
  // Überschriften als Landmarken; bei aktivem Filter eine einzelne Gruppe ohne
  // Überschrift (der Chip zeigt die Kategorie bereits an).
  const cats = filterCat === 'all' ? KVG_CATEGORIES : [filterCat];
  // Faden 3-II/4: einmalige, einklappbare Evidenz-Notiz („häufiger besser?") — nur
  // dort, wo Vorsorge-Screenings sichtbar sind. Ehrlich: mehr ist nicht besser.
  const [evidenceOpen, setEvidenceOpen] = React.useState(false);
  const showEvidence = filterCat === 'all' || filterCat === 'vorsorge';

  return React.createElement('div', null,
    showEvidence && React.createElement('div', { style: { marginBottom: '4px' } },
      React.createElement('button', {
        type: 'button',
        onClick: () => setEvidenceOpen(!evidenceOpen),
        'aria-expanded': evidenceOpen,
        style: { ...knopfStil(palette, 'leise'), fontSize: text.xs, fontWeight: weight.medium, textAlign: 'left' }
      }, React.createElement('span', { 'aria-hidden': 'true' }, aufklappZeichen(evidenceOpen)), t('kvg.evidenceToggle')),
      evidenceOpen && React.createElement('div', {
        style: { fontSize: text.xs, color: palette.mid, marginTop: '4px', lineHeight: leading.normal }
      },
        React.createElement('div', null, t('kvg.evidenceNote1')),
        React.createElement('div', { style: { marginTop: '4px' } }, t('kvg.evidenceNote2')),
        React.createElement('div', { style: { marginTop: '4px' } }, t('kvg.evidenceNote3')),
        React.createElement('div', { style: { color: palette.soft, marginTop: '4px' } }, t('kvg.evidenceNoteQuelle'))
      )
    ),
    cats.map(cat => {
      const catItems = KVG_KATALOG.filter(i => i.cat === cat);
      if (catItems.length === 0) return null;
      return React.createElement('div', { key: cat },
        filterCat === 'all' && React.createElement('div', {
          style: {
            fontSize: text.xs, fontWeight: weight.semi, color: palette.soft,
            letterSpacing: '0.04em', margin: '24px 0 2px',
          }
        }, t('kvg.cat' + cat.charAt(0).toUpperCase() + cat.slice(1))),
        catItems.map((item, idx) =>
          React.createElement(KatalogRow, {
            key: item.key, palette, t, item, isLast: idx === catItems.length - 1, canton,
          })
        )
      );
    })
  );
};

// ─── Franchise Tab ─────────────────────────────────────────
const FranchiseTab = ({ palette, t, data, onUpdateData, onNavigate, onUebernehmen, form }) => {
  const currentYear = new Date().getFullYear();
  // Kapitel 7, L10 (10.11.2026): Kinder haben eigene Stufen (0–600) und höchstens CHF 350 Selbstbehalt
  // (KVG Art. 64 Abs. 4, KVV Art. 103). Eine gespeicherte Kinderfranchise wird erkannt; ein unbekannter Wert
  // wird nicht mehr still zu 300, sondern genannt.
  const gespeichert = (() => {
    const f = data.versicherungen?.franchise;
    if (f === undefined || f === null || f === '') return { n: 300, kind: false, unbekannt: null };
    const n = Number(String(f).replace(/[^0-9]/g, ''));
    if (FRANCHISE_STUFEN.includes(n)) return { n, kind: false, unbekannt: null };
    if (FRANCHISE_KINDER.includes(n)) return { n, kind: true, unbekannt: null };
    return { n: 300, kind: false, unbekannt: String(f) };
  })();

  const [kind, setKind] = useState(gespeichert.kind);
  const [franchise, setFranchise] = useState(gespeichert.n);
  const stufen = kind ? FRANCHISE_KINDER : FRANCHISE_STUFEN;
  const wechsleKind = (neu) => {
    setKind(neu);
    const liste = neu ? FRANCHISE_KINDER : FRANCHISE_STUFEN;
    if (!liste.includes(franchise)) setFranchise(liste[0]);
  };
  const [selectedYear, setSelectedYear] = useState(currentYear);

  // Belege werden einzeln erfasst und pro Jahr zur Summe zusammengerechnet.
  // Diese Summe ist die Quelle des Verbrauchs (zuerst Franchise, dann Selbstbehalt).
  const belege = Array.isArray(data.versicherungen?.kkBelege) ? data.versicherungen.kkBelege : [];
  // Jahr eines Belegs: aus dem Datum, ODER laufendes Jahr wenn ohne Datum (gerade bezahlt).
  const belegYear = (b) => b.datum ? Number(String(b.datum).slice(0, 4)) : currentYear;
  // Jahre mit Belegen + laufendes Jahr, neueste zuerst — für den Jahr-Umschalter.
  const availableYears = [...new Set([currentYear, ...belege.map(belegYear)])].sort((a, b) => b - a);
  const yearBelege = belege.filter(b => belegYear(b) === selectedYear);
  // Dieselbe Rechnung wie die Kachel Franchise-Stand (Instrumente-Matrix B-R3, 11.11.2026).
  const kosten = belegeImJahr(data, selectedYear).anDieFranchise.gesamt;

  // Eingabe-Zustand für „Beleg hinzufügen"
  const [newDatum, setNewDatum] = useState('');
  const [newBetrag, setNewBetrag] = useState('');
  const [newStatus, setNewStatus] = useState('bezahlt');
  const [newFrist, setNewFrist] = useState('');
  const [tpOpen, setTpOpen] = useState(false);
  const [newTp, setNewTp] = useState('');
  const [ngOpen, setNgOpen] = useState(false);
  const [newNichtGedeckt, setNewNichtGedeckt] = useState('');
  const [newEingereicht, setNewEingereicht] = useState(false);

  // Belege, für die schon eine offene Kalender-Erinnerung existiert (für ✓-Feedback,
  // auch nach erneutem Öffnen der Ansicht). addReminder ist ohnehin idempotent.
  // Beleg-id → 'gespeichert' | 'vorlaeufig'. Im Beispiel/beim Ausprobieren bleibt der echte
  // Kalender unsichtbar und unberührt — die Liste beginnt leer.
  const vorlaeufig = useVorlaeufig();
  const reminderTitle = (b) => t('kvg.belegReminderTitle', { betrag: betrag(Number(b.betrag) || 0, { hoechstens: 2 }) });
  const [remindedIds, setRemindedIds] = useState(() => {
    const m = new Map();
    if (vorlaeufig) return m;
    const rem = loadReminders();
    belege.forEach(b => { if (b.frist && rem.some(r => !r.done && r.dueDate === b.frist && r.title === reminderTitle(b))) m.set(b.id, 'gespeichert'); });
    return m;
  });
  const remindBeleg = (b) => {
    if (!b.frist) return;
    const ergebnis = erinnerungSichern({ title: reminderTitle(b), dueDate: b.frist, category: 'health' }, vorlaeufig);
    if (ergebnis) setRemindedIds(prev => new Map(prev).set(b.id, ergebnis));
  };

  const canton = data.basis?.canton || '';
  // K103: ohne bekannten Wohnkanton keine Zahl (früher stiller Rückfall auf 0.89).
  const tpw = taxpunktwertFuer(canton);
  const tpBetrag = newTp && tpw !== null ? Math.round(Number(newTp) * tpw * 100) / 100 : 0;

  const addBeleg = () => {
    const betrag = Number(newBetrag);
    if (!betrag || betrag <= 0 || !onUpdateData) return;
    const beleg = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      datum: newDatum || '', betrag,
      status: newStatus,
      frist: newStatus === 'offen' ? (newFrist || '') : '',
      // Optionaler nicht-gedeckter Anteil (z.B. Selbstzahler) — zählt NICHT auf
      // Franchise/Selbstbehalt, fliesst aber in die Gesundheitskosten (Finanzen).
      nichtGedeckt: Number(newNichtGedeckt) > 0 ? Number(newNichtGedeckt) : 0,
      eingereicht: newEingereicht,
    };
    onUpdateData('versicherungen', 'kkBelege', [...belege, beleg]);
    setSelectedYear(belegYear(beleg)); // den neu erfassten Beleg sofort sichtbar machen
    setNewDatum(''); setNewBetrag(''); setNewTp(''); setTpOpen(false);
    setNewStatus('bezahlt'); setNewFrist('');
    setNewNichtGedeckt(''); setNgOpen(false);
    setNewEingereicht(false);
  };
  // Sofort weg, «Entfernt · Rückgängig» legt den Beleg an dieselbe Stelle zurück (10.11.2026).
  // Zurückgelegt wird in die Liste von DANN (`belege` beim Tipp), nicht in die beim Löschen.
  const { entfernt, merke, rueckgaengig: zurueck } = useRueckgaengig();
  const removeBeleg = (id) => {
    if (!onUpdateData) return;
    const index = belege.findIndex(b => b.id === id);
    if (index >= 0) {
      const b = belege[index];
      merke({ item: b, index, text: [fmtDatum(b.datum), betrag(Number(b.betrag) || 0, { hoechstens: 2 })].filter(Boolean).join(', ') });
    }
    onUpdateData('versicherungen', 'kkBelege', belege.filter(b => b.id !== id));
  };
  const belegZurueck = () => zurueck(({ item, index }) => onUpdateData && onUpdateData('versicherungen', 'kkBelege', wiederEinsetzen(belege, item, index)));
  // Zweite Dimension: bei der KK eingereicht? (ruhiger Haken, keine falsche Dringlichkeit)
  const toggleEingereicht = (id) => {
    if (!onUpdateData) return;
    onUpdateData('versicherungen', 'kkBelege', belege.map(b => b.id === id ? { ...b, eingereicht: !b.eingereicht } : b));
  };
  const fmtDatum = (d) => d ? d.split('-').reverse().join('.') : t('kvg.belegNoDate');
  // ③ Zweitknopf (Umriss, wie überall): nur mit onUebernehmen — im Beispiel gibt main.jsx keine mit.
  const zweitKnopf = { ...knopfStil(palette, 'neben'), fontSize: text.xs };
  const heute = heuteIso();

  const result = berechneFranchise(franchise, kosten, kind ? SELBSTBEHALT_MAX_KINDER : SELBSTBEHALT_MAX);
  const hasInput = kosten > 0;

  // Ein ruhiger Standort-Satz: wo stehe ich dieses Jahr? (drei Zonen)
  const statusMsg = !hasInput ? null
    : result.selbstbehaltAusgeschoepft
      ? { text: t('kvg.selbstbehaltDone'), color: palette.sageDeep || '#4A6657', icon: 'check' }
    : result.franchiseOffen > 0
      ? { text: t('kvg.statusInFranchise', { offen: result.franchiseOffen }), color: palette.skyDeep, icon: 'info' }
      : { text: t('kvg.statusInSelbstbehalt', { sbOffen: Math.round(result.selbstbehaltMax - result.selbstbehalt) }), color: palette.skyDeep, icon: 'info' };

  // Form X: der Stand der Franchise zuerst (sobald etwas erfasst ist), dann Franchise und Belege als «Ihre Angaben»,
  // die Belege je Jahr darunter.
  return form({
    ergebnis: hasInput && React.createElement('div', {
      style: { padding: '16px', background: palette.surface, borderRadius: radius.lg, border: '1px solid ' + palette.border }
    },
      statusMsg && React.createElement('div', {
        style: {
          padding: '12px 12px', background: statusMsg.color + '15',
          borderRadius: radius.md, border: '1px solid ' + statusMsg.color + '30',
          fontSize: text.sm, color: statusMsg.color, marginBottom: '16px',
          lineHeight: leading.normal,
        }
      }, hinweisZeichen(statusMsg.icon), statusMsg.text),

      // Franchise-Stand als Fieberthermometer, mittel 128 (Stebler Studios 11.11.2026; Koffer-Logik Gesundheit).
      // Regel «Zahl» (§10): das Bild, darunter EINE Hauptzahl gross (verbrauchte Franchise), Franken klein darunter.
      // Ersetzt die zwei 8-px-Balken (Franchise sand, Selbstbehalt sage).
      React.createElement('div', { 'data-teil': 'franchise-thermometer', style: { marginBottom: '16px' } },
        // Ablesung am Thermometer (Stebler Studios 18.11.2026, «A»): Werte auf der Höhe, die sie meinen; ersetzt die Textzeilen.
        React.createElement(FranchiseAblesung, { palette, t, stand: result, groesse: 'mittel' }),
        React.createElement('div', { 'data-instrument-zahl': 'franchise', 'aria-live': 'polite', style: { fontSize: text['2xl'], fontWeight: weight.semi, lineHeight: 1.1, color: palette.text, fontVariantNumeric: 'tabular-nums', marginTop: space.xs } },
          betrag(result.franchiseVerbraucht, { hoechstens: 2 }))
      ),

      React.createElement('div', {
        style: { height: '1px', background: palette.border, marginBottom: '16px' }
      }),

      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', fontSize: text.sm, marginBottom: '8px' }
      },
        React.createElement('span', { style: { color: palette.mid } }, t('kvg.eigenanteil')),
        React.createElement('span', {
          // Was Sie selbst zahlen = Farbe Gesundheit (Hagebutte), was die Kasse zahlt = Farbe Versicherungen
          // (Stebler Studios 18.11.2026). Schrifttöne aus bereichTextColor (4.5:1).
          'data-teil': 'eigenanteil', style: { fontWeight: weight.semi, color: bereichTextColor('gesundheit', palette.bg === DARK_PALETTE.bg) || palette.text }
        }, betrag(result.eigenanteil))
      ),
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', fontSize: text.sm }
      },
        React.createElement('span', { style: { color: palette.mid } }, t('kvg.kasseZahlt')),
        React.createElement('span', {
          'data-teil': 'kasse-zahlt', style: { fontWeight: weight.semi, color: bereichTextColor('versicherungen', palette.bg === DARK_PALETTE.bg) || palette.text }
        }, betrag(result.kasseZahlt))
      )
    ) || null,
    ohneErgebnis: t('kvg.franchiseExplain'),
    angaben: { erfasst: 0, gesamt: 0, inhalt: React.createElement('div', {
      style: { padding: '16px', background: palette.up, borderRadius: radius.lg, border: '1px solid ' + palette.border, marginBottom: '16px' }
    },
      React.createElement('div', {
        style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal, marginBottom: '12px' }
      }, t('kvg.franchiseExplain')),

      React.createElement('label', {
        htmlFor: 'kvg-person',
        style: { display: 'block', fontSize: text.sm, color: palette.mid, marginBottom: space.xs, fontWeight: weight.medium }
      }, t('kvg.personLabel')),
      React.createElement('div', { style: { position: 'relative', marginBottom: '12px' } },
        React.createElement('select', {
          id: 'kvg-person',
          value: kind ? 'kind' : 'erwachsen',
          onChange: (e) => wechsleKind(e.target.value === 'kind'),
          style: {
            width: '100%', padding: space.sm, borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.surface,
            color: palette.text, fontSize: text.sm, fontFamily: 'inherit',
            appearance: 'none', WebkitAppearance: 'none', paddingRight: '36px',
            cursor: 'pointer', minHeight: '44px',
          }
        },
          React.createElement('option', { value: 'erwachsen' }, t('kvg.personErwachsen')),
          React.createElement('option', { value: 'kind' }, t('kvg.personKind'))
        ),
        React.createElement('div', {
          'aria-hidden': 'true',
          style: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: palette.mid, fontSize: '10px' }
        }, aufklappZeichen(true))
      ),
      gespeichert.unbekannt && React.createElement('p', {
        style: { margin: '0 0 12px', fontSize: text.sm, color: palette.text, lineHeight: leading.normal }
      }, t('kvg.franchiseUnbekannt', { wert: gespeichert.unbekannt })),

      React.createElement('label', {
        htmlFor: 'kvg-franchise',
        style: { display: 'block', fontSize: text.sm, color: palette.mid, marginBottom: space.xs, fontWeight: weight.medium }
      }, t('kvg.franchiseLabel')),
      React.createElement('div', { style: { position: 'relative', marginBottom: '12px' } },
        React.createElement('select', {
          id: 'kvg-franchise',
          value: franchise,
          onChange: (e) => setFranchise(Number(e.target.value)),
          style: {
            width: '100%', padding: space.sm, borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.surface,
            color: palette.text, fontSize: text.sm, fontFamily: 'inherit',
            appearance: 'none', WebkitAppearance: 'none', paddingRight: '36px',
            cursor: 'pointer',
          }
        },
          stufen.map(f =>
            React.createElement('option', { key: f, value: f }, betrag(f, { hoechstens: 2 }))
          )
        ),
        React.createElement('div', {
          'aria-hidden': 'true', // Deko-Pfeil des Auswahlfelds — nicht vorlesen
          style: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: palette.mid, fontSize: '10px' }
        }, aufklappZeichen(true))
      ),

      // Brücke zum Franchise-Optimierer (Prämien-Orientierung): dort steht die
      // belegte Ersparnis-/Break-even-Rechnung für die eigene Kasse. Keine Waisen.
      onNavigate && React.createElement('button', {
        onClick: () => onNavigate('praemien'),
        style: { ...linkStil(palette), display: 'block', width: '100%', textAlign: 'start', padding: '2px 0 4px 0', fontSize: text.sm, fontWeight: weight.medium }
      }, t('kvg.franchiseOptimizerLink')),
      // Fassung 9 (F9-D3): dieselbe Frist wie beim Wechsel der Kasse — dorthin weiter.
      onNavigate && React.createElement('button', {
        onClick: () => onNavigate('kvgwechsel'),
        style: { ...linkStil(palette), display: 'block', width: '100%', textAlign: 'start', padding: '2px 0 4px 0', fontSize: text.sm, fontWeight: weight.medium }
      }, t(ansichtName('kvgwechsel'))),

      React.createElement('div', {
        style: { height: '1px', background: palette.border, margin: '16px 0' }
      }),
      // War ein <label> ohne Feld — das beschriftet nichts, ist nicht anklickbar
      // und wird von Screenreadern nicht als Bezug gelesen. Es ist eine
      // Abschnitts-Beschriftung, also ein div.
      React.createElement('div', {
        style: { display: 'block', fontSize: text.sm, color: palette.mid, marginBottom: space.xs, fontWeight: weight.medium }
      }, t('kvg.belegSection')),
      React.createElement('div', {
        style: { fontSize: text.xs, color: palette.soft, lineHeight: leading.normal, marginBottom: '12px' }
      }, t('kvg.belegHint')),

      React.createElement('div', { style: { display: 'flex', gap: '8px', marginBottom: '8px' } },
        React.createElement('input', {
          type: 'date',
          'aria-label': t('kvg.belegDatum'),
          value: newDatum,
          onChange: (e) => setNewDatum(e.target.value),
          style: {
            flex: '1 1 0', minWidth: 0, padding: space.sm, borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.surface,
            color: palette.text, fontSize: text.sm, fontFamily: 'inherit', boxSizing: 'border-box',
          }
        }),
        React.createElement('input', {
          type: 'number',
          inputMode: 'decimal',
          'aria-label': t('kvg.belegBetrag'),
          value: newBetrag,
          onChange: (e) => setNewBetrag(e.target.value),
          placeholder: t('kvg.belegBetrag'),
          style: {
            flex: '1 1 0', minWidth: 0, padding: space.sm, borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.surface,
            color: palette.text, fontSize: text.sm, boxSizing: 'border-box',
          }
        })
      ),

      React.createElement('div', { style: { display: 'flex', gap: '8px', marginBottom: newStatus === 'offen' ? '8px' : '8px' } },
        ['bezahlt', 'offen'].map(s =>
          React.createElement('button', {
            key: s,
            onClick: () => setNewStatus(s),
            style: {
              ...auswahlStil(palette, newStatus === s), flex: '1 1 0', padding: '8px', fontSize: text.sm,
              fontWeight: newStatus === s ? weight.semi : weight.normal,
            }
          }, t(s === 'bezahlt' ? 'kvg.belegPaid' : 'kvg.belegOpen'))
        )
      ),

      newStatus === 'offen' && React.createElement('input', {
        type: 'date',
        'aria-label': t('kvg.belegFrist'),
        value: newFrist,
        onChange: (e) => setNewFrist(e.target.value),
        style: {
          width: '100%', padding: space.sm, borderRadius: radius.md,
          border: '1px solid ' + palette.feldrand, background: palette.surface,
          color: palette.text, fontSize: text.sm, fontFamily: 'inherit',
          boxSizing: 'border-box', marginBottom: '8px',
        }
      }),

      React.createElement('button', {
        onClick: () => setTpOpen(!tpOpen),
        'aria-expanded': tpOpen,
        style: { ...knopfStil(palette, 'leise'), fontSize: text.xs, marginBottom: tpOpen ? '8px' : '10px', fontWeight: weight.medium }
      }, React.createElement('span', { 'aria-hidden': 'true' }, aufklappZeichen(tpOpen)), t('kvg.belegFromTp')),

      tpOpen && React.createElement('div', {
        style: {
          display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px',
          padding: '8px 12px', background: palette.surface, borderRadius: radius.md,
          border: '1px solid ' + palette.border,
        }
      },
        React.createElement('input', {
          type: 'number',
          inputMode: 'decimal',
          'aria-label': t('kvg.taxpunkte'),
          value: newTp,
          onChange: (e) => setNewTp(e.target.value),
          placeholder: t('kvg.taxpunkte'),
          style: {
            flex: '1 1 0', minWidth: 0, padding: '8px 8px', borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.up,
            color: palette.text, fontSize: text.sm, boxSizing: 'border-box',
          }
        }),
        tpw !== null && React.createElement('span', {
          style: { fontSize: text.sm, color: palette.mid, whiteSpace: 'nowrap' }
        }, t('kvg.belegTpResult', { betrag: tpBetrag })),
        React.createElement('button', {
          onClick: () => { if (tpBetrag > 0) { setNewBetrag(String(tpBetrag)); setTpOpen(false); } },
          disabled: !(tpBetrag > 0),
          style: { ...knopfStil(palette, 'neben', { disabled: !(tpBetrag > 0) }), padding: '8px 12px', fontSize: text.xs, whiteSpace: 'nowrap' }
        }, t('kvg.belegTpApply'))
      ),
      // Deploy-Gate 0.1.37 (1+2): Versicherergruppe bzw. «Stand 2025» sichtbar, bevor der Betrag
      // als Beleg übernommen wird.
      tpOpen && tpw !== null && React.createElement('div', { style: { marginTop: '-8px', marginBottom: '12px' } },
        React.createElement(TpwErgebnisHinweise, { palette, t, canton })
      ),
      tpOpen && tpw === null && React.createElement('div', {
        'data-testid': 'tpw-ohne-kanton-profil',
        style: { fontSize: text.xs, color: palette.soft, marginTop: '-4px', marginBottom: '12px', lineHeight: leading.normal }
      }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('kvg.tpwOhneKantonProfil'))),

      React.createElement('button', {
        onClick: () => setNgOpen(!ngOpen),
        'aria-expanded': ngOpen,
        style: { ...knopfStil(palette, 'leise'), fontSize: text.xs, marginBottom: ngOpen ? '8px' : '10px', fontWeight: weight.medium }
      }, React.createElement('span', { 'aria-hidden': 'true' }, aufklappZeichen(ngOpen)), t('kvg.belegNichtGedeckt')),

      ngOpen && React.createElement('div', {
        style: {
          marginBottom: '12px', padding: '8px 12px', background: palette.surface,
          borderRadius: radius.md, border: '1px solid ' + palette.border,
        }
      },
        React.createElement('input', {
          type: 'number',
          inputMode: 'decimal',
          'aria-label': t('kvg.belegNichtGedeckt'),
          value: newNichtGedeckt,
          onChange: (e) => setNewNichtGedeckt(e.target.value),
          placeholder: 'CHF',
          style: {
            width: '100%', padding: '8px 8px', borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.up,
            color: palette.text, fontSize: text.sm, boxSizing: 'border-box', marginBottom: '8px',
          }
        }),
        React.createElement('div', {
          style: { fontSize: text.xs, color: palette.soft, lineHeight: leading.normal }
        }, t('kvg.belegNichtGedecktHint'))
      ),

      React.createElement('button', {
        onClick: () => setNewEingereicht(!newEingereicht),
        'aria-pressed': newEingereicht ? 'true' : 'false',
        style: {
          background: 'none', border: 'none', fontFamily: 'inherit', fontSize: text.sm,
          padding: '4px 0', marginBottom: '8px', cursor: 'pointer', display: 'block', textAlign: 'left',
          color: newEingereicht ? (palette.sageDeep || '#4A6657') : palette.mid, // Text: sageDeep statt sage (AA)
          fontWeight: newEingereicht ? weight.medium : weight.normal,
        }
      }, erledigtZeichen(newEingereicht, t('kvg.belegSubmitted'), 'kaestchen')),

      React.createElement('button', {
        onClick: addBeleg,
        disabled: !(Number(newBetrag) > 0),
        style: { ...knopfStil(palette, 'haupt', { disabled: !(Number(newBetrag) > 0) }), width: '100%' }
      }, '+ ' + t('kvg.belegAdd'))
    ) },
    weiteres: React.createElement('div', {
      style: { padding: '16px', background: palette.surface, borderRadius: radius.lg, border: '1px solid ' + palette.border, marginBottom: '16px' }
    },
      availableYears.length > 1 && React.createElement('div', {
        style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }
      },
        availableYears.map(y =>
          React.createElement('button', {
            key: y,
            onClick: () => setSelectedYear(y),
            'aria-pressed': y === selectedYear ? 'true' : 'false',
            style: {
              ...auswahlStil(palette, y === selectedYear), padding: '4px 12px', fontSize: text.xs,
              fontWeight: y === selectedYear ? weight.medium : weight.normal,
            }
          }, String(y))
        )
      ),

      React.createElement('div', {
        style: { fontSize: text.sm, fontWeight: weight.semi, marginBottom: '12px' }
      }, t('kvg.belegYearTitle', { year: selectedYear })),

      yearBelege.length === 0
        ? React.createElement('div', {
            style: { fontSize: text.sm, color: palette.soft, lineHeight: leading.normal }
          }, t('kvg.belegEmpty'))
        : React.createElement('div', null,
            yearBelege.map(b => {
              const offen = b.status === 'offen';
              return React.createElement('div', {
                key: b.id,
                style: { padding: '8px 0', borderBottom: '1px solid ' + palette.border }
              },
                React.createElement('div', {
                  style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }
                },
                  React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '8px' } },
                    React.createElement('span', { style: { fontSize: text.sm, color: palette.mid } }, fmtDatum(b.datum)),
                    offen && React.createElement('span', {
                      style: {
                        fontSize: text.xs, fontWeight: weight.medium, color: palette.skyDeep,
                        background: palette.sky + '18', padding: '1px 8px', borderRadius: radius.full,
                      }
                    }, t('kvg.belegOpen'))
                  ),
                  React.createElement('div', { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
                    React.createElement('span', { style: { fontSize: text.sm, fontWeight: weight.medium } }, betrag(Number(b.betrag) || 0, { hoechstens: 2 })),
                    b.forderungId
                      ? null
                      : React.createElement('button', {
                          onClick: () => removeBeleg(b.id),
                          'aria-label': t('kvg.belegRemove'),
                          style: {
                            background: 'none', border: 'none', color: palette.mid, cursor: 'pointer',
                            fontSize: '16px', lineHeight: 1, padding: '0 2px', fontFamily: 'inherit',
                            // 44 × 44 Tippfläche (M4) — vorher so gross wie das Zeichen selbst.
                            minWidth: '44px', minHeight: '44px', margin: '-12px -12px -12px 0',
                          }
                        }, '×')
                  )
                ),
                // Verbunden: kein stilles Mitlöschen — der Hinweis nennt den Weg, der Beleg bleibt stehen.
                b.forderungId && React.createElement('div', {
                  style: { fontSize: text.xs, color: palette.mid, marginTop: space.xs, lineHeight: leading.normal }
                }, t('kvg.loeschenVerbunden')),
                offen && b.frist && React.createElement('div', {
                  style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '8px' }
                },
                  // F9-A14 Schritt 2: Zahlungsfrist des Belegs mit Kalenderblatt; überfällig rot.
                  React.createElement('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: text.xs, color: b.frist < heuteIso() ? (palette.roseDeep || palette.soft) : palette.soft } },
                    React.createElement(Kalenderblatt, {
                      iso: b.frist, palette, klein: true, vorbei: b.frist < heuteIso(),
                      locale: (() => { const l = t('calendar.locale'); return typeof l === 'string' ? l : 'de-CH'; })(),
                      thema: { bereich: 'versicherungen', icon: 'insurance' },
                    }),
                    t('kvg.belegFrist') + ': ' + fmtDatum(b.frist)),
                  React.createElement('button', {
                    onClick: () => remindBeleg(b),
                    disabled: remindedIds.has(b.id),
                    style: {
                      ...knopfStil(palette, 'neben'), padding: '4px 12px', fontSize: text.xs, fontWeight: weight.medium,
                      ...(remindedIds.has(b.id) ? { color: palette.sageDeep || '#4A6657', border: '1px solid ' + palette.sage, cursor: 'default' } : null),
                    }
                  }, erledigtZeichen(remindedIds.has(b.id), remindedIds.has(b.id) ? t(remindedIds.get(b.id) === 'vorlaeufig' ? 'common.savedTemporary' : 'kvg.belegReminded') : t('kvg.belegRemind')))
                ),
                b.forderungId && React.createElement('div', {
                  style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: space.sm, flexWrap: 'wrap', marginTop: space.xs }
                },
                  React.createElement('span', { style: { fontSize: text.xs, color: palette.mid } }, t('kvg.wirdGefuehrt')),
                  onNavigate && React.createElement(AblaufLink, { palette, label: t('kvg.zumSchuldenmanager'), onClick: () => onNavigate('schulden') })
                ),
                onUebernehmen && istBelegUebernehmbar(b, heute) && React.createElement('button', {
                  type: 'button',
                  onClick: () => onUebernehmen(b.id),
                  style: { ...zweitKnopf, marginTop: space.xs }
                }, t('kvg.alsForderung')),
                b.nichtGedeckt > 0 && React.createElement('div', {
                  style: { fontSize: text.xs, color: palette.soft, marginTop: '4px' }
                }, t('kvg.belegNichtGedecktNote', { amount: betrag(b.nichtGedeckt, { hoechstens: 2 }) })),
                React.createElement('button', {
                  onClick: () => toggleEingereicht(b.id),
                  'aria-pressed': b.eingereicht ? 'true' : 'false',
                  style: {
                    background: 'none', border: 'none', fontFamily: 'inherit', fontSize: text.xs,
                    padding: '2px 0', marginTop: '4px', cursor: 'pointer', display: 'block', textAlign: 'left',
                    color: b.eingereicht ? (palette.sageDeep || '#4A6657') : palette.soft,
                    fontWeight: b.eingereicht ? weight.medium : weight.normal,
                  }
                }, erledigtZeichen(b.eingereicht, t('kvg.belegSubmitted'), 'kaestchen'))
              );
            }),
            React.createElement('div', {
              style: { display: 'flex', justifyContent: 'space-between', paddingTop: '12px', fontSize: text.sm }
            },
              React.createElement('span', { style: { color: palette.mid, fontWeight: weight.medium } }, t('kvg.belegSum')),
              React.createElement('span', { style: { fontWeight: weight.semi } }, betrag(kosten, { hoechstens: 2 }))
            )
          ),
      // Ausserhalb der Liste: nach dem letzten Beleg steht dort «keine Belege», die Meldung bleibt.
      React.createElement(RueckgaengigMeldung, { palette, t, entfernt: nochEntfernt(entfernt, belege), onRueckgaengig: belegZurueck }),
      // Briefe-Prüfung 29.11.2026: der Reklamationsbrief liest genau diese Belege — vorher führte kein Weg hin.
      belege.length > 0 && onNavigate && React.createElement(AblaufLink, { palette, label: t('briefe.ablaufLink.kkReklamation'), onClick: () => onNavigate('briefe', undefined, 'kkReklamation') }),
      React.createElement('div', {
        style: { fontSize: text.xs, color: palette.soft, lineHeight: leading.normal, marginTop: '12px', paddingTop: '12px', borderTop: '1px solid ' + palette.border }
      }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('kvg.belegRueckwirkend')))
    ),
  });
};

// ─── Rechnung Tab ──────────────────────────────────────────
const RechnungTab = ({ palette, t, data, form }) => {
  const canton = data.basis?.canton || '';
  const [tp, setTp] = useState('');
  // K103: unbekannter Profil-Kanton → Auswahl leer statt eines Werts, den die Liste nicht kennt.
  const [selCanton, setSelCanton] = useState(taxpunktwertFuer(canton) !== null ? canton : '');

  const cantons = Object.keys(TAXPUNKTWERT).sort();
  const result = tp ? berechneArztrechnung(Number(tp), selCanton) : null;

  // Form X: der Betrag zuerst, die Eingabe als «Ihre Angaben», die Quellen je Kanton darunter.
  return form({
    ergebnis: result ? result && React.createElement('div', {
      style: { padding: '16px', background: palette.sky + '18', borderRadius: radius.lg, border: '1px solid ' + palette.sky }
    },
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', fontSize: text.sm, marginBottom: '8px' }
      },
        React.createElement('span', { style: { color: palette.mid } }, t('kvg.taxpunkte')),
        React.createElement('span', { style: { fontWeight: weight.semi } }, result.taxpunkte)
      ),
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', fontSize: text.sm, marginBottom: '8px' }
      },
        React.createElement('span', { style: { color: palette.mid } }, t('kvg.taxpunktwert')),
        React.createElement('span', { style: { fontWeight: weight.semi } }, betrag(result.taxpunktwert, { stellen: 2 }))
      ),
      React.createElement('div', {
        style: { height: '1px', background: palette.border, marginBottom: '8px' }
      }),
      React.createElement('div', {
        style: { display: 'flex', justifyContent: 'space-between', fontSize: text.body }
      },
        React.createElement('span', { style: { color: palette.mid, fontWeight: weight.medium } }, t('kvg.berechneterBetrag')),
        React.createElement('span', { style: { fontWeight: weight.semi, color: palette.skyDeep } }, betrag(result.betrag, { stellen: 2 }))
      ),
      React.createElement('div', {
        style: { fontSize: text.xs, color: palette.soft, marginTop: '8px' }
      }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('kvg.tpwNote', { kantone: TAXPUNKTWERT_UNBELEGT_2026.join(', ') }))),
      // Versicherergruppe, Stand 2025 bzw. Datenstand — dieselben Zeilen wie im Franchise-Tab.
      React.createElement(TpwErgebnisHinweise, { palette, t, canton: selCanton, mitDatenstand: true })
    ) : null,
    ohneErgebnis: t('kvg.rechnungExplain'),
    vorbehalt: tp && !result && React.createElement('div', {
      'data-testid': 'tpw-ohne-kanton',
      style: { fontSize: text.xs, color: palette.mid, lineHeight: leading.normal, marginBottom: '12px' }
    }, hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('kvg.tpwOhneKanton'))),
    angaben: { erfasst: (tp ? 1 : 0) + (selCanton ? 1 : 0), gesamt: 2, inhalt: React.createElement('div', {
      style: { padding: '16px', background: palette.up, borderRadius: radius.lg, border: '1px solid ' + palette.border, marginBottom: '16px' }
    },
      React.createElement('div', {
        style: { fontSize: text.sm, color: palette.mid, lineHeight: leading.normal, marginBottom: '12px' }
      }, t('kvg.rechnungExplain')),

      React.createElement('label', {
        htmlFor: 'kvg-taxpunkte',
        style: { display: 'block', fontSize: text.sm, color: palette.mid, marginBottom: space.xs, fontWeight: weight.medium }
      }, t('kvg.taxpunkte')),
      React.createElement('input', {
        id: 'kvg-taxpunkte',
        type: 'number',
        inputMode: 'decimal',
        value: tp,
        onChange: (e) => setTp(e.target.value),
        placeholder: '0',
        style: {
          width: '100%', padding: space.sm, borderRadius: radius.md,
          border: '1px solid ' + palette.feldrand, background: palette.surface,
          color: palette.text, fontSize: text.sm, boxSizing: 'border-box',
          marginBottom: '12px',
        }
      }),

      React.createElement('label', {
        htmlFor: 'kvg-kanton',
        style: { display: 'block', fontSize: text.sm, color: palette.mid, marginBottom: space.xs, fontWeight: weight.medium }
      }, t('finanzUebersicht.canton')),
      React.createElement('div', { style: { position: 'relative' } },
        React.createElement('select', {
          id: 'kvg-kanton',
          value: selCanton,
          onChange: (e) => setSelCanton(e.target.value),
          style: {
            width: '100%', padding: space.sm, borderRadius: radius.md,
            border: '1px solid ' + palette.feldrand, background: palette.surface,
            color: palette.text, fontSize: text.sm, fontFamily: 'inherit',
            appearance: 'none', WebkitAppearance: 'none', paddingRight: '36px',
            cursor: 'pointer',
          }
        },
          React.createElement('option', { value: '' }, t('common.select')),
          cantons.map(c => React.createElement('option', { key: c, value: c }, c + ' (' + TAXPUNKTWERT[c].toFixed(2) + ')'))
        ),
        React.createElement('div', {
          'aria-hidden': 'true', // Deko-Pfeil des Auswahlfelds — nicht vorlesen
          style: { position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: palette.mid, fontSize: '10px' }
        }, aufklappZeichen(true))
      )
    ) },
    weiteres: React.createElement(TpwQuellen, { palette, t }),
  });
};

// Deploy-Gate 0.1.37 (1+2): ruhige Zeilen direkt beim berechneten Taxpunkt-Ergebnis — im Tab
// «Arztrechnung» und in der Umrechnung im Franchise-Tab (dort vor dem Übernehmen als Beleg).
//   · Gilt der Beleg nur für eine Versicherergruppe (TAXPUNKTWERT_QUELLEN.gruppe), steht sie hier,
//     nicht erst im Linktext der Quellenliste. SZ und SO: eigener Satz, weil dort auch der Wert
//     der übrigen Gruppen belegt ist (SZ: CSS/HSK 0.86 · SO: CSS 0.84, HSK 0.85).
//   · K27/R4: die Kantone ohne Beleg 2026 (TAXPUNKTWERT_UNBELEGT_2026) zeigen «Stand 2025, provisorisch»; sonst — nur im
//     Tab «Arztrechnung» (mitDatenstand) — das Prüfdatum der belegten Werte.
export const TpwErgebnisHinweise = ({ palette, t, canton, mitDatenstand = false }) => {
  const q = Object.prototype.hasOwnProperty.call(TAXPUNKTWERT_QUELLEN, canton) ? TAXPUNKTWERT_QUELLEN[canton] : null;
  const gruppe = q && q.gruppe
    ? (q.zusatz === 'SZ' || q.zusatz === 'SO' ? t('kvg.tpwErgebnisGruppe' + q.zusatz) : t('kvg.tpwErgebnisGruppe', { gruppe: q.gruppe }))
    : null;
  const unbelegt = TAXPUNKTWERT_UNBELEGT_2026.includes(canton);
  const stand = unbelegt
    ? t('kvg.tpwStandUnbelegt', { kanton: canton })
    : mitDatenstand ? t('kvg.tpwDataVersion') + ': ' + TAXPUNKTWERT_DATA_VERSION : null;
  const zeile = { fontSize: text.xs, color: palette.soft, marginTop: '2px', lineHeight: leading.normal };
  return React.createElement(React.Fragment, null,
    gruppe && React.createElement('div', { 'data-testid': 'tpw-gruppe', style: zeile }, hinweisZeichen(), gruppe),
    stand && React.createElement('div', { style: zeile }, hinweisZeichen(), stand)
  );
};

// K88/K89: Zusatz im Linktext — Versicherergruppe (zusatz, Muster K92) bzw. «Ärztegesellschaften»,
// dazu Stand-Datum der Übersicht (stand) und Seiten im Amtsblatt (seiten).
const quelleZusatz = (q, t) => {
  const teile = [];
  if (q.zusatz) teile.push(t('kvg.tpwQuelle' + q.zusatz));
  else if (q.art === 'tarifpartner') teile.push(t('kvg.tpwQuelleTarifpartner'));
  if (q.stand) teile.push(t('kvg.tpwQuelleStand', { datum: q.stand }));
  if (q.seiten) teile.push(t('kvg.tpwQuelleSeiten', { seiten: q.seiten }));
  return teile.length ? ' (' + teile.join('; ') + ')' : '';
};

export const TpwQuellen = ({ palette, t }) =>
  React.createElement('div', {
    'data-testid': 'tpw-quellen',
    style: { fontSize: text.xs, color: palette.mid, marginTop: '12px', lineHeight: leading.normal }
  },
    React.createElement('div', { style: { marginBottom: '4px' } }, t('kvg.tpwQuellenTitel')),
    React.createElement('ul', { style: { listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: '0 8px' } },
      Object.keys(TAXPUNKTWERT_QUELLEN).sort().map((c) => {
        const q = TAXPUNKTWERT_QUELLEN[c];
        return React.createElement('li', { key: c },
          React.createElement(ExternerLink, {
            t, href: q.url,
            style: { color: palette.sandDeep, textDecoration: 'underline', display: 'inline-flex', alignItems: 'center', minHeight: '44px', padding: '0 8px' }
          },
            React.createElement('span', { style: visuallyHiddenStyle }, t('kvg.tpwQuelleVor') + ' '),
            c + quelleZusatz(q, t)
          )
        );
      })
    )
  );

// ─── Main Component ────────────────────────────────────────
export const KVGLeistungen = ({ palette, t, data, onUpdateData, initialTab, onNavigate, onUebernehmen }) => {
  const [tab, setTab] = useState(initialTab || 'katalog');
  const [filterCat, setFilterCat] = useState('all');

  const catLabels = {
    all: t('kvg.allCategories'),
    arzt: t('kvg.catArzt'),
    vorsorge: t('kvg.catVorsorge'),
    labor: t('kvg.catLabor'),
    medi: t('kvg.catMedi'),
    spital: t('kvg.catSpital'),
    dental: t('kvg.catDental'),
    therapie: t('kvg.catTherapie'),
    divers: t('kvg.catDivers'),
  };

  // Rechner-Form X (F7-A2, 27.10.2026): Kopf, die drei Reiter über die gemeinsame Tabs-Komponente (Pfeiltasten),
  // Hinweis und Quelle fest unten. Jeder Reiter liefert seine Teile (Ergebnis zuerst, dann «Ihre Angaben») über
  // `form` — so bleiben die Zustände in den Reiter-Komponenten. Rechnung und Texte unverändert.
  const form = ({ weiteres, ...teile }) => React.createElement(RechnerForm, {
    palette, t, view: 'kvg', onNavigate,
    titel: t('kvg.title'), satz: t('kvg.subtitle'),
    reiter: { id: 'kvg', label: t('kvg.title'), aktiv: tab, onWahl: setTab, liste: [
      { key: 'katalog', label: t('kvg.tabKatalog') },
      { key: 'franchise', label: t('kvg.tabFranchise') },
      { key: 'rechnung', label: t('kvg.tabRechnung') },
    ] },
    quelle: React.createElement(React.Fragment, null,
      hinweisZeichen(), React.createElement(GlossarText, { palette, t }, t('kvg.disclaimer')),
      React.createElement('br'),
      hinweisZeichen(), renderSource(t('kvg.source'), null, t), ' · v' + KVG_DATA_VERSION,
      // Gesundheit (06.12.2026): zur Erklärseite «Krank oder verunfallt», in allen drei Reitern.
      React.createElement(ErklaerseiteLink, { palette, t, view: 'kvg' })),
    ...teile,
  }, weiteres || null);

  if (tab === 'franchise') return React.createElement(FranchiseTab, { palette, t, data, onUpdateData, onNavigate, onUebernehmen, form });
  if (tab === 'rechnung') return React.createElement(RechnungTab, { palette, t, data, form });
  // Katalog: ein Nachschlagewerk ohne Rechnung — die Kategorie ist die Angabe (radiogroup), die Liste folgt ihr
  // (im Browser geprüft: als Ergebnis oben stand der Filter erst nach der ganzen Liste). Ausserhalb der Live-Region,
  // sonst würde jeder Filterwechsel die ganze Liste ansagen.
  return form({
    weiteres: React.createElement(KatalogTab, { palette, t, filterCat, canton: data.basis?.canton || '' }),
    angaben: { erfasst: 0, gesamt: 0, inhalt: React.createElement(Einzelwahl, {
      palette, id: 'kvg-kategorie', label: t('kvg.tabKatalog'), wert: filterCat, onWahl: setFilterCat,
      optionen: [{ wert: 'all', label: catLabels.all }, ...KVG_CATEGORIES.map((cat) => ({ wert: cat, label: catLabels[cat] }))],
    }) },
  });
};


export default KVGLeistungen;
