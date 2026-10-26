// «Mein Zuhause» — Räume, Dinge und Hausabläufe (or5_haus).
// Konzept: docs/design/haus-ablaeufe-automation.md (Phase 1, Entscheide 26.10.2026).
//
// Eine flache Liste; jeder Eintrag gehört über `raum` zu einem Raum:
//   Hausablauf {id, art: 'ablauf', raum, titel, schritte?: [string], rhythmus, naechsterTag, erledigtAm?}
//   Ding       {id, art: 'ding', raum, titel, garantieBis?}
// Ein Ding mit Garantie wird nur mit dem Tresor VERKNÜPFT, nicht dort abgelegt (Entscheid 3).
// Ein Zuständig-Feld gibt es bewusst noch nicht (Entscheid 4, kommt mit «Haushalt teilen»).
//
// Automation Stufe 1: nichts geschieht von selbst. «Erledigt» rückt den nächsten Tag um den
// Rhythmus weiter; in «Was ansteht» landet ein Ablauf nur auf Knopfdruck (aufgabeAnlegen).

import { inDays } from './helpers.js';

const STORAGE_KEY = 'or5_haus';

export const RAEUME = ['ganze', 'kueche', 'bad', 'wohnen', 'schlafen', 'kinder', 'keller', 'aussen', 'technik'];

export const RHYTHMEN = ['einmalig', 'woechentlich', 'monatlich', 'vierteljaehrlich', 'halbjaehrlich', 'jaehrlich'];

// Monate je Rhythmus; wöchentlich rechnet in Tagen, einmalig hat keinen nächsten Tag.
const MONATE = { monatlich: 1, vierteljaehrlich: 3, halbjaehrlich: 6, jaehrlich: 12 };

const istTag = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const zweistellig = (n) => String(n).padStart(2, '0');
const neueId = () => 'h' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);

// Der nächste Termin nach `iso`. Monatsende-Regel: aus dem 31. wird der letzte Tag des
// Zielmonats (31.01. + 1 Monat → 28./29.02.), wie einJahrSpaeter beim 29. Februar.
// Rechnet in UTC, damit keine Zeitzone einen Tag verschiebt. null bei «einmalig» oder Unsinn.
export const naechsterTermin = (iso, rhythmus) => {
  if (!istTag(iso)) return null;
  const [j, m, d] = iso.split('-').map(Number);
  if (rhythmus === 'woechentlich') {
    const t = new Date(Date.UTC(j, m - 1, d + 7));
    return `${t.getUTCFullYear()}-${zweistellig(t.getUTCMonth() + 1)}-${zweistellig(t.getUTCDate())}`;
  }
  const plus = MONATE[rhythmus];
  if (!plus) return null;
  const ziel = m - 1 + plus;
  const jahr = j + Math.floor(ziel / 12);
  const monat = ziel % 12;
  const letzter = new Date(Date.UTC(jahr, monat + 1, 0)).getUTCDate();
  return `${jahr}-${zweistellig(monat + 1)}-${zweistellig(Math.min(d, letzter))}`;
};

export const loadHaus = () => {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(items) ? items : [];
  } catch { return []; }
};

export const saveHaus = (items) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); return true; }
  catch { return false; } // Speicher voll — Misserfolg melden statt still schlucken
};

// ── Bauen ─────────────────────────────────────────────────────────────────────

export const ablaufBauen = ({ raum, titel, schritte = [], rhythmus = 'jaehrlich', naechsterTag = null }, heute = inDays(0)) => {
  const text = (titel || '').trim();
  if (!text || !RAEUME.includes(raum)) return null;
  return {
    id: neueId(),
    art: 'ablauf',
    raum,
    titel: text,
    schritte: (schritte || []).map((s) => String(s).trim()).filter(Boolean),
    rhythmus: RHYTHMEN.includes(rhythmus) ? rhythmus : 'jaehrlich',
    naechsterTag: istTag(naechsterTag) ? naechsterTag : heute,
  };
};

export const dingBauen = ({ raum, titel, garantieBis = null }) => {
  const text = (titel || '').trim();
  if (!text || !RAEUME.includes(raum)) return null;
  const ding = { id: neueId(), art: 'ding', raum, titel: text };
  if (istTag(garantieBis)) ding.garantieBis = garantieBis;
  return ding;
};

