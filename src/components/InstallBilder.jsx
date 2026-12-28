import React from 'react';

// ─── Bilder zur geführten Installations-Anleitung ─────────────────────────────
//
// Ein kleines, selbst gezeichnetes Handy je Schritt, auf dem die Stelle zum Tippen
// markiert ist (Rundgang Grössen/Weissraum, 28.11.2026: «wie ein Tutorial visuell»).
//
// Bewusst nur Andeutung: keine Screenshots, keine Marken-Zeichen, keine nachgebaute
// Oberfläche von Apple oder Google. Apple und Google verschieben ihre Knöpfe von
// Version zu Version — die genaue Anleitung bleibt der Text daneben. Darum steht im
// Bild auch keine Schrift: nichts, was veraltet, übersetzt oder unter 14 px rutscht.
//
// Jede Farbe kommt ausdrücklich aus der Palette (Dunkelmodus, src/CLAUDE.md).
// Die Bilder sind Schmuck zum Text: `aria-hidden`, der Text trägt die Aussage.

const B = 120; // Zeichenfläche: 120 × 220, gezeigt in 1:1 (kein Massstab, keine Schrift)
const H = 220;

// Rahmen und leere Seite. `kinder` liegen über dem Bildschirm.
const Handy = ({ palette, kinder }) =>
  React.createElement('svg', {
    viewBox: `0 0 ${B} ${H}`, width: B, height: H,
    'aria-hidden': 'true', focusable: 'false',
    style: { display: 'block', flexShrink: 0 },
  },
    React.createElement('rect', {
      x: 2, y: 2, width: B - 4, height: H - 4, rx: 18,
      fill: palette.surface, stroke: palette.mid, strokeWidth: 2,
    }),
    // Ruhige Inhaltszeilen der Seite (Andeutung: «eine Website ist offen»)
    [40, 52, 64, 84, 96, 108].map((y, i) => React.createElement('rect', {
      key: 'z' + i, x: 14, y, width: i % 3 === 2 ? 56 : 88, height: 5, rx: 2.5, fill: palette.border,
    })),
    kinder
  );

// Die Markierung: ein Ring um die Stelle zum Tippen.
const Ring = ({ palette, cx, cy, r = 13 }) =>
  React.createElement('circle', {
    cx, cy, r, fill: 'none', stroke: palette.sand, strokeWidth: 2.5,
  });

// Für breite Ziele (ein Eintrag in einer Liste): ein Rahmen statt eines Kreises.
const Rahmen = ({ palette, x, y, width, height }) =>
  React.createElement('rect', {
    x, y, width, height, rx: 7, fill: 'none', stroke: palette.sand, strokeWidth: 2.5,
  });

const Flaeche = (palette, props, an) => React.createElement('rect', {
  ...props, fill: an ? palette.sand : palette.up, stroke: an ? palette.sand : palette.border, strokeWidth: 1.5,
});

