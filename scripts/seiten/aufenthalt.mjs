// ─── Hintergrundseite: Aufenthalt in der Schweiz ─────────────────────────────
//
// Konzept, Prüfung und alle Entscheide: docs/entscheide/erklaerseite-aufenthalt-2026-12.md
// (G1 bis G7, 06./07.12.2026). Gebaut auf Freigabe von Stebler Studios am 10.12.2026.
// Am 27.12.2026 Satz für Satz am Fedlex-Wortlaut nachgelesen, mit den Fassungen ab 1.1.2027 verglichen
// (die zitierten Artikel bleiben gleich) und die Befunde aus Sprach-, Barrierefreiheits-, Fach- und
// Rechtsprüfung eingearbeitet.
//
// Warum eine Hintergrundseite und keine Erklärseite aus seiten-inhalt.mjs: Entscheid G6
// «Deutsch, Übersetzung vormerken». Erklärseiten müssen in allen fünf Sprachen bestehen
// (erklaerseitenSprachen.test.js); diese Seite gibt es nur auf Deutsch, bis eine
// Übersetzung gegengelesen ist, und sie braucht nummerierte Belege je Aussage.
//
// Herkunft des Textes: die fachgeprüften App-Texte `bewilligung.*`, `zuzug.*`,
// `einbuergerung.*`, `asyl.*`, `wegzug.*` in src/i18n/de.js, dazu die am Konzept
// gegengelesenen Antworten (swiss-precision-pruefer und rechts-pruefer, 06.12.2026).
// Neu gegenüber der App: AIG Art. 2, 43, 63, 83, 97; AsylG Art. 102f, 102l; BüV Art. 23
// Abs. 2; die 26 kantonalen Wohnsitzfristen (Anhang des Konzepts, gegengeprüft 07.12.2026).
//
// Zahlen: keine Frankenbeträge. Fristen in Tagen und Jahren stehen da, wo das Gesetz
// sie nennt. Asyl-Fristen bewusst ohne Zahl als Handlungsanweisung (Rechtsprüfung S2).
// ─────────────────────────────────────────────────────────────────────────────

import de from '../../src/i18n/de.js';
import { appBeispiel } from '../seiten-ziele.mjs';

const FED = (eli) => `https://www.fedlex.admin.ch/eli/cc/${eli}/de`;

