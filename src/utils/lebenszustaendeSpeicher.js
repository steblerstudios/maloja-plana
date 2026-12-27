// Die Auswahl der Lebenslagen (or5_lebenszustaende): EIN Weg zum Speicher für «Was steht mir zu?»
// (Lebenssituationen.jsx) und den Anspruch-Check (AnspruchCheck.jsx). Das Onboarding legt sie im echten
// Stand vor und schreibt weiter selbst (Onboarding.jsx), es läuft nie im Beispiel.
//
// `vorlaeufig` (Beispiel oder Probier-Modus): die echte Auswahl bleibt unsichtbar und unberührt. Die
// vorläufige Auswahl lebt nur im Arbeitsspeicher, damit sie im Anspruch-Check von Schritt 2 zu Schritt 3
// trägt. Ein Besuch im echten Stand räumt sie weg, damit ein späteres Beispiel wieder leer beginnt.
// Befund App-Überblick 30.11.2026, Vorschlag 9; Wächter: speicherImBeispiel.test.js.

const STORAGE_KEY = 'or5_lebenszustaende';
let vorlaeufigeAuswahl = [];

export const ladeLebenszustaende = (vorlaeufig = false) => {
  if (vorlaeufig) return [...vorlaeufigeAuswahl];
  vorlaeufigeAuswahl = [];
  try {
    const liste = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(liste) ? liste : [];
  } catch { return []; }
};

export const sichereLebenszustaende = (liste, vorlaeufig = false) => {
  if (vorlaeufig) { vorlaeufigeAuswahl = [...liste]; return 'vorlaeufig'; }
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(liste)); return 'gespeichert'; }
  catch { return false; } // localStorage nicht verfügbar
};

// Beim Wechsel des Datenstands (echt · Beispiel · Probe) ruft main.jsx das auf: eine vorläufige Auswahl gehört
// nur zu dem Besuch, in dem sie getroffen wurde. Sonst trüge das nächste Beispiel die Auswahl der letzten Probe.
export const vergissVorlaeufigeLebenszustaende = () => { vorlaeufigeAuswahl = []; };
