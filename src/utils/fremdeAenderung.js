// K116 · Hat ein ANDERER Maloja-Tab den gespeicherten Stand geändert?
//
// Das `storage`-Ereignis kommt nur in den übrigen Tabs desselben Ursprungs an, nie im
// schreibenden selbst. Zählt nur, was das Auto-Save dieses Tabs sonst überschriebe:
// die Angaben und die Dokumentliste, dazu `localStorage.clear()` (Ereignis mit `key`
// null). Einstellungen (Sprache, Thema, …) und das Lösch-Signal zählen nicht — das
// Lösch-Signal hat seinen eigenen Weg in main.jsx.
//
// Seit Tresor 2b-UI §1 hört dies über die Speicher-Schicht (utils/persoenlicherSpeicher.js),
// nicht mehr selbst am `storage`-Ereignis.
import { abonnieren } from './persoenlicherSpeicher.js';

export const FREMD_RELEVANT = ['or5_data', 'or5_docs'];

// Ruft `fn` bei jeder fremden Änderung. Gibt die Abmeldung zurück.
export const abonniereFremdeAenderung = (fn) => {
  const abmeldungen = FREMD_RELEVANT.map((key) => abonnieren(key, fn));
  return () => abmeldungen.forEach((ab) => ab());
};