// ─── Kantonale Wohnsitzfristen für die ordentliche Einbürgerung (BüG Art. 18) ──
// Erhoben 06.12.2026 aus den amtlichen Sammlungen, gegengeprüft 07.12.2026
// (Konzept, Anhang G5). `kanton`/`gemeinde`: Text für die Tabelle, null = das Gesetz
// nennt keine eigene Frist. `mind`: die längere der beiden, in Jahren.
export const FRISTEN = [
  { k: 'ZH', kanton: null, gemeinde: '2', mind: 2, bed: 'seit zwei Jahren bei der Gesuchstellung; unter 25 genügen zwei Jahre im Kanton', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), LS 141.1, § 5', url: 'https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-141_1-2021_11_15-2023_07_01-121.html', fassung: 'Fassung vom 1.7.2023' },
  { k: 'BE', kanton: null, gemeinde: '2', mind: 2, bed: 'ununterbrochen', erlass: 'Gesetz über das Kantons- und Gemeindebürgerrecht (KBüG), BSG 121.1, Art. 11 und 12', url: 'https://www.belex.sites.be.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.9.2026' },
  { k: 'LU', kanton: null, gemeinde: '3', mind: 3, bed: 'drei der letzten fünf Jahre vor dem Gesuch, und mindestens ein Jahr ununterbrochen unmittelbar vor der Einbürgerung', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), SRL Nr. 2, §§ 17 und 18', url: 'https://srl.lu.ch/app/de/texts_of_law/2', fassung: 'Fassung vom 1.1.2018' },
  { k: 'UR', kanton: null, gemeinde: '5', mind: 5, bed: 'die letzten fünf Jahre ununterbrochen', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), RB 1.4121, Art. 4', url: 'https://rechtsbuch.ur.ch/app/de/texts_of_law/1.4121', fassung: 'Fassung vom 1.1.2018' },
  { k: 'SZ', kanton: null, gemeinde: '5', mind: 5, bed: 'ununterbrochen bei der Einreichung', erlass: 'Bürgerrechtsgesetz (KBüG), SRSZ 110.100, § 3', url: 'https://www.sz.ch/public/upload/assets/3640/110_100.pdf', fassung: 'Fassung vom 1.1.2014' },
  { k: 'OW', kanton: '5', gemeinde: '5', mind: 5, bed: 'unmittelbar vor dem Gesuch, ununterbrochen, im Kanton und in derselben Gemeinde', erlass: 'Bürgerrechtsgesetz (BRG), GDB 111.2, Art. 5', url: 'https://gdb.ow.ch/app/de/texts_of_law/111.2', fassung: 'Fassung vom 1.9.2023' },
  { k: 'NW', kanton: '5', gemeinde: '5', mind: 5, bed: 'unmittelbar vor dem Gesuch, ununterbrochen', erlass: 'Kantonales Bürgerrechtsgesetz (kBüG), NG 121.1, Art. 6', url: 'https://gesetze.nw.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.1.2026' },
  { k: 'GL', kanton: '5', gemeinde: '3', mind: 5, bed: 'im Kanton insgesamt; in der Gemeinde die letzten drei Jahre ohne Unterbruch', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), GS I C/12/2, Art. 8', url: 'https://gesetze.gl.ch/app/de/texts_of_law/I-C.12.2', fassung: 'Fassung vom 1.1.2023' },
  { k: 'ZG', kanton: '5', gemeinde: '3', mind: 5, bed: 'in der Gemeinde die letzten drei Jahre ununterbrochen', erlass: 'Bürgerrechtsgesetz, BGS 121.3, § 10', url: 'https://bgs.zg.ch/app/de/texts_of_law/121.3', fassung: 'Fassung vom 1.1.2025' },
  { k: 'FR', kanton: '3', gemeinde: 'höchstens 3', mind: 3, bed: 'zwei der drei Jahre in den letzten fünf Jahren vor dem Gesuch; wie lange in der Gemeinde, legt die Gemeinde fest', erlass: 'Gesetz über das freiburgische Bürgerrecht (BRG), SGF 114.1.1, Art. 9', url: 'https://bdlf.fr.ch/app/de/texts_of_law/114.1.1', fassung: 'Fassung vom 1.1.2024' },
  { k: 'SO', kanton: '4', gemeinde: '2', mind: 4, bed: 'im Kanton zwei der vier Jahre unmittelbar vor dem Gesuch', erlass: 'Bürgerrechtsgesetz, BGS 112.11, §§ 14 und 18', url: 'https://bgs.so.ch/app/de/texts_of_law/112.11', fassung: 'Fassung vom 1.1.2024' },
  { k: 'BS', kanton: null, gemeinde: '2', mind: 2, bed: 'ununterbrochen', erlass: 'Bürgerrechtsgesetz (BüRG), SG 121.100, § 3', url: 'https://www.gesetzessammlung.bs.ch/app/de/texts_of_law/121.100', fassung: 'Fassung vom 1.7.2026' },
  { k: 'BL', kanton: '5', gemeinde: '2 bis 5', mind: 5, bed: 'vor der Einreichung des Gesuchs; wie lange in der Gemeinde, legt die Gemeinde fest', erlass: 'Bürgerrechtsgesetz, SGS 110, § 8', url: 'https://bl.clex.ch/app/de/texts_of_law/110', fassung: 'Fassung vom 1.1.2018' },
  { k: 'SH', kanton: null, gemeinde: '2', mind: 2, bed: 'ohne Unterbruch', erlass: 'Bürgerrechtsgesetz, SHR 141.100, Art. 7', url: 'https://rechtsbuch.sh.ch/app/de/texts_of_law/141.100', fassung: 'Fassung vom 1.1.2023' },
  { k: 'AR', kanton: null, gemeinde: '3', mind: 3, bed: 'in derselben Gemeinde', erlass: 'Gesetz über das Landrecht und das Gemeindebürgerrecht, bGS 121.1, Art. 4', url: 'https://ar.clex.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.1.2013' },
  { k: 'AI', kanton: '5', gemeinde: null, mind: 5, bed: 'davon zwei Jahre unmittelbar und ununterbrochen vor der Einbürgerung', erlass: 'Landsgemeindebeschluss über die Erteilung des Bürgerrechtes, GS 141.000, Art. 1', url: 'https://ai.clex.ch/app/de/texts_of_law/141.000', fassung: 'Art. 1 in Kraft seit 1.1.1997' },
  { k: 'SG', kanton: '5', gemeinde: '5', mind: 5, bed: 'die letzten fünf Jahre ununterbrochen im Kanton und in der politischen Gemeinde', erlass: 'Gesetz über das St.Galler Bürgerrecht (BRG), sGS 121.1, Art. 9', url: 'https://www.gesetzessammlung.sg.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.1.2018' },
  { k: 'GR', kanton: null, gemeinde: '5', mind: 5, bed: 'davon zwei Jahre unmittelbar vor dem Gesuch; die Bürgergemeinde kann bis zu fünf Jahre ohne Unterbruch verlangen', erlass: 'Bürgerrechtsgesetz des Kantons Graubünden (KBüG), BR 130.100, Art. 4', url: 'https://www.gr-lex.gr.ch/app/de/texts_of_law/130.100', fassung: 'Fassung vom 1.1.2026' },
  { k: 'AG', kanton: '5', gemeinde: '3', mind: 5, bed: 'in der Gemeinde ununterbrochen vor der Einreichung', erlass: 'Gesetz über das Kantons- und das Gemeindebürgerrecht (KBüG), SAR 121.200, § 4', url: 'https://gesetzessammlungen.ag.ch/app/de/texts_of_law/121.200', fassung: 'Fassung vom 1.7.2024' },
  { k: 'TG', kanton: '5', gemeinde: '3', mind: 5, bed: 'im Kanton insgesamt; in der Gemeinde ohne Unterbruch', erlass: 'Gesetz über das Kantons- und Gemeindebürgerrecht (KBüG), RB 141.1, § 4', url: 'https://www.rechtsbuch.tg.ch/app/de/texts_of_law/141.1', fassung: 'Fassung vom 1.1.2018' },
  { k: 'TI', kanton: '5', gemeinde: '3', mind: 5, bed: 'in der Gemeinde davon die letzten zwei Jahre ununterbrochen vor dem Gesuch', erlass: 'Legge sulla cittadinanza ticinese e sull\'attinenza comunale (LCCit), RL 141.100, art. 12 e 13', url: 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge/num/4', fassung: 'letzte Änderung 1.9.2021' },
  { k: 'VD', kanton: '2', gemeinde: '1', mind: 2, bed: 'zwei volle Jahre im Kanton, davon das Jahr vor dem Gesuch; ein Jahr in der Gemeinde nur, wenn sie es verlangt', erlass: 'Loi sur le droit de cité vaudois (LDCV), BLV 141.11, art. 12 et 13', url: 'https://prestations.vd.ch/pub/blv-publication/actes/consolide/141.11', fassung: 'Fassung vom 1.1.2018' },
  { k: 'VS', kanton: '5', gemeinde: '3', mind: 5, bed: 'drei Jahre in zwei verschiedenen Gemeinden genügen ebenfalls', erlass: 'Gesetz über das Walliser Bürgerrecht, SGS 141.1, Art. 3', url: 'https://lex.vs.ch/app/de/texts_of_law/141.1', fassung: 'Fassung vom 1.1.2013' },
  { k: 'NE', kanton: '2', gemeinde: null, mind: 2, bed: 'seit zwei Jahren bei der Einreichung', erlass: 'Loi sur le droit de cité neuchâtelois (LDCN), RSN 131.0, art. 14', url: 'https://rsn.ne.ch/DATA/program/books/rsne/htm/131.0.htm', fassung: 'État au 1.1.2026' },
  { k: 'GE', kanton: '2', gemeinde: null, mind: 2, bed: 'tatsächlich im Kanton gewohnt, davon die zwölf Monate vor dem Gesuch', erlass: 'Loi sur le droit de cité genevois (LDCG), rsGE A 4 05, art. 17', url: 'https://silgeneve.ch/legis/data/rsg/rsg_a4_05.htm', fassung: 'in Kraft seit 1.9.2024' },
  { k: 'JU', kanton: null, gemeinde: '2', mind: 2, bed: 'in der Regel unmittelbar vor dem Gesuch', erlass: 'Loi sur le droit de cité (LDC), RSJU 141.1, art. 3', url: 'https://rsju.jura.ch/fr/viewdocument.html?idn=20008&id=34142', fassung: 'Fassung vom 1.1.2013' },
];
if (FRISTEN.length !== 26 || new Set(FRISTEN.map((f) => f.k)).size !== 26) throw new Error('aufenthalt: 26 Kantone erwartet');
for (const f of FRISTEN) {
  if (!(f.mind >= 2 && f.mind <= 5)) throw new Error(`aufenthalt: ${f.k} ausserhalb des Bundesrahmens 2 bis 5 Jahre (BüG Art. 18)`);
  if (!de.cantons[f.k]) throw new Error(`aufenthalt: unbekannter Kanton ${f.k}`);
}

// Kantone, die bei der Sozialhilfe weiter zurückschauen als der Bund (drei Jahre, BüV Art. 7 Abs. 3).
// Am 27.12.2026 am Wortlaut gelesen; nicht abschliessend.
const SOZIALHILFE = {
  AG: '§ 9 Abs. 2: Sozialhilfe in den letzten zehn Jahren', BE: 'Art. 12: zehn Jahre ohne Sozialhilfe', GR: 'Art. 5 Abs. 2: Sozialhilfe der letzten zehn Jahre zurückbezahlt',
  BL: '§ 14: Sozialhilfe in den letzten fünf Jahren', ZG: '§ 5 Abs. 3: Sozialhilfe in den letzten fünf Jahren',
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const nachName = [...FRISTEN].sort((a, b) => de.cantons[a.k].localeCompare(de.cantons[b.k], 'de'));
// Jede Zelle ist für sich lesbar: «Jahre» ausgeschrieben, ein leeres Feld als Satz für Vorlese-Software
// (Barrierefreiheits-Prüfung 10.12.2026). `breit` hält die Kantonsspalte beim Verschieben fest.
const jahre = (z) => (z ? `${esc(z)} ${z === '1' ? 'Jahr' : 'Jahre'}` : '<span aria-hidden="true">–</span><span class="sr-only">keine eigene Frist</span>');
const fristenTabelle = `<div class="tabelle breit" tabindex="0" role="region" aria-label="Mindestwohndauer für die Einbürgerung je Kanton, waagrecht verschiebbar"><table>
          <caption>Mindestwohndauer für die ordentliche Einbürgerung, je Kanton. Ein Strich heisst: keine eigene Frist.</caption>
          <tr><th scope="col">Kanton</th><th scope="col" class="n">mindestens<br>(die längere Frist)</th><th scope="col">im Kanton</th><th scope="col">in der Gemeinde</th><th scope="col">Bedingung</th></tr>
${nachName.map((f) => `          <tr><th scope="row">${esc(de.cantons[f.k])}</th><td class="n">${f.mind} Jahre</td><td>${jahre(f.kanton)}</td><td>${jahre(f.gemeinde)}</td><td>${esc(f.bed)} [[q:kt${f.k}]]</td></tr>`).join('\n')}
        </table></div>`;

const KARTE = '/kantonsatlas/#karte-';

export const AUFENTHALT = {
  pfad: 'aufenthalt',
  titel: 'Aufenthalt in der Schweiz: Bewilligung, Niederlassung, Einbürgerung',
  kicker: 'Aufenthalt erklärt',
  karteTitel: 'Die App führt Sie Schritt für Schritt durch Bewilligung, Umzug, Einbürgerung und Wegzug.',
  brotkrume: 'Aufenthalt',
  beschreibung:
    'Welcher Ausweis was erlaubt, wie man die Bewilligung verlängert, wann die Niederlassung möglich ist und wie die Einbürgerung abläuft. Mit den Wohnsitzfristen aller 26 Kantone.',
  stand: 'Gesetze und Verordnungen des Bundes, gelesen am 27. Dezember 2026; an den hier genannten Artikeln ändern auch die Fassungen ab 1. Januar 2027 nichts. SEM-Weisungen Ausländerbereich Stand 15. Dezember 2026. Kantonale Wohnsitzfristen gelesen im Dezember 2026.',
  // Gesetze ändern sich laufend, die kantonalen Fristen ohne Ankündigung. Halbjährlich nachlesen.
  pruefenBis: '2027-06-30',
  bewegtEinbetten: false,
  schichten: true,
  zahlen: () => ({}),
  bilderQuelle: 'scripts/seiten/aufenthalt.mjs',
  inhaltsverzeichnis: true,
  inhaltTitel: 'Acht Teile und häufige Fragen',
  hinweis:
    'Orientierung, keine Rechtsberatung. Verbindlich sind Gemeinde, kantonales Migrationsamt und Staatssekretariat für Migration (SEM). Stand: Dezember 2026.',
  vorbehalt:
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechtsberatung</strong>. Sie beschreibt die Regel; ob sie für Sie gilt, entscheiden die Behörden im Einzelfall. Massgebend sind der Gesetzestext, der schriftliche Entscheid der Behörde (die Verfügung) und die zuständige Stelle. Fragen Sie im Zweifel eine Beratungsstelle für Migration in Ihrem Kanton.',
  vorspann:
    'Leben Sie ohne Schweizer Pass in der Schweiz, brauchen Sie in der Regel einen Ausländerausweis. Er sagt, wie lange Sie bleiben dürfen und was erlaubt ist. Eine befristete Bewilligung verlängert sich nicht von selbst, und der Weg zum Schweizer Pass führt über ein Gesuch. Diese Seite ordnet die Stufen: ankommen, Bewilligung, Niederlassung, Einbürgerung. Leben Sie ohne Bewilligung hier, wenden Sie sich zuerst an eine Beratungsstelle.',
  abschnitte: [
    {
      id: 'zwei-wege',
      titel: '1. Zwei Wege: mit EU/EFTA-Pass oder ohne',
      bild: `<ul class="zwei" role="list">
          <li><strong>EU und EFTA</strong><span class="leise"> und ihre Familienangehörigen: zuerst die Abkommen über die Freizügigkeit</span></li>
          <li><strong>alle anderen</strong><span class="leise">: das Ausländer- und Integrationsgesetz (AIG)</span></li>
        </ul>`,
      kurz: 'Für Staatsangehörige der EU und der EFTA und ihre Familienangehörigen gelten zuerst die Abkommen über die Freizügigkeit, für alle anderen das Ausländer- und Integrationsgesetz. [[q:aig]]',
      wege: [{ href: appBeispiel('zuzug'), text: 'In der App: Neu in der Schweiz' }],
      html: `
        <p>Für Staatsangehörige der EU und für ihre Familienangehörigen gilt zuerst das Freizügigkeitsabkommen, für Staatsangehörige der EFTA das EFTA-Übereinkommen. Das gilt auch für Familienangehörige, die selbst keinen EU- oder EFTA-Pass haben. Das Ausländer- und Integrationsgesetz gilt für sie nur, wo das Abkommen nichts anderes regelt oder wo das Gesetz günstiger ist. [[q:aig]] [[q:fza]]</p>
        <p>Für alle anderen gilt das Ausländer- und Integrationsgesetz (AIG) mit seiner Verordnung (VZAE). Die meisten Regeln auf dieser Seite stammen aus diesen beiden Erlassen. [[q:aig]] [[q:vzae]]</p>`,
    },
    {
      id: 'ausweise',
      titel: '2. Die Ausweise L, B und C',
      bild: `<ol class="zeit kern" role="list" aria-label="Die Stufen bis zum Schweizer Pass">
          <li><span class="jahr">L</span><span class="was">Kurzaufenthalt, befristet</span></li>
          <li><span class="jahr">B</span><span class="was">Aufenthalt, befristet, auf Gesuch verlängerbar</span></li>
          <li><span class="jahr">C</span><span class="was">Niederlassung, unbefristet</span></li>
          <li><span class="jahr">Pass</span><span class="was">Einbürgerung auf Gesuch</span></li>
        </ol>`,
      kurz: 'L ist kurz und befristet, B ist befristet und lässt sich auf Gesuch verlängern, C ist unbefristet. [[q:aig]]',
      wege: [{ href: appBeispiel('bewilligung'), text: 'In der App: Aufenthaltsbewilligung verlängern' }],
      html: `
        <p>Die Bewilligung ist das Recht, hier zu leben. Der Ausweis ist die Karte dazu. Im Alltag sagt man für beides «B» oder «C».</p>
        <p><strong>L, Kurzaufenthalt:</strong> für befristete Aufenthalte bis zu einem Jahr. Die Bewilligung kann bis zu zwei Jahren verlängert werden. [[q:aig]]</p>
        <p><strong>B, Aufenthalt:</strong> für einen Aufenthalt von mehr als einem Jahr, befristet. Die Bewilligung kann auf Gesuch verlängert werden (Teil 4), wenn es keinen Grund gibt, sie zu widerrufen, also zu entziehen. [[q:aig]]</p>
        <p><strong>C, Niederlassung:</strong> unbefristet und nicht an Bedingungen geknüpft. Die Bewilligung kann aber erlöschen oder entzogen werden (Teil 5 und 8). [[q:aig]]</p>
        <p>Daneben gibt es Ausweise für Asylsuchende, vorläufig Aufgenommene und Schutzbedürftige (N, F, S). Diese gehören zu einem eigenen Verfahren, siehe Teil 7.</p>`,
    },
    {
      id: 'ankommen',
      titel: '3. Ankommen: anmelden und eine Stelle antreten',
      bild: `<ol class="zeit kern" role="list" aria-label="Die ersten Fristen">
          <li><span class="jahr">14 Tage</span><span class="was">bei der Gemeinde anmelden</span></li>
          <li><span class="jahr">vor der Arbeit</span><span class="was">anmelden, wenn eine Bewilligung nötig ist</span></li>
        </ol>`,
      kurz: 'Ziehen Sie in die Schweiz, melden Sie sich innert 14 Tagen nach der Einreise bei der Gemeinde an. Brauchen Sie für die Arbeit eine Bewilligung, melden Sie sich schon vor dem ersten Arbeitstag an. [[q:rhg]] [[q:vzae]] [[q:aig]]',
      wege: [{ href: appBeispiel('zuzug'), text: 'In der App: Neu in der Schweiz, mit Frist im Kalender' }],
      html: `
        <p>Wenn Sie hier wohnen werden, melden Sie sich bei der Einwohnerkontrolle Ihrer Wohngemeinde an, spätestens 14 Tage nach der Einreise. In manchen Kantonen nimmt eine andere Stelle die Anmeldung entgegen; das bestimmt der Kanton. [[q:rhg]] [[q:vzae]] Wer nur zu Besuch kommt und nicht arbeitet, braucht für höchstens drei Monate innerhalb von sechs Monaten keine Anmeldung. [[q:vzae]]</p>
        <p>Brauchen Sie für Ihre Arbeit eine Bewilligung, melden Sie sich schon vor dem ersten Arbeitstag bei der zuständigen Stelle an Ihrem Wohnort an. [[q:aig]]</p>
        <p>Wer ohne EU- oder EFTA-Pass aus dem Ausland zum Arbeiten herkommt, braucht eine Bewilligung. Bei einer Anstellung stellt die Arbeitgeberin oder der Arbeitgeber das Gesuch. [[q:aig]]</p>
        <p>Welche Bewilligung und welche Unterlagen nötig sind, hängt von Staatsangehörigkeit und Zweck des Aufenthalts ab. Auskunft geben die Gemeinde und das kantonale Migrationsamt.</p>`,
    },
    {
      id: 'dranbleiben',
      titel: '4. Dranbleiben: verlängern und Änderungen melden',
      bild: `<ol class="zeit kern" role="list" aria-label="Verlängern und melden">
          <li><span class="jahr">14 Tage vor Ablauf</span><span class="was">Verlängerung spätestens beantragen</span></li>
          <li><span class="jahr">innert 14 Tagen</span><span class="was">Umzug melden</span></li>
          <li><span class="jahr">vor dem Kantonswechsel</span><span class="was">Bewilligung des neuen Kantons</span></li>
        </ol>`,
      kurz: 'Eine befristete Bewilligung verlängert sich nicht von selbst: Das Gesuch muss spätestens 14 Tage vor Ablauf eingereicht sein. [[q:vzae]]',
      wege: [{ href: appBeispiel('bewilligung'), text: 'In der App: Frist zum Verlängern berechnen' }, { href: appBeispiel('umzug'), text: 'In der App: Umzug' }],
      html: `
        <p><strong>Verlängern:</strong> Die Aufenthaltsbewilligung (B) wird nicht automatisch verlängert. Das Gesuch muss spätestens 14 Tage vor Ablauf eingereicht sein, frühestens drei Monate davor. Solange das Verfahren läuft, dürfen Sie in der Regel in der Schweiz bleiben. [[q:vzae]] Läuft die Bewilligung ab, erlischt sie. [[q:aig]] Haben Sie die Frist verpasst, reichen Sie das Gesuch sofort ein und lassen Sie sich beraten.</p>
        <p>Die Niederlassungsbewilligung (C) ist unbefristet, der Ausweis dazu aber nicht: Sie müssen ihn spätestens 14 Tage vor Ablauf zur Verlängerung vorlegen. [[q:vzae]]</p>
        <p><strong>Umziehen:</strong> Einen Umzug innerhalb der Schweiz melden Sie innert 14 Tagen am alten und am neuen Wohnort. [[q:vzae]] Für den Umzug in einen anderen Kanton brauchen Sie mit L oder B vorher dessen Bewilligung. [[q:aig]] Nach den Weisungen des SEM gilt das auch mit der Niederlassungsbewilligung (C); dort haben Sie Anspruch darauf, wenn es keinen Grund für einen Widerruf gibt. [[q:semWeisungen]] Mit EU- oder EFTA-Pass wechseln Sie den Kanton frei. [[q:fza]]</p>
        <p><strong>Stelle wechseln:</strong> Mit einer Aufenthaltsbewilligung (B) zur Erwerbstätigkeit können Sie die Stelle ohne weitere Bewilligung wechseln. Wollen Sie sich selbständig machen, braucht das eine Bewilligung. Mit einer Kurzaufenthaltsbewilligung (L) ist ein Stellenwechsel nur aus wichtigen Gründen und mit Bewilligung möglich. [[q:aig]] Mit EU- oder EFTA-Pass wechseln Sie auch die Stelle frei. [[q:fza]]</p>`,
    },
    {
      id: 'niederlassung',
      titel: '5. Der Weg zur Niederlassung (C)',
      bild: `<ol class="zeit kern" role="list" aria-label="Wann die Niederlassung möglich ist">
          <li><span class="jahr">nach 10 Jahren</span><span class="was">in der Regel, wenn Sie integriert sind</span></li>
          <li><span class="jahr">nach 5 Jahren</span><span class="was">wenn Sie zudem die Sprache am Wohnort gut sprechen</span></li>
        </ol>`,
      kurz: 'Die Niederlassung (C) ist in der Regel nach zehn Jahren möglich. In den letzten fünf davon brauchen Sie ohne Unterbruch eine Aufenthaltsbewilligung (B). Integriert sein müssen Sie in jedem Fall; mit besseren Sprachkenntnissen geht es schon nach fünf Jahren. [[q:aig]]',
      wege: [{ href: '/praemienverbilligung/', text: 'Seite: Prämienverbilligung' }, { href: '/ergaenzungsleistungen/', text: 'Seite: Ergänzungsleistungen' }, { href: '/sozialhilfe/', text: 'Seite: Sozialhilfe' }, { href: KARTE + 'niederlassung', text: 'Auf der Karte: Niederlassung C' }],
      html: `
        <p><strong>In der Regel nach zehn Jahren:</strong> Mitgezählt werden Jahre mit Kurzaufenthalts- oder Aufenthaltsbewilligung. In den letzten fünf Jahren müssen Sie ohne Unterbruch eine Aufenthaltsbewilligung (B) gehabt haben. Vorübergehende Aufenthalte zählen in diesen fünf Jahren nicht, Aufenthalte für eine Ausbildung nur unter Bedingungen. Auch nach zehn Jahren müssen Sie integriert sein, und es darf keinen Grund für einen Widerruf geben, zum Beispiel Sozialhilfe. [[q:aig]]</p>
        <p><strong>Schon nach fünf Jahren:</strong> möglich, wenn Sie die gleichen Voraussetzungen erfüllen, fünf Jahre ohne Unterbruch eine Aufenthaltsbewilligung hatten und sich gut in der Landessprache verständigen, die an Ihrem Wohnort gesprochen wird. [[q:aig]] Für Angehörige einiger Staaten genügen aufgrund einer Vereinbarung fünf Jahre, zum Beispiel für Menschen aus Deutschland, Frankreich, Italien, Österreich, Portugal und Spanien; integriert sein müssen auch sie. [[q:semWeisungen]]</p>
        <p>Ein Recht auf die Niederlassung gibt es im Allgemeinen nicht: Das Amt entscheidet im Einzelfall. Ein Recht darauf haben zum Beispiel Angehörige dieser Staaten und Menschen, die mit einer Person mit Schweizer Pass oder mit Niederlassung (C) verheiratet sind: nach fünf Jahren ohne Unterbruch und wenn sie integriert sind. [[q:aig]] [[q:semWeisungen]]</p>
        <p><strong>Integration</strong> heisst im Gesetz: die öffentliche Sicherheit und Ordnung und die Werte der Bundesverfassung achten, die Sprache können und arbeiten oder eine Ausbildung machen. Behinderung, Krankheit und andere gewichtige persönliche Umstände werden berücksichtigt. [[q:aig]] Für die Sprache am Wohnort braucht es mündlich mindestens das Niveau A2 und schriftlich A1; wer die Niederlassung schon nach fünf Jahren will, braucht mündlich B1 und schriftlich A1. [[q:vzae]]</p>
        <h3>Prämienverbilligung, Ergänzungsleistungen, Sozialhilfe</h3>
        <p><strong>Prämienverbilligung</strong> gilt im Ausländerrecht nicht als Sozialhilfe. [[q:semWeisungen]] Sind Sie unsicher, etwa weil Ihre Bewilligung genügend eigene Mittel voraussetzt, fragen Sie eine Beratungsstelle.</p>
        <p><strong>Ergänzungsleistungen (EL)</strong> gelten ebenfalls nicht als Sozialhilfe. Trotzdem können sie Folgen haben. Ist Ihre Bewilligung an genügend eigene Mittel geknüpft, kann ein EL-Gesuch dazu führen, dass sie entzogen wird; lassen Sie sich vorher beraten. [[q:semWeisungen]] Die EL-Stelle meldet dem Migrationsamt, wenn jemand jährliche EL bezieht, also die regelmässig ausbezahlte Leistung. [[q:elg]] Und wer mit B oder C hier lebt und jährliche EL bezieht oder wegen des Nachzugs beziehen könnte, kann in der Regel keine Familienangehörigen in die Schweiz nachholen. [[q:aig]] Mit EU- oder EFTA-Pass gelten zum Teil andere Regeln, auch für Menschen, die hier nicht arbeiten; lassen Sie sich vorher beraten.</p>
        <p><strong>Sozialhilfe</strong> kann ein Grund sein, eine Bewilligung zu widerrufen, auch wenn eine Person sie bezieht, für die Sie sorgen müssen. Bei der Niederlassung (C) gilt das nur, wenn jemand dauerhaft und in erheblichem Mass auf Sozialhilfe angewiesen ist. Auch wer die Integrationskriterien nicht mehr erfüllt, kann die Niederlassung (C) verlieren. An ihre Stelle tritt dann eine Aufenthaltsbewilligung (B); das heisst Rückstufung. Das Amt wägt den Einzelfall ab. [[q:aig]] Für Menschen mit EU- oder EFTA-Pass gelten zum Teil andere Regeln. Wer in Not ist, kann Hilfe beantragen und sich gleichzeitig beraten lassen.</p>`,
    },
    {
      id: 'einbuergerung',
      titel: '6. Einbürgerung: Gemeinde, Kanton und Bund',
      bild: `<ol class="zeit kern" role="list" aria-label="Wer bei der Einbürgerung entscheidet, in vier Schritten">
          <li><span class="jahr">1. Gemeinde</span><span class="was">je nach Kanton: Gesuch und Prüfung</span></li>
          <li><span class="jahr">2. Kanton</span><span class="was">prüft und sichert zu</span></li>
          <li><span class="jahr">3. Bund</span><span class="was">das SEM erteilt die Einbürgerungsbewilligung</span></li>
          <li><span class="jahr">4. Kanton</span><span class="was">entscheidet über die Einbürgerung</span></li>
        </ol>`,
      kurz: 'Für die ordentliche Einbürgerung braucht es die Niederlassung (C) und zehn Jahre Aufenthalt, dazu eine kantonale Wohnsitzfrist von zwei bis fünf Jahren. [[q:bueg]]',
      wege: [{ href: appBeispiel('einbuergerung'), text: 'In der App: Einbürgerung' }, { href: '/politsystem/', text: 'Seite: Wie die Schweiz entscheidet' }, { href: KARTE + 'einbuergerung', text: 'Auf der Karte: Einbürgerungen' }],
      html: `
        <h3>Was der Bund verlangt</h3>
        <ul>
          <li>Sie haben beim Gesuch eine Niederlassungsbewilligung (C). [[q:bueg]]</li>
          <li>Sie haben insgesamt zehn Jahre in der Schweiz gelebt, davon drei in den letzten fünf Jahren vor dem Gesuch. Jahre zwischen dem 8. und dem 18. Geburtstag zählen doppelt; tatsächlich hier gelebt haben müssen Sie mindestens sechs Jahre. [[q:bueg]]</li>
          <li>Sie sind erfolgreich integriert, mit den Lebensverhältnissen in der Schweiz vertraut und gefährden die Sicherheit der Schweiz nicht. [[q:bueg]]</li>
          <li>Sie sprechen eine Landessprache mindestens auf dem Niveau B1 und schreiben sie mindestens auf dem Niveau A2. [[q:buev]]</li>
        </ul>
        <p><strong>Welche Jahre zählen:</strong> Jahre mit Aufenthalts- oder Niederlassungsbewilligung (B, C) und mit einer Legitimationskarte des Aussendepartements (EDA) zählen ganz, Jahre mit vorläufiger Aufnahme (F) zur Hälfte. Jahre mit Ausweis L, N oder S zählen nicht. [[q:bueg]] [[q:semHandbuch]]</p>
        <p><strong>Sozialhilfe:</strong> Wer in den drei Jahren vor dem Gesuch oder während des Verfahrens Sozialhilfe bezieht, erfüllt eine Voraussetzung für die Einbürgerung nicht, ausser die Sozialhilfe wird vollständig zurückbezahlt. [[q:buev]] Einige Kantone sind strenger: Aargau, Bern und Graubünden schauen auf zehn Jahre zurück [[q:ktAG]] [[q:ktBE]] [[q:ktGR]], Basel-Landschaft und Zug auf fünf [[q:ktBL]] [[q:ktZG]]. Auch dort zählt zurückbezahlte Sozialhilfe nicht. Die Liste ist nicht vollständig; fragen Sie in Ihrem Kanton nach.</p>
        <p><strong>Persönliche Umstände:</strong> Bei Sprache, Arbeit, Ausbildung und Sozialhilfe berücksichtigt die Behörde, wenn jemand die Anforderungen aus gewichtigen Gründen nicht oder nur schwer erfüllen kann: etwa wegen einer Behinderung, einer schweren oder langen Krankheit, einer Lern- oder Leseschwäche, Betreuungsaufgaben, weil der Lohn trotz Arbeit nicht reicht oder weil jemand wegen einer ersten Ausbildung in der Schweiz Sozialhilfe brauchte. [[q:bueg]] [[q:buev]]</p>
        <h3>So läuft das Gesuch</h3>
        <ul>
          <li>Wo Sie das Gesuch einreichen, bestimmt der Kanton. [[q:bueg]] [[q:semKantone]]</li>
          <li>Kanton und Gemeinde prüfen zuerst, nach kantonalem Recht. Eine Ablehnung müssen sie begründen. [[q:bueg]]</li>
          <li>Sichern sie die Einbürgerung zu, geht das Gesuch an das Staatssekretariat für Migration (SEM). Es entscheidet über die Einbürgerungsbewilligung des Bundes, in der Regel innert acht Monaten, nachdem alle Unterlagen da sind. [[q:bueg]] [[q:buev]]</li>
          <li>Danach entscheidet der Kanton innert eines Jahres über die Einbürgerung. [[q:bueg]]</li>
          <li>Gemeinde, Kanton und Bund können Gebühren verlangen, höchstens so viel, wie das Verfahren kostet. [[q:bueg]]</li>
        </ul>
        <h3>Erleichterte Einbürgerung</h3>
        <p><strong>Mit Schweizer Ehefrau oder Ehemann:</strong> Sie leben seit drei Jahren in ehelicher Gemeinschaft und haben insgesamt fünf Jahre in der Schweiz gewohnt, davon das letzte Jahr vor dem Gesuch. Wurde Ihre Partnerin oder Ihr Partner erst nach der Heirat eingebürgert, gilt das nur in bestimmten Fällen. [[q:bueg]]</p>
        <p><strong>Dritte Generation:</strong> Sie sind in der Schweiz geboren, und schon ein Grosselternteil hatte hier ein Aufenthaltsrecht oder ist hier geboren. Sie selbst haben die Niederlassung (C) und mindestens fünf Jahre die obligatorische Schule in der Schweiz besucht. Ein Elternteil hat die Niederlassung (C) erworben, mindestens zehn Jahre hier gelebt und mindestens fünf Jahre hier die obligatorische Schule besucht. Das Gesuch muss bis zum 25. Geburtstag eingereicht sein. [[q:bueg]]</p>
        <p>Auch hier müssen Sie integriert sein. Über die erleichterte Einbürgerung entscheidet das SEM, in der Regel innert zwölf Monaten, nachdem der Bericht des Kantons eingetroffen ist. [[q:bueg]] [[q:buev]]</p>
        <h3>Wie lange in Ihrem Kanton?</h3>
        <p>Jeder Kanton verlangt eine eigene Mindestwohndauer, im Rahmen von zwei bis fünf Jahren. [[q:bueg]] Manche Kantone nennen nur eine Frist für die Gemeinde; die Zeit in der Gemeinde ist dann zugleich die Zeit im Kanton. Ausnahmen, etwa für Jugendliche, Ehepaare oder eingetragene Partnerschaften, stehen im Gesetz des Kantons. Die Links dazu stehen bei den Quellen.</p>
        ${fristenTabelle}`,
    },
    {
      id: 'asyl',
      titel: '7. Asyl und Schutz: ein eigenes Verfahren',
      bild: `<ul class="chips" role="list" aria-label="Ausweise im Asylbereich">
          <li>N: Asylgesuch läuft</li><li>F: vorläufig aufgenommen</li><li>S: Schutz auf Zeit</li><li>B: als Flüchtling anerkannt, mit Asyl</li>
        </ul>`,
      kurz: 'Gegen einen Entscheid haben Sie sehr wenig Zeit, oft nur wenige Arbeitstage. Die Frist steht im Entscheid. Wenden Sie sich noch am Tag, an dem Sie ihn erhalten, an Ihre Rechtsvertretung oder an eine Rechtsberatungsstelle. [[q:asylg]]',
      wege: [{ href: appBeispiel('asyl'), text: 'In der App: Asyl und Schutz, mit Beratung im Kanton' }, { href: KARTE + 'ausweisf', text: 'Auf der Karte: Ausweis F und Arbeit' }],
      html: `
        <p>Wer in der Schweiz Schutz sucht, durchläuft ein eigenes Verfahren nach dem Asylgesetz. Zuständig ist das Staatssekretariat für Migration (SEM). [[q:semAsylverfahren]]</p>
        <ul>
          <li><strong>N:</strong> für Asylsuchende, solange das Verfahren läuft. [[q:semHandbuch]]</li>
          <li><strong>F:</strong> für vorläufig Aufgenommene. Sie müssten die Schweiz verlassen (Wegweisung), aber die Ausreise ist nicht möglich, rechtlich nicht zulässig oder nicht zumutbar, zum Beispiel wegen eines Kriegs. F ist keine Aufenthaltsbewilligung. [[q:aig]]</li>
          <li><strong>S:</strong> für Schutzbedürftige. [[q:semHandbuch]]</li>
          <li><strong>B:</strong> für Menschen, die Asyl erhalten haben. [[q:asylg]]</li>
        </ul>
        <p><strong>Arbeiten mit Ausweis F</strong> ist in der ganzen Schweiz erlaubt. Die Stelle muss vorher gemeldet werden: vom Betrieb, oder bei selbständiger Arbeit von Ihnen selbst. [[q:aig]]</p>
        <p><strong>Beratung und Rechtsvertretung:</strong> Im Bundesasylzentrum sind Beratung und Rechtsvertretung unentgeltlich. Hält die Rechtsvertretung eine Beschwerde für aussichtslos, kann sie die Vertretung beenden. Wenden Sie sich dann noch am selben Tag an eine Rechtsberatungsstelle; die Frist läuft weiter. [[q:asylg]] [[q:sfh]]</p>
        <p>Mehr zum Verfahren, zu den Rechten und zur Beratung in Ihrem Kanton zeigt die Seite «Asyl und Schutz» in der App.</p>`,
    },
    {
      id: 'wegziehen',
      titel: '8. Wegziehen: die Bewilligung erlischt',
      bild: `<ol class="zeit kern" role="list" aria-label="Wegzug mit Ausländerausweis">
          <li><span class="jahr">vor der Ausreise</span><span class="was">mit C, wenn Sie zurückkommen wollen: Gesuch ans Migrationsamt</span></li>
          <li><span class="jahr">14 Tage vorher</span><span class="was">bei der Gemeinde abmelden</span></li>
          <li><span class="jahr">Abmeldung</span><span class="was">die Bewilligung erlischt</span></li>
        </ol>`,
      kurz: 'Mit Ausländerausweis melden Sie sich spätestens 14 Tage vor der Ausreise ab; mit der Abmeldung erlischt die Bewilligung. [[q:vzae]] [[q:aig]]',
      wege: [{ href: appBeispiel('wegzug'), text: 'In der App: Wegzug ins Ausland, mit Krankenkasse und AHV' }],
      html: `
        <p>Mit Ausländerausweis melden Sie sich spätestens 14 Tage vor der Ausreise bei der Gemeinde ab. [[q:vzae]] Mit der Abmeldung ins Ausland erlischt Ihre Bewilligung. [[q:aig]]</p>
        <p>Wer ausreist, ohne sich abzumelden, verliert die Bewilligung ebenfalls: die Kurzaufenthaltsbewilligung (L) nach drei Monaten, die Aufenthalts- und die Niederlassungsbewilligung (B, C) nach sechs Monaten. [[q:aig]] Kurze Besuche in der Schweiz setzen diese Fristen nicht neu in Gang. [[q:vzae]]</p>
        <p><strong>Nur bei der Niederlassung (C):</strong> Das Migrationsamt <strong>kann</strong> die Bewilligung auf begründetes Gesuch während vier Jahren gültig lassen, wenn Sie zurückkommen wollen. Es entscheidet im Einzelfall. Das Gesuch muss vor Ablauf der sechs Monate dort sein; klären Sie mit dem Migrationsamt, wie Sie vorgehen, bevor Sie sich abmelden. [[q:aig]] [[q:vzae]] [[q:semWeisungen]]</p>
        <p>Was beim Wegzug sonst zu erledigen ist, etwa Krankenkasse, AHV und Pensionskasse, zeigt der Ablauf «Wegzug ins Ausland» in der App.</p>`,
    },
    {
      id: 'fragen',
      mehr: 'Alle sieben Fragen und Antworten lesen',
      titel: 'Häufige Fragen',
      bild: '',
      kurz: 'Die Antworten beschreiben die Regel. Ob sie für Sie gilt, entscheidet das Migrationsamt im Einzelfall.',
      wege: [{ href: '/was-steht-mir-zu/', text: 'Was steht mir zu?' }],
      html: `
        <h3>Schadet die Prämienverbilligung meiner Bewilligung?</h3>
        <p>In der Regel nicht. Die Prämienverbilligung gilt im Ausländerrecht nicht als Sozialhilfe. [[q:semWeisungen]] Sind Sie unsicher, etwa weil Ihre Bewilligung genügend eigene Mittel voraussetzt, fragen Sie eine Beratungsstelle.</p>
        <h3>Und Sozialhilfe?</h3>
        <p>Sozialhilfe kann ein Grund sein, eine Bewilligung zu widerrufen, bei der Niederlassung (C) nur, wenn jemand dauerhaft und in erheblichem Mass darauf angewiesen ist. Wer die Integrationskriterien nicht mehr erfüllt, kann aber statt der C wieder eine B erhalten. [[q:aig]] Auch für die Einbürgerung zählt sie: Wer in den drei Jahren vor dem Gesuch oder während des Verfahrens Sozialhilfe bezieht, erfüllt eine Voraussetzung nicht, ausser sie wird vollständig zurückbezahlt. Einige Kantone verlangen fünf oder zehn Jahre, und bei gewichtigen persönlichen Gründen sind Ausnahmen möglich (Teil 6). [[q:buev]] Wer in Not ist, kann Hilfe beantragen und sich gleichzeitig beraten lassen.</p>
        <h3>Darf ich mit B in einen anderen Kanton ziehen?</h3>
        <p>Ja, aber erst mit einer Bewilligung des neuen Kantons. Wer eine Stelle hat und keine Sozialhilfe braucht, hat in der Regel Anspruch darauf. [[q:aig]] [[q:semWeisungen]] Mit EU- oder EFTA-Pass wechseln Sie den Kanton frei. [[q:fza]]</p>
        <h3>Zählen die Jahre mit Ausweis S für die Einbürgerung?</h3>
        <p>Nein. Jahre mit Ausweis S werden nicht an die Aufenthaltsdauer angerechnet. [[q:semHandbuch]]</p>
        <h3>Darf ich mit Ausweis F arbeiten?</h3>
        <p>Ja, in der ganzen Schweiz. Die Stelle muss vorher gemeldet werden, bei einer Anstellung vom Betrieb. [[q:aig]]</p>
        <h3>Verliere ich die Niederlassung (C), wenn ich länger ins Ausland gehe?</h3>
        <p>Mit der Abmeldung erlischt sie sofort, ohne Abmeldung nach sechs Monaten im Ausland. Auf begründetes Gesuch kann das Migrationsamt sie während vier Jahren gültig lassen; klären Sie das, bevor Sie sich abmelden. [[q:aig]] [[q:vzae]]</p>
        <h3>Mein Asylgesuch wurde abgelehnt. Was kann ich tun?</h3>
        <p>Wenden Sie sich noch heute an die Rechtsvertretung oder an eine Rechtsberatungsstelle. Die Frist ist kurz und steht im Entscheid. [[q:asylg]] [[q:sfh]]</p>`,
    },
  ],
  quellen: [
    { key: 'aig', kurz: 'AIG', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.20', titel: 'Bundesgesetz über die Ausländerinnen und Ausländer und über die Integration (AIG)', url: FED('2007/758'), belegt: 'Art. 2 (Geltung neben den Abkommen mit EU und EFTA), 11 und 12 (Bewilligung, Anmeldung vor Stellenantritt), 32 bis 34 (L, B, C), 37 und 38 (Kantons- und Stellenwechsel), 41 (Ausweise), 42 bis 44 (Familiennachzug und EL, Niederlassung nach fünf Jahren für Ehegatten), 58a (Integrationskriterien), 61 (Erlöschen, Aufrechterhaltung der C), 62 und 63 (Widerruf, Rückstufung), 83 und 85a (vorläufige Aufnahme, Erwerbstätigkeit), 96 (Ermessen)', amtlich: true },
    { key: 'vzae', kurz: 'VZAE', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.201', titel: 'Verordnung über Zulassung, Aufenthalt und Erwerbstätigkeit (VZAE)', url: FED('2007/759'), belegt: 'Art. 9 und 10 (Aufenthalt ohne und mit Anmeldung), 15 (Umzug und Abmeldung), 59 und 63 (Verlängerung von B und Ausweis C), 60 und 62 (Sprache für die C), 79 (Aufrechterhaltung der C)', amtlich: true },
    { key: 'fza', kurz: 'Freizügigkeitsabkommen', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 0.142.112.681', titel: 'Abkommen zwischen der Schweiz und der EG und ihren Mitgliedstaaten über die Freizügigkeit (FZA)', url: FED('2002/243'), belegt: 'Freizügigkeit für Staatsangehörige der EU und ihre Familienangehörigen; Anhang I Art. 8 und 14 (freier Wechsel von Stelle und Ort)', amtlich: true },
    { key: 'rhg', kurz: 'RHG', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 431.02', titel: 'Registerharmonisierungsgesetz (RHG)', url: FED('2006/619'), belegt: 'Art. 11 Bst. a: Anmeldung innert 14 Tagen', amtlich: true },
    { key: 'bueg', kurz: 'BüG', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 141.0', titel: 'Bundesgesetz über das Schweizer Bürgerrecht (BüG)', url: FED('2016/404'), belegt: 'Art. 9 (C und zehn Jahre), 11 und 12 (Integration), 13 bis 16 (Verfahren), 18 (kantonale Wohnsitzfrist), 20 (Integration bei der erleichterten Einbürgerung), 21, 24a und 25 (erleichterte Einbürgerung), 33 (Anrechnung), 35 (Gebühren)', amtlich: true },
    { key: 'buev', kurz: 'BüV', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 141.01', titel: 'Verordnung über das Schweizer Bürgerrecht (BüV)', url: FED('2016/405'), belegt: 'Art. 6 (Sprache B1/A2), 7 Abs. 3 (Sozialhilfe), 9 (persönliche Verhältnisse), 23 Abs. 1 und 2 (Fristen des SEM)', amtlich: true },
    { key: 'asylg', kurz: 'Asylgesetz', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.31', titel: 'Asylgesetz (AsylG)', url: FED('1999/358'), belegt: 'Art. 60 (Aufenthaltsbewilligung nach dem Asylentscheid), 102f (unentgeltliche Beratung und Rechtsvertretung), 102h Abs. 4 (Ende des Mandats), 102l (Rechtsberatung nach Zuweisung an den Kanton), 108 (Beschwerdefristen)', amtlich: true },
    { key: 'elg', kurz: 'ELG', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 831.30', titel: 'Bundesgesetz über Ergänzungsleistungen zur AHV und IV (ELG)', url: FED('2007/804'), belegt: 'Art. 26a: Die EL-Stelle meldet den Migrationsbehörden jährliche Ergänzungsleistungen und grössere Vergütungen', amtlich: true },
    { key: 'semWeisungen', kurz: 'SEM-Weisungen', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Weisungen und Erläuterungen Ausländerbereich (Weisungen AIG)', datum: 'Stand 15. Dezember 2026', url: 'https://www.sem.admin.ch/dam/de/sd-web/ttbe59Oe39ie/weisungen-aig-d.pdf', belegt: 'Ziff. 6.13.1, S. 142–143: EL und Prämienverbilligung sind im Ausländerrecht keine Sozialhilfe, Vorbehalt «ausreichende finanzielle Mittel»; Ziff. 0.2.1.3.2, S. 4–5: Niederlassungsvereinbarungen; S. 44–45: Kantonswechsel, auch mit Niederlassungsbewilligung; Ziff. 3.5.3.2.3, S. 73–74: Aufrechterhaltung der Niederlassungsbewilligung nach Ermessen', amtlich: true },
    { key: 'semHandbuch', kurz: 'SEM-Handbuch Bürgerrecht', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Handbuch Bürgerrecht, Kapitel 3: Formelle Einbürgerungsvoraussetzungen', datum: 'PDF vom 21.02.2024, gelesen 27.12.2026', url: 'https://www.sem.admin.ch/dam/de/sd-web/SnQ10LzoHfe8/hb-bueg20-kap3.pdf', belegt: 'Aufenthalte mit Ausweis L, G, N (Asylsuchende) und S (Schutzbedürftige) werden nicht angerechnet', amtlich: true },
    { key: 'semKantone', kurz: 'kantonale Einbürgerungsbehörden', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Kantonale Einbürgerungsbehörden', url: 'https://www.sem.admin.ch/de/kantonale-einbuergerungsbehoerden', belegt: 'wohin das Gesuch geht', amtlich: true },
    { key: 'semAsylverfahren', kurz: 'SEM, Asylverfahren', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Das Asylverfahren', url: 'https://www.sem.admin.ch/de/asylverfahren', belegt: 'Ablauf des Asylverfahrens, Bundesasylzentren', amtlich: true },
    { key: 'sfh', kurz: 'Flüchtlingshilfe', herausgeber: 'Schweizerische Flüchtlingshilfe (privater Verein)', titel: 'Rechtsberatungsstellen für Asylsuchende', url: 'https://www.fluechtlingshilfe.ch/hilfe-fuer-schutzsuchende/rechtsberatung', belegt: 'Verzeichnis der Rechtsberatungsstellen', amtlich: false },
    ...FRISTEN.map((f) => ({
      key: `kt${f.k}`,
      kurz: `Kanton ${de.cantons[f.k]}`,
      herausgeber: `Kanton ${de.cantons[f.k]}, amtliche Gesetzessammlung`,
      titel: f.erlass,
      // Waadt: am 27.12.2026 meldete die Sammlung einen Fehler, zuletzt gelesen am 7.12.2026.
      datum: `${f.fassung}, gelesen am ${f.k === 'VD' ? '7.12.2026 in der Kopie auf LexFind' : '27.12.2026'}`,
      url: f.url,
      belegt: `Wohnsitzfrist für die ordentliche Einbürgerung: ${f.mind} Jahre (${f.bed})${SOZIALHILFE[f.k] ? `; ${SOZIALHILFE[f.k]}` : ''}`,
      amtlich: true,
    })),
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Die Schweizerische Flüchtlingshilfe ist ein privater Verein, keine Behörde. Ihr Verzeichnis nennt Rechtsberatungsstellen; die Rechtsvertretung im Bundesasylzentrum stellen Organisationen, die das SEM damit beauftragt (AsylG Art. 102f). Einige kantonale Gesetzessammlungen zeigen den Text erst nach dem Laden der Seite an.',
  gesetze: 'AIG Art. 2, 11, 12, 32, 33, 34, 37, 38, 41, 42, 43, 44, 58a, 61, 62, 63, 83, 85a, 96, 97 Abs. 3 Bst. dter; VZAE Art. 9, 10, 15, 59, 60, 62, 63, 79; RHG Art. 11 Bst. a; BüG Art. 9, 11 bis 16, 18, 20, 21, 24a, 25, 33, 35; BüV Art. 6, 7, 9, 23; AsylG Art. 60, 102f, 102h, 102l, 108; ELG Art. 26a.',
  eigeneRechnungen: [
    'Spalte «mindestens» der Kantonstabelle: die längere der beiden Fristen (Kanton, Gemeinde) aus dem jeweiligen Gesetz. Wo die Gemeinde die Frist festlegt (Freiburg, Basel-Landschaft, Waadt), zählt die Frist des Kantons.',
  ],
};
