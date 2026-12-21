// Bugsuche 09.11.2026, Fund 2 · Merkliste und Kalender übernehmen Änderungen aus einem
// anderen Tab, statt sie mit der eigenen, beim Öffnen geladenen Liste zu überschreiben.
//
// Nachstellen (vor dem Fix): Tab A zeigt die Merkliste. Tab B legt über «merken» einen
// Punkt an. In Tab A wird ein Punkt abgehakt → saveTodos(eigene) schreibt die alte Liste,
// der Punkt aus Tab B ist weg. Beim Kalender gleich (or5_reminders).
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const lies = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

// Seit Tresor 2b-UI §1 hört der Hook über die Speicher-Schicht. Welche Ereignisse
// zählen (genau dieser Schlüssel, clear() mit key null, andere Schlüssel nicht), belegt
// utils/__tests__/persoenlicherSpeicher.test.js › abonnieren — dieselben drei Fälle,
// die hier bis dahin am eigenen Handler standen.
describe('useFremdeListe hört über die Speicher-Schicht', () => {
  it('abonniert genau den Schlüssel und lädt die Liste neu', () => {
    const src = lies('hooks/useFremdeListe.js');
    expect(src).toMatch(/import \{ abonnieren \} from '\.\.\/utils\/persoenlicherSpeicher\.js';/);
    expect(src).toMatch(/return abonnieren\(key, \(\) => ref\.current\.setzen\(ref\.current\.laden\(\)\)\);/);
    expect(src).not.toMatch(/addEventListener\('storage'/);
  });
});

describe('die Listen hängen sich an', () => {
  it('MerklisteView übernimmt or5_merkliste aus anderen Tabs, nicht im Beispiel', () => {
    const src = lies('MerklisteView.jsx');
    expect(src).toMatch(/useFremdeListe\(\s*'or5_merkliste'\s*,\s*loadTodos\s*,\s*setEigene\s*,\s*!punkte && !vorlaeufig\s*\)/);
  });

  it('CalendarReminders übernimmt or5_reminders und or5_merkliste, nicht im Beispiel', () => {
    const src = lies('CalendarReminders.jsx');
    expect(src).toMatch(/useFremdeListe\(\s*'or5_reminders'\s*,\s*loadReminders\s*,\s*setReminders\s*,\s*!vorlaeufig\s*\)/);
    expect(src).toMatch(/useFremdeListe\(\s*'or5_merkliste'\s*,\s*loadTodos\s*,\s*setTodos\s*,\s*!vorlaeufig\s*\)/);
  });
});
