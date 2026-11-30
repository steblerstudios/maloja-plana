import React, { useEffect } from 'react';
import { duration, space, radius } from '../config/tokens.js';
import { MarkenLogo } from './MarkenLogo.jsx';

// Erster Auftritt (30.11.2026, Vorbild tcm-kompass «Himmel der Stunde»; wann er läuft:
// utils/auftritt.js). Für Maloja: das Licht der Tageszeit über den Bergen. Erst das Licht,
// dann steigen drei Bergketten nacheinander auf, dann das Logo. Danach geht der Grund leise
// weg und gibt die Übersicht frei. Reine Gestaltung, keine Aussage, nichts gespeichert.
// Material, kein Effekt (Regel G): deckender Grund `palette.bg`, flache Formen, kein Glas,
// kein Schatten. Zeiten nur aus `duration`, Kurve aus `--mp-ease-default` (tokens.css
// `.mp-auftritt*`). Antippen oder eine Taste überspringt. Für Screenreader stumm
// (`aria-hidden`): die Übersicht darunter ist schon da.
// Wächter: src/utils/__tests__/auftritt.test.js (Regel und Bild)

// Ab hier geht der Grund (CSS `mp-auftritt-weg` beginnt zur selben Zeit), danach ist er weg.
export const FREI = 3 * duration.cinematic + duration.slow + duration.fast; // 2350 ms
// Weg geht schneller als Kommen (Regel E, etwa ⅔): `slow` statt `cinematic`.
export const ENDE = FREI + duration.slow;

/** Licht der Stunde: Sonne oder Mond, Lage über dem Horizont (x, y im Bild 0–320 × 0–200). Rein. */
export function lichtDerStunde(stunde) {
  if (stunde >= 6 && stunde < 10) return { art: 'sonne', x: 84, y: 118 };
  if (stunde >= 10 && stunde < 17) return { art: 'sonne', x: 168, y: 58 };
  if (stunde >= 17 && stunde < 21) return { art: 'sonne', x: 240, y: 122 };
  return { art: 'mond', x: 226, y: 62 };
}

// Luftperspektive: alle Ketten in `mid`, die fernen blasser. Über die ganze Breite, damit
// das Bild nicht als Kasten in der Mitte steht.
const KETTEN = [
  { d: 'M0 200 L0 132 L52 96 L96 124 L150 74 L206 118 L252 88 L320 128 L320 200 Z', deckung: 0.16 },
  { d: 'M0 200 L0 156 L64 118 L118 150 L176 106 L236 148 L284 124 L320 146 L320 200 Z', deckung: 0.28 },
  { d: 'M0 200 L0 176 L82 140 L140 170 L204 134 L268 172 L320 158 L320 200 Z', deckung: 0.42 },
];

export default function Auftritt({ palette, jetzt = new Date(), onFertig }) {
  useEffect(() => {
    const ende = setTimeout(onFertig, ENDE);
    const taste = () => onFertig();
    window.addEventListener('keydown', taste);
    return () => { clearTimeout(ende); window.removeEventListener('keydown', taste); };
  }, [onFertig]);

  const licht = { ...lichtDerStunde(jetzt.getHours()) };
  licht.r = licht.art === 'sonne' ? 18 : 13;
  const lichtFarbe = licht.art === 'sonne' ? palette.sand : palette.mid;
  return React.createElement('div', {
    className: 'mp-auftritt', 'aria-hidden': 'true', onClick: onFertig,
    style: { background: palette.bg, '--mp-auftritt-frei': FREI + 'ms' },
  },
    // Band über die ganze Breite: die Ketten dehnen sich (`none`), das Licht bleibt rund,
    // weil es kein Teil der gedehnten Zeichnung ist, sondern in Prozent darüber steht.
    React.createElement('div', { style: { position: 'relative', width: '100vw', height: '34vh', minHeight: '160px' } },
      React.createElement('span', {
        className: 'mp-auftritt-licht',
        style: {
          position: 'absolute', left: (licht.x / 320 * 100) + '%', top: (licht.y / 200 * 100) + '%',
          width: licht.r * 2 + 'px', height: licht.r * 2 + 'px', margin: -licht.r + 'px 0 0 ' + -licht.r + 'px',
          borderRadius: radius.full + 'px', background: lichtFarbe, opacity: licht.art === 'sonne' ? 0.85 : 0.7,
        },
      }),
      React.createElement('svg', { viewBox: '0 0 320 200', preserveAspectRatio: 'none', style: { position: 'absolute', inset: 0, width: '100%', height: '100%' } },
        ...KETTEN.map((k, i) => React.createElement('path', {
          key: i, className: 'mp-auftritt-kette', d: k.d, fill: palette.mid, fillOpacity: k.deckung,
          style: { animationDelay: (duration.normal + i * duration.slow) + 'ms' },
        })),
      ),
    ),
    React.createElement('div', { className: 'mp-auftritt-name', style: { marginTop: space.xl + 'px' } },
      React.createElement(MarkenLogo, { palette, breite: 200 })),
  );
}
