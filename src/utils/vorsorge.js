// Opt-in „letzte Untersuchung"-Daten pro Vorsorge-Screening (Faden 3-II/2).
// Rein lokal, eigener localStorage-Key, kein Backend. Map { screeningKey: 'YYYY-MM-DD' }.
// Dient nur dem persönlichen, druckfreien Intervall-Abgleich im KVG-Katalog.
//
// `vorlaeufig` (Beispiel oder Probier-Modus, hooks/vorlaeufigContext.js): die echten Daten bleiben unsichtbar,
// und es wird nichts geschrieben — wie bei Kalender und Merkliste. Bis 30.11.2026 schrieb das Datumsfeld
// auch dann in den echten Speicher (App-Überblick, Vorschlag 9; Wächter: speicherImBeispiel.test.js).

const STORAGE_KEY = 'or5_vorsorge_lastvisit';

export const loadVorsorgeDates = (vorlaeufig = false) => {
  if (vorlaeufig) return {};
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
  catch { return {}; }
};

// Setzt oder löscht (leeres Datum) das letzte Untersuchungsdatum für ein Screening.
export const saveVorsorgeDate = (key, dateISO, vorlaeufig = false) => {
  if (vorlaeufig) return 'vorlaeufig';
  try {
    const map = loadVorsorgeDates();
    if (dateISO) map[key] = dateISO; else delete map[key];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    return true;
  } catch { return false; } // Speicher voll — Misserfolg melden statt still schlucken
};
