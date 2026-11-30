// Leises Einblenden beim Wechsel der Ansicht (25.09.2026).
//
// Vorher wechselte das Bild hart: Übersicht weg, Kapitel da. Jetzt kommt die neue Ansicht
// in einer Viertelsekunde herein — nur über die Deckkraft (Animation `mp-einblenden` in
// tokens.css). Bewusst OHNE Verschieben: ein transform auf <main> machte es während der
// Animation zum Bezugsrahmen für jedes position:fixed darin (Schubladen, Hinweise).
//
// Als CSS-Klasse, nicht per Web-Animations-API: so gilt der Block für reduzierte Bewegung
// in tokens.css von selbst (Gerät UND Schalter in der App), und das Hauptbündel trägt nur
// diese paar Zeilen — gemessen 25.09.2026 blieben dort 310 Byte Luft.
//
// Nicht bei «Zurück»: dort springt die Seite an die alte Stelle (merkeStelle), und ein
// Aufblenden darüber sähe aus wie ein Flackern.
//
// Gerichtet seit 30.11.2026 (Muster tcm-kompass, config/ansichtenEbenen.js): eine Ebene tiefer
// gleitet die neue Ansicht leise 12 px von rechts herein, eine Ebene hinauf von links, quer
// bleibt es beim reinen Einblenden. Verschoben wird über `left` mit `position: relative` NUR
// während der Animation — das macht <main> nicht zum Bezugsrahmen für position:fixed (anders
// als transform). Nach dem Ende fällt die Klasse wieder weg.
export const KLASSEN = { quer: 'mp-einblenden', tiefer: 'mp-einblenden-tiefer', hinauf: 'mp-einblenden-hinauf' };

export function blendeEin(el, { zurueck = false, richtung = 'quer' } = {}) {
  if (!el || zurueck || !el.classList) return false;
  const klasse = KLASSEN[richtung] || KLASSEN.quer;
  el.classList.remove(...Object.values(KLASSEN));
  void el.offsetWidth; // Animation neu starten, auch wenn die Klasse schon sass
  el.classList.add(klasse);
  if (klasse !== KLASSEN.quer && el.addEventListener) {
    el.addEventListener('animationend', () => el.classList.remove(klasse), { once: true });
  }
  return true;
}
