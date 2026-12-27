// Bugsuche 09.11.2026, Fund 2 · Listen, die ganz geschrieben werden (Merkliste, Kalender),
// übernehmen Änderungen aus einem ANDEREN Maloja-Tab. Sonst hielt ein Tab die Liste vom
// Öffnen fest, und die nächste Änderung dort überschrieb, was der andere Tab dazugelegt
// hatte. K116 (fremdeAenderung.js) schützt nur Angaben und Dokumente; dies ergänzt es für
// die zwei Listen.
//
// Gehört wird über die Speicher-Schicht (utils/persoenlicherSpeicher.js, Tresor 2b-UI §1):
// sie meldet Änderungen an genau diesem Schlüssel aus anderen Tabs und `localStorage.clear()`.
// Schreibt dieser Tab danach dieselbe Liste zurück, ändert sich der Wert nicht und es
// entsteht kein Ping-Pong.
import { useEffect, useRef } from 'react';
import { abonnieren } from '../utils/persoenlicherSpeicher.js';

// aktiv=false (Beispiel, Ausprobieren, von aussen gereichte Liste): nichts übernehmen.
export const useFremdeListe = (key, laden, setzen, aktiv = true) => {
  const ref = useRef({ laden, setzen });
  ref.current = { laden, setzen };
  useEffect(() => {
    if (!aktiv || typeof window === 'undefined') return undefined;
    return abonnieren(key, () => ref.current.setzen(ref.current.laden()));
  }, [key, aktiv]);
};
