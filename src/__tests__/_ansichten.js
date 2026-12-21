// Wie zeichnet main.jsx eine Ansicht? — für Quelltext-Tests (Ansichts-Register Stufe 1, 29.11.2026).
//
// Zwei Formen stehen in main.jsx:
//   • Eintrag in der Tabelle ANSICHTEN:  `name: [Komponente, 'data onNavigate …'],`  (nur Standard-Angaben)
//   • eigene Zeile in der Render-Kette:  `view === 'name' && React.createElement(Komponente, { … })`
// Tests sollen nicht wissen müssen, welche Form eine Ansicht gerade hat. Diese Helfer beantworten
// «gibt es sie?», «welche Komponente?» und «bekommt sie Prop X?» für beide Formen.

// → { komponente, quelle: 'tabelle', angaben: ['palette','t',…] }
//   | { komponente, quelle: 'kette', zeile: '<Rest der Zeile nach dem «{»>' }
//   | null
export function ansichtInMain(main, view) {
  const block = main.match(/const ANSICHTEN = \{([\s\S]*?)\n\};/);
  if (block) {
    const m = block[1].match(new RegExp('^\\s+' + view + ": \\[(\\w+), '([^']*)'\\],", 'm'));
    if (m) return { komponente: m[1], quelle: 'tabelle', angaben: ['palette', 't', ...m[2].split(' ')] };
  }
  const k = main.match(new RegExp("view === '" + view + "' && React\\.createElement\\((\\w+), \\{([^\\n]*)"));
  if (k) return { komponente: k[1], quelle: 'kette', zeile: k[2] };
  return null;
}

// Alle Ansichten der Tabelle als { name: { komponente, angaben } }.
export function tabelle(main) {
  const block = main.match(/const ANSICHTEN = \{([\s\S]*?)\n\};/);
  if (!block) return {};
  const aus = {};
  for (const [, name, komponente, angaben] of block[1].matchAll(/^\s+(\w+): \[(\w+), '([^']*)'\],/gm)) {
    aus[name] = { komponente, angaben: angaben.split(' ') };
  }
  return aus;
}

// Bekommt die Ansicht diesen Prop? Tabelle: Name steht im Eintrag. Kette: «prop,», «prop }» oder «prop:» in der Zeile.
export function bekommt(main, view, prop) {
  const a = ansichtInMain(main, view);
  if (!a) return false;
  if (a.quelle === 'tabelle') return a.angaben.includes(prop);
  return new RegExp('(?:^|[\\s,{])' + prop + '(?:\\s*[,}:])').test(a.zeile);
}