// ── iPhone: Adresszeile und Leiste unten ─────────────────────────────────────
const iosLeiste = (palette, markiert) => {
  const y = 190;
  const xs = [22, 41, 60, 79, 98]; // zurück · vor · teilen · lesezeichen · tabs
  return React.createElement('g', { key: 'leiste' },
    Flaeche(palette, { x: 12, y: 164, width: 96, height: 14, rx: 7 }, markiert === 'adresse'),
    xs.map((x, i) => i === 2
      // Teilen: ein Quadrat mit einem Pfeil nach oben (wie im Text beschrieben)
      ? React.createElement('g', { key: 'k' + i, fill: 'none', stroke: markiert === 'teilen' ? palette.sand : palette.mid, strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' },
        React.createElement('path', { d: `M${x - 4} ${y - 2} h-1.5 v8 h11 v-8 h-1.5` }),
        React.createElement('path', { d: `M${x} ${y + 2} v-9 M${x - 3} ${y - 4} l3 -3 l3 3` }))
      : React.createElement('circle', { key: 'k' + i, cx: x, cy: y, r: 2.5, fill: palette.mid })),
    markiert === 'adresse' && React.createElement(Ring, { palette, cx: 60, cy: 171, r: 16 }),
    markiert === 'teilen' && React.createElement(Ring, { palette, cx: 60, cy: 189 })
  );
};

// Das Teilen-Blatt, von unten aufgezogen, mit Einträgen; einer ist markiert.
const iosBlatt = (palette) => React.createElement('g', { key: 'blatt' },
  React.createElement('rect', { x: 4, y: 96, width: B - 8, height: H - 100, rx: 14, fill: palette.up, stroke: palette.border, strokeWidth: 1.5 }),
  [118, 140, 162, 184].map((y, i) => {
    const an = i === 2;
    return React.createElement('g', { key: 'e' + i },
      React.createElement('rect', { x: 14, y: y - 8, width: 92, height: 16, rx: 5, fill: an ? palette.sand : palette.surface, stroke: an ? palette.sand : palette.border, strokeWidth: 1 }),
      React.createElement('rect', { x: 20, y: y - 2, width: an ? 48 : 40, height: 4, rx: 2, fill: an ? palette.onSand : palette.border }),
      // Rechts im markierten Eintrag: ein Quadrat mit Plus («hinzufügen»)
      an
        ? React.createElement('g', { fill: 'none', stroke: palette.onSand, strokeWidth: 1.5, strokeLinecap: 'round' },
          React.createElement('rect', { x: 92, y: y - 5, width: 10, height: 10, rx: 2 }),
          React.createElement('path', { d: `M97 ${y - 2.5} v5 M94.5 ${y} h5` }))
        : React.createElement('circle', { cx: 97, cy: y, r: 3, fill: palette.border })
    );
  }),
  React.createElement(Rahmen, { palette, x: 9, y: 149, width: 102, height: 26 })
);

// Bestätigen: oben rechts der Knopf, in der Mitte das künftige App-Zeichen.
const iosHinzufuegen = (palette) => React.createElement('g', { key: 'hinzu' },
  React.createElement('rect', { x: 4, y: 20, width: B - 8, height: H - 28, rx: 14, fill: palette.up, stroke: palette.border, strokeWidth: 1.5 }),
  React.createElement('rect', { x: 14, y: 32, width: 22, height: 8, rx: 4, fill: palette.border }),
  React.createElement('rect', { x: 78, y: 30, width: 30, height: 12, rx: 6, fill: palette.sand }),
  React.createElement(Ring, { palette, cx: 93, cy: 36, r: 19 }),
  // App-Zeichen: abgerundetes Quadrat mit einer Bergkante (Andeutung, kein Logo)
  React.createElement('rect', { x: 44, y: 76, width: 32, height: 32, rx: 8, fill: palette.surface, stroke: palette.mid, strokeWidth: 1.5 }),
  React.createElement('path', { d: 'M49 101 l8 -10 l5 6 l4 -4 l6 8', fill: 'none', stroke: palette.sageDeep, strokeWidth: 1.8, strokeLinejoin: 'round', strokeLinecap: 'round' }),
  React.createElement('rect', { x: 40, y: 118, width: 40, height: 5, rx: 2.5, fill: palette.border })
);

// ── Android: Adresszeile oben, drei Punkte rechts ────────────────────────────
const androidKopf = (palette, markiert) => React.createElement('g', { key: 'kopf' },
  Flaeche(palette, { x: 10, y: 16, width: 84, height: 14, rx: 7 }, markiert === 'adresse'),
  [18, 23, 28].map((y) => React.createElement('circle', {
    key: 'p' + y, cx: 106, cy: y, r: 2, fill: markiert === 'punkte' ? palette.sand : palette.mid,
  })),
  markiert === 'adresse' && React.createElement(Ring, { palette, cx: 52, cy: 23, r: 16 }),
  markiert === 'punkte' && React.createElement(Ring, { palette, cx: 106, cy: 23, r: 11 })
);

const androidMenue = (palette) => React.createElement('g', { key: 'menue' },
  React.createElement('rect', { x: 40, y: 12, width: 74, height: 116, rx: 8, fill: palette.up, stroke: palette.border, strokeWidth: 1.5 }),
  [28, 46, 64, 82, 100].map((y, i) => {
    const an = i === 3;
    return React.createElement('g', { key: 'm' + i },
      an && React.createElement('rect', { x: 44, y: y - 8, width: 66, height: 16, rx: 4, fill: palette.sand }),
      React.createElement('circle', { cx: 52, cy: y, r: 3, fill: an ? palette.onSand : palette.border }),
      React.createElement('rect', { x: 60, y: y - 2, width: an ? 44 : 36, height: 4, rx: 2, fill: an ? palette.onSand : palette.border })
    );
  }),
  React.createElement(Rahmen, { palette, x: 40, y: 69, width: 74, height: 26 })
);

const androidBestaetigen = (palette) => React.createElement('g', { key: 'dialog' },
  React.createElement('rect', { x: 4, y: 4, width: B - 8, height: H - 8, rx: 16, fill: palette.text, opacity: 0.12 }),
  React.createElement('rect', { x: 12, y: 72, width: 96, height: 76, rx: 10, fill: palette.up, stroke: palette.border, strokeWidth: 1.5 }),
  React.createElement('rect', { x: 22, y: 84, width: 18, height: 18, rx: 5, fill: palette.surface, stroke: palette.mid, strokeWidth: 1.2 }),
  React.createElement('path', { d: 'M25 99 l5 -7 l3 4 l3 -3 l3 6', fill: 'none', stroke: palette.sageDeep, strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' }),
  React.createElement('rect', { x: 46, y: 88, width: 50, height: 5, rx: 2.5, fill: palette.border }),
  React.createElement('rect', { x: 46, y: 97, width: 34, height: 4, rx: 2, fill: palette.border }),
  React.createElement('rect', { x: 40, y: 124, width: 26, height: 12, rx: 6, fill: 'none', stroke: palette.border, strokeWidth: 1.2 }),
  React.createElement('rect', { x: 72, y: 124, width: 28, height: 12, rx: 6, fill: palette.sand }),
  React.createElement(Ring, { palette, cx: 86, cy: 130, r: 18 })
);

// Ein Bild je Schritt, in derselben Reihenfolge wie `install.schritte.<gerät>`.
// Fehlt ein Bild (eine Sprache hätte mehr Schritte), zeigt die Führung keines.
export const INSTALL_BILDER = {
  ios: [
    (p) => iosLeiste(p, 'adresse'),
    (p) => iosLeiste(p, 'teilen'),
    (p) => iosBlatt(p),
    (p) => iosHinzufuegen(p),
  ],
  android: [
    (p) => androidKopf(p, 'adresse'),
    (p) => androidKopf(p, 'punkte'),
    (p) => [androidKopf(p, null), androidMenue(p)],
    (p) => androidBestaetigen(p),
  ],
};

export const hatBilder = (kennung) => Array.isArray(INSTALL_BILDER[kennung]);

export const InstallBild = ({ kennung, schritt, palette }) => {
  const zeichne = (INSTALL_BILDER[kennung] || [])[schritt];
  if (!zeichne) return null;
  return React.createElement(Handy, { palette, kinder: zeichne(palette) });
};

export default InstallBild;
