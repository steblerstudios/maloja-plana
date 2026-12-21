// Wohnt die Person zur Miete? Nur mit Beleg (Fachprüfung #931, 06.12.2026): Mietrecht, Schlichtung
// und Mietbeiträge gelten nur für Miete (OR Art. 253). Ohne erfasste Miete oder mit Eigentum
// (Hypothek oder Verkehrswert) wird nicht einfach «Miete» angenommen.
const zahl = (v) => { const x = Number(v); return Number.isFinite(x) && x > 0 ? x : 0; };

export function wohntZurMiete(wohnen) {
  const w = wohnen || {};
  const hypothek = w.mortgageStatus === 'no' ? 0 : zahl(w.mortgagePayment);
  return zahl(w.rentAmount) > 0 && hypothek === 0 && zahl(w.propertyValue) === 0;
}