// ── Reine Umformungen ────────────────────────────────────────────────────────

// «Erledigt»: merkt sich den Tag und rückt den nächsten Termin um den Rhythmus weiter —
// vom fälligen Tag aus, damit ein Rhythmus nicht mit jeder Verspätung wandert. Liegt der
// fällige Tag weit zurück, wird so lange weitergerückt, bis er nach heute liegt.
// Ein einmaliger Ablauf bleibt erledigt stehen (naechsterTag: null).
export const ablaufErledigt = (items, id, heute = inDays(0)) => items.map((i) => {
  if (i.id !== id || i.art !== 'ablauf') return i;
  if (i.rhythmus === 'einmalig') return { ...i, erledigtAm: heute, naechsterTag: null };
  // Mindestens einmal weiterrücken (auch wer früh erledigt, ist für diesen Termin fertig).
  let tag = naechsterTermin(istTag(i.naechsterTag) ? i.naechsterTag : heute, i.rhythmus);
  for (let n = 0; n < 1000 && tag && tag <= heute; n++) tag = naechsterTermin(tag, i.rhythmus);
  return { ...i, erledigtAm: heute, naechsterTag: tag };
});

export const eintragEntfernen = (items, id) => items.filter((i) => i.id !== id);

// Zählt je Raum, wie viele Abläufe heute oder früher fällig sind.
export const faelligJeRaum = (items, heute = inDays(0)) => {
  const zahl = {};
  for (const i of items) {
    if (i.art === 'ablauf' && istTag(i.naechsterTag) && i.naechsterTag <= heute) zahl[i.raum] = (zahl[i.raum] || 0) + 1;
  }
  return zahl;
};

// Abläufe eines Raums: fällige zuerst, dann nach Datum; erledigte Einmalige zuletzt.
export const ablaeufeImRaum = (items, raum) => items
  .filter((i) => i.art === 'ablauf' && i.raum === raum)
  .sort((a, b) => (a.naechsterTag || '9999').localeCompare(b.naechsterTag || '9999'));

export const dingeImRaum = (items, raum) => items.filter((i) => i.art === 'ding' && i.raum === raum);

// Für «In ‹Was ansteht› legen»: der Merkpunkt zu einem Ablauf. Nur «jährlich» kennt die
// Merkliste heute als Wiederholung (Stufe 2 erweitert das); alles andere ist ein einzelner Tag.
export const merkpunktZuAblauf = (ablauf, titel) => ({
  text: titel,
  link: 'zuhause',
  tag: ablauf.naechsterTag,
  wiederholung: ablauf.rhythmus === 'jaehrlich' ? 'jaehrlich' : null,
});

// ── Vorlagen (Konzept §4) ────────────────────────────────────────────────────
// Reine Haushaltspraxis: keine Frist, keine Pflicht, kein Betrag. Der Rhythmus ist ein
// Vorschlag, den die Person ändert. `key` → i18n zuhause.vorlage.<key>.
export const VORLAGEN = {
  ganze: [
    { key: 'vorraete', rhythmus: 'halbjaehrlich' },
    { key: 'zaehler', rhythmus: 'vierteljaehrlich' },
    { key: 'nebenkosten', rhythmus: 'jaehrlich' },
    { key: 'policen', rhythmus: 'jaehrlich' },
  ],
  kueche: [
    { key: 'kuehlschrank', rhythmus: 'vierteljaehrlich' },
    { key: 'abzug', rhythmus: 'vierteljaehrlich' },
  ],
  bad: [
    { key: 'entkalken', rhythmus: 'monatlich' },
    { key: 'abfluss', rhythmus: 'monatlich' },
  ],
  wohnen: [{ key: 'pflanzen', rhythmus: 'woechentlich' }],
  schlafen: [{ key: 'bettwaesche', rhythmus: 'woechentlich' }],
  kinder: [{ key: 'aussortieren', rhythmus: 'halbjaehrlich' }],
  keller: [{ key: 'kellerDurchsehen', rhythmus: 'jaehrlich' }],
  aussen: [{ key: 'balkon', rhythmus: 'halbjaehrlich' }],
  technik: [
    { key: 'rauchmelder', rhythmus: 'halbjaehrlich' },
    { key: 'sicherungen', rhythmus: 'jaehrlich' },
  ],
};
