// Die Gemeinde aus der Postleitzahl bei Wohnen (data/plzGemeinde.js, swisstopo, Amtliches Ortschaftenverzeichnis).
// Eigenes Blatt seit den Behörden-Fäden (28.11.2026): Wohnen braucht die Gemeinde auch, ohne die Behörden-Rechnung
// (Leistungen, IPV-Modelle) in sein Bündel zu ziehen. bereiche/behoerden/rechnung.js reicht sie weiter.
//
// Tür im Gemeindehaus (Stebler Studios 23.11.2026, «3 klingt gut»: die Tür ist die eigene Gemeinde).
// Nur eindeutig: die PLZ gehört zu genau einer Gemeinde. Kein Abgleich mit dem Ort (Fachprüfung 23.11.2026, Blocker):
// der Ort bei Wohnen ist der Postort, nicht die Gemeinde — «1032 Romanel-sur-Lausanne» liegt zu 19 % in Lausanne,
// 638 solche Paare. Lieber kein Name als die falsche Gemeinde über der Tür. `treffer`: lookupPLZ(plz).
export const gemeindeLage = (treffer) => {
  const liste = Array.isArray(treffer) ? treffer : [];
  if (liste.length === 0) return { state: 'ohne' };
  return liste.length === 1 ? { state: 'eindeutig', ...liste[0] } : { state: 'mehrdeutig' };
};

// Die Wohnadresse als eine Zeile («Langstrasse 42, 8004 Zürich»), wie am Rand von Wohnen (MirrorCards.addressLine).
// Hier ohne MirrorCards, damit Behörden das Bauteil nicht nachlädt.
export const wohnadresse = (wohnen) => {
  const w = wohnen || {};
  const ort = [String(w.postalCode || '').trim(), String(w.city || '').trim()].filter(Boolean).join(' ');
  return [String(w.address || '').trim(), ort].filter(Boolean).join(', ');
};
