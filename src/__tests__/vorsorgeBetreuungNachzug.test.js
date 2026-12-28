import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import de from '../i18n/de.js';
import fr from '../i18n/fr.js';
import it_ from '../i18n/it.js';
import en from '../i18n/en.js';
import rm from '../i18n/rm.js';

// Nachzug zur Fachprüfung vom 27.12.2026 (PR 968): drei Befunde, je ein Wächter.
const quelle = fs.readFileSync(path.resolve(__dirname, '..', 'VorsorgeRechner.jsx'), 'utf8');
const texte = (wert) => (typeof wert === 'string' ? [wert] : [wert.sie, wert.du]);

describe('Betreuungsgutschrift: Nachzug der Fachprüfung', () => {
  // AHVG Art. 29septies Abs. 6 teilt «während der Kalenderjahre der Ehe». Geteilt wird auch nach Scheidung
  // oder Verwitwung (gutschriftTeilen); die Frage darf darum nicht nach der heutigen Ehe fragen, sonst
  // halbiert ein folgerichtiges «Nein» den Anteil zu Unrecht.
  it('die Frage nach der mitbetreuenden Person fragt nach den Betreuungsjahren, nicht nach heute', () => {
    for (const s of texte(de.vr.partnerBetreutMit)) {
      expect(s).toContain('in den Betreuungsjahren');
      expect(s).not.toMatch(/verheiratet (sind|bist)/);
    }
    for (const s of texte(fr.vr.partnerBetreutMit)) expect(s).toMatch(/étie?z|étais/);
    for (const s of texte(it_.vr.partnerBetreutMit)) expect(s).toMatch(/\b(era|eri)\b/);
    for (const s of texte(en.vr.partnerBetreutMit)) expect(s).toContain('were married');
    for (const s of texte(rm.vr.partnerBetreutMit)) expect(s).toContain('eras');
  });

  it('nennt in allen fünf Sprachen auch die eingetragene Partnerschaft', () => {
    const wort = [[de, 'eingetragener Partnerschaft'], [fr, 'partenariat enregistré'], [it_, 'unione domestica registrata'],
      [en, 'registered partnership'], [rm, 'partenadi registrà']];
    for (const [sprache, begriff] of wort) {
      for (const s of texte(sprache.vr.partnerBetreutMit)) expect(s).toContain(begriff);
    }
  });

  // Der heutige AHV-Startpunkt im Zukunftsbild rechnet mit Anzahl und Schalter; fehlen sie in der
  // Abhängigkeitsliste, bleibt er nach einer Änderung auf dem alten Wert stehen.
  it('jede Berechnung, die betreuendeAnzahl übergibt, führt beide Werte in ihrer Abhängigkeitsliste', () => {
    const bloecke = quelle.split('useMemo(').slice(1);
    const betroffen = bloecke.filter((b) => {
      const ende = b.indexOf('\n  }, [');
      return ende > -1 && b.slice(0, ende).includes('betreuendeAnzahl: parsedBetreuendeAnzahl');
    });
    expect(betroffen.length).toBeGreaterThanOrEqual(3);
    for (const b of betroffen) {
      const start = b.indexOf('\n  }, [');
      const liste = b.slice(start, b.indexOf(']', start));
      expect(liste).toContain('parsedBetreuendeAnzahl');
      expect(liste).toContain('partnerBetreutMit');
    }
  });

  // Ein fehlgeleitetes Ersetzen hatte den Satz zu ZGB Art. 374 im Vorsorgeauftrag verdoppelt.
  it('kein verdoppelter Satzteil im englischen Text zum Vorsorgeauftrag', () => {
    const roh = fs.readFileSync(path.resolve(__dirname, '..', 'i18n', 'en.js'), 'utf8');
    expect(roh).not.toContain('registered partnership with or in a registered partnership with');
  });
});
