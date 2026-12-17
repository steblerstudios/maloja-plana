// ─── Hintergrundseite: Aufenthalt in der Schweiz ─────────────────────────────
//
// Konzept, Prüfung und alle Entscheide: docs/entscheide/erklaerseite-aufenthalt-2026-12.md
// (G1 bis G7, 06./07.12.2026). Gebaut auf Sophies «Ja, bauen» am 10.12.2026.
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
  { k: 'BE', kanton: null, gemeinde: '2', mind: 2, bed: 'ununterbrochen', erlass: 'Gesetz über das Kantons- und Gemeindebürgerrecht (KBüG), BSG 121.1, Art. 11', url: 'https://www.belex.sites.be.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.9.2026' },
  { k: 'LU', kanton: null, gemeinde: '3 in den letzten 5', mind: 3, bed: 'und mindestens ein Jahr ununterbrochen unmittelbar vor der Einbürgerung', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), SRL Nr. 2, §§ 17 und 18', url: 'https://srl.lu.ch/app/de/texts_of_law/2', fassung: 'Fassung vom 1.1.2018' },
  { k: 'UR', kanton: null, gemeinde: '5', mind: 5, bed: 'die letzten fünf Jahre ununterbrochen', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), RB 1.4121, Art. 4', url: 'https://rechtsbuch.ur.ch/app/de/texts_of_law/1.4121', fassung: 'Fassung vom 1.1.2018' },
  { k: 'SZ', kanton: null, gemeinde: '5', mind: 5, bed: 'ununterbrochen bei der Einreichung', erlass: 'Bürgerrechtsgesetz (KBüG), SRSZ 110.100, § 3', url: 'https://www.sz.ch/public/upload/assets/3640/110_100.pdf', fassung: 'Fassung vom 1.1.2014' },
  { k: 'OW', kanton: '5', gemeinde: '5', mind: 5, bed: 'unmittelbar vor dem Gesuch, ununterbrochen, im Kanton und in derselben Gemeinde', erlass: 'Bürgerrechtsgesetz (BRG), GDB 111.2, Art. 5', url: 'https://gdb.ow.ch/app/de/texts_of_law/111.2', fassung: 'Fassung vom 1.9.2023' },
  { k: 'NW', kanton: '5', gemeinde: '5', mind: 5, bed: 'unmittelbar vor dem Gesuch, ununterbrochen', erlass: 'Kantonales Bürgerrechtsgesetz (kBüG), NG 121.1, Art. 6', url: 'https://gesetze.nw.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.1.2026' },
  { k: 'GL', kanton: '5', gemeinde: '3', mind: 5, bed: 'im Kanton insgesamt; in der Gemeinde die letzten drei Jahre ohne Unterbruch', erlass: 'Kantonales Bürgerrechtsgesetz (KBüG), GS I C/12/2, Art. 8', url: 'https://gesetze.gl.ch/app/de/texts_of_law/I-C.12.2', fassung: 'Fassung vom 1.1.2023' },
  { k: 'ZG', kanton: '5', gemeinde: '3', mind: 5, bed: 'in der Gemeinde die letzten drei Jahre ununterbrochen', erlass: 'Bürgerrechtsgesetz, BGS 121.3, § 10', url: 'https://bgs.zg.ch/app/de/texts_of_law/121.3', fassung: 'Fassung vom 1.1.2025' },
  { k: 'FR', kanton: '3', gemeinde: 'höchstens 3, legt die Gemeinde fest', mind: 3, bed: 'zwei der drei Jahre in den letzten fünf Jahren vor dem Gesuch', erlass: 'Gesetz über das freiburgische Bürgerrecht (BRG), SGF 114.1.1, Art. 9', url: 'https://bdlf.fr.ch/app/de/texts_of_law/114.1.1', fassung: 'Fassung vom 1.1.2024' },
  { k: 'SO', kanton: '4', gemeinde: '2', mind: 4, bed: 'im Kanton zwei der vier Jahre unmittelbar vor dem Gesuch', erlass: 'Bürgerrechtsgesetz, BGS 112.11, §§ 14 und 18', url: 'https://bgs.so.ch/app/de/texts_of_law/112.11', fassung: 'Fassung vom 1.1.2024' },
  { k: 'BS', kanton: null, gemeinde: '2', mind: 2, bed: 'ununterbrochen', erlass: 'Bürgerrechtsgesetz (BüRG), SG 121.100, § 3', url: 'https://www.gesetzessammlung.bs.ch/app/de/texts_of_law/121.100', fassung: 'Fassung vom 1.7.2026' },
  { k: 'BL', kanton: '5', gemeinde: '2 bis 5, legt die Gemeinde fest', mind: 5, bed: 'vor der Einreichung des Gesuchs', erlass: 'Bürgerrechtsgesetz, SGS 110, § 8', url: 'https://bl.clex.ch/app/de/texts_of_law/110', fassung: 'Fassung vom 1.1.2018' },
  { k: 'SH', kanton: null, gemeinde: '2', mind: 2, bed: 'ohne Unterbruch', erlass: 'Bürgerrechtsgesetz, SHR 141.100, Art. 7', url: 'https://rechtsbuch.sh.ch/app/de/texts_of_law/141.100', fassung: 'Fassung vom 1.1.2023' },
  { k: 'AR', kanton: null, gemeinde: '3', mind: 3, bed: 'in derselben Gemeinde', erlass: 'Gesetz über das Landrecht und das Gemeindebürgerrecht, bGS 121.1, Art. 4', url: 'https://ar.clex.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.1.2013' },
  { k: 'AI', kanton: '5', gemeinde: null, mind: 5, bed: 'davon zwei Jahre unmittelbar und ununterbrochen vor der Einbürgerung', erlass: 'Landsgemeindebeschluss über die Erteilung des Bürgerrechtes, GS 141.000, Art. 1', url: 'https://ai.clex.ch/app/de/texts_of_law/141.000', fassung: 'Art. 1 in Kraft seit 1.1.1997' },
  { k: 'SG', kanton: '5', gemeinde: '5', mind: 5, bed: 'die letzten fünf Jahre ununterbrochen im Kanton und in der politischen Gemeinde', erlass: 'Gesetz über das St.Galler Bürgerrecht (BRG), sGS 121.1, Art. 9', url: 'https://www.gesetzessammlung.sg.ch/app/de/texts_of_law/121.1', fassung: 'Fassung vom 1.1.2018' },
  { k: 'GR', kanton: null, gemeinde: '5', mind: 5, bed: 'davon zwei Jahre unmittelbar vor dem Gesuch', erlass: 'Bürgerrechtsgesetz des Kantons Graubünden (KBüG), BR 130.100, Art. 4', url: 'https://www.gr-lex.gr.ch/app/de/texts_of_law/130.100', fassung: 'Fassung vom 1.1.2026' },
  { k: 'AG', kanton: '5', gemeinde: '3', mind: 5, bed: 'in der Gemeinde ununterbrochen vor der Einreichung', erlass: 'Gesetz über das Kantons- und das Gemeindebürgerrecht (KBüG), SAR 121.200, § 4', url: 'https://gesetzessammlungen.ag.ch/app/de/texts_of_law/121.200', fassung: 'Fassung vom 1.7.2024' },
  { k: 'TG', kanton: '5', gemeinde: '3', mind: 5, bed: 'im Kanton insgesamt; in der Gemeinde ohne Unterbruch', erlass: 'Gesetz über das Kantons- und Gemeindebürgerrecht (KBüG), RB 141.1, § 4', url: 'https://www.rechtsbuch.tg.ch/app/de/texts_of_law/141.1', fassung: 'Fassung vom 1.1.2018' },
  { k: 'TI', kanton: '5', gemeinde: '3', mind: 5, bed: 'in der Gemeinde davon die letzten zwei Jahre ununterbrochen vor dem Gesuch', erlass: 'Legge sulla cittadinanza ticinese e sull\'attinenza comunale (LCCit), RL 141.100, art. 12 e 13', url: 'https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge/num/4', fassung: 'letzte Änderung 1.9.2021' },
  { k: 'VD', kanton: '2', gemeinde: '1, wenn die Gemeinde es verlangt', mind: 2, bed: 'zwei volle Jahre im Kanton, davon das Jahr vor dem Gesuch', erlass: 'Loi sur le droit de cité vaudois (LDCV), BLV 141.11, art. 12 et 13', url: 'https://prestations.vd.ch/pub/blv-publication/actes/consolide/141.11', fassung: 'Fassung vom 1.1.2018' },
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

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const nachName = [...FRISTEN].sort((a, b) => de.cantons[a.k].localeCompare(de.cantons[b.k], 'de'));
const fristenTabelle = `<div class="tabelle" tabindex="0" role="region" aria-label="Mindestwohndauer für die Einbürgerung je Kanton"><table>
          <caption>Mindestwohndauer für die ordentliche Einbürgerung, je Kanton</caption>
          <tr><th scope="col">Kanton</th><th scope="col" class="n">mindestens</th><th scope="col">im Kanton</th><th scope="col">in der Gemeinde</th><th scope="col">Bedingung</th></tr>
${nachName.map((f) => `          <tr><th scope="row">${esc(de.cantons[f.k])}</th><td class="n">${f.mind} Jahre</td><td>${f.kanton ? `${esc(f.kanton)} J.` : '–'}</td><td>${f.gemeinde ? `${esc(f.gemeinde)} J.` : '–'}</td><td>${esc(f.bed)} [[q:kt${f.k}]]</td></tr>`).join('\n')}
        </table></div>`;

const KARTE = '/kantonsatlas/#karte-';

export const AUFENTHALT = {
  pfad: 'aufenthalt',
  titel: 'Aufenthalt in der Schweiz: Bewilligung, Niederlassung, Einbürgerung',
  kicker: 'Aufenthalt erklärt',
  brotkrume: 'Aufenthalt',
  beschreibung:
    'Welcher Ausweis was erlaubt, wie man ihn verlängert, wann die Niederlassung möglich ist und wie die Einbürgerung abläuft. Mit den Wohnsitzfristen aller 26 Kantone.',
  stand: 'Gesetze und Verordnungen des Bundes in der geltenden Fassung, gelesen im Dezember 2026; SEM-Weisungen Ausländerbereich Stand 1. November 2026; kantonale Wohnsitzfristen gelesen am 6. und 7. Dezember 2026.',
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
    'Diese Seite ist eine <strong>Orientierungshilfe auf Basis öffentlicher Informationen — keine Rechtsberatung</strong>. Sie beschreibt die Regel; ob sie für Sie gilt, entscheiden die Behörden im Einzelfall. Massgebend sind der Gesetzestext, Ihre Verfügung und die zuständige Stelle. Kostenlose Beratung bieten unter anderem die Beratungsstellen für Migrantinnen und Migranten in Ihrem Kanton.',
  vorspann:
    'Wer ohne Schweizer Pass in der Schweiz lebt, hat einen Ausweis. Er sagt, wie lange Sie bleiben dürfen und was erlaubt ist. Der Ausweis verlängert sich nicht von selbst, und der Weg zum Schweizer Pass führt über ein Gesuch. Diese Seite ordnet die Stufen: ankommen, Bewilligung, Niederlassung, Einbürgerung.',
  abschnitte: [
    {
      id: 'zwei-wege',
      titel: '1. Zwei Wege: mit EU/EFTA-Pass oder ohne',
      bild: `<ul class="irrtum kern" role="list">
          <li><strong>EU und EFTA</strong><span class="leise"> und ihre Familienangehörigen: zuerst das Freizügigkeitsabkommen</span></li>
          <li><strong>alle anderen</strong><span class="leise">: das Ausländer- und Integrationsgesetz (AIG)</span></li>
        </ul>`,
      kurz: 'Für Staatsangehörige der EU und EFTA und ihre Familienangehörigen gilt zuerst das Freizügigkeitsabkommen, für alle anderen das Ausländer- und Integrationsgesetz. [[q:aig]]',
      wege: [{ href: appBeispiel('zuzug'), text: 'In der App: Neu in der Schweiz' }],
      html: `
        <p>Für Staatsangehörige der EU und der EFTA und für ihre Familienangehörigen gilt zuerst das Freizügigkeitsabkommen. Das gilt auch für Familienangehörige, die selbst keinen EU- oder EFTA-Pass haben. Das Ausländer- und Integrationsgesetz gilt für sie nur, wo das Abkommen nichts anderes regelt oder wo das Gesetz günstiger ist. [[q:aig]] [[q:fza]]</p>
        <p>Für alle anderen gilt das Ausländer- und Integrationsgesetz (AIG) mit seiner Verordnung (VZAE). Die meisten Regeln auf dieser Seite stammen aus diesen beiden Erlassen. [[q:vzae]]</p>`,
    },
    {
      id: 'ausweise',
      titel: '2. Die Ausweise L, B und C',
      bild: `<ol class="zeit kern" role="list" aria-label="Die Stufen bis zum Schweizer Pass">
          <li><span class="jahr">L</span><span class="was">Kurzaufenthalt, befristet</span></li>
          <li><span class="jahr">B</span><span class="was">Aufenthalt, befristet, wird verlängert</span></li>
          <li><span class="jahr">C</span><span class="was">Niederlassung, unbefristet</span></li>
          <li><span class="jahr">Pass</span><span class="was">Einbürgerung auf Gesuch</span></li>
        </ol>`,
      kurz: 'L ist kurz und befristet, B ist befristet und wird verlängert, C ist unbefristet. [[q:aig]]',
      wege: [{ href: appBeispiel('bewilligung'), text: 'In der App: Aufenthaltsbewilligung verlängern' }],
      html: `
        <p><strong>L, Kurzaufenthalt:</strong> für befristete Aufenthalte bis zu einem Jahr. Sie lässt sich höchstens bis zu zwei Jahren verlängern. [[q:aig]]</p>
        <p><strong>B, Aufenthalt:</strong> für einen Aufenthalt von mehr als einem Jahr, befristet. Sie wird verlängert, wenn die Voraussetzungen weiter erfüllt sind. [[q:aig]]</p>
        <p><strong>C, Niederlassung:</strong> unbefristet und ohne Bedingungen. Wie man sie erhält, steht in Teil 5. [[q:aig]]</p>
        <p>Daneben gibt es Ausweise für Asylsuchende, vorläufig Aufgenommene und Schutzbedürftige (N, F, S). Sie gehören zu einem eigenen Verfahren, siehe Teil 7.</p>`,
    },
    {
      id: 'ankommen',
      titel: '3. Ankommen: anmelden und eine Stelle antreten',
      bild: `<ol class="zeit kern" role="list" aria-label="Die ersten Fristen">
          <li><span class="jahr">14 Tage</span><span class="was">bei der Gemeinde anmelden</span></li>
          <li><span class="jahr">vor der Arbeit</span><span class="was">anmelden, wenn eine Bewilligung nötig ist</span></li>
        </ol>`,
      kurz: 'Melden Sie sich innert 14 Tagen nach der Einreise bei der Gemeinde an, und vor dem ersten Arbeitstag, wenn Sie für die Arbeit eine Bewilligung brauchen. [[q:rhg]] [[q:aig]]',
      wege: [{ href: appBeispiel('zuzug'), text: 'In der App: Neu in der Schweiz, mit Frist im Kalender' }],
      html: `
        <p>Melden Sie sich bei der Einwohnerkontrolle Ihrer Wohngemeinde an, spätestens 14 Tage nach der Einreise. In manchen Kantonen nimmt eine andere Stelle die Anmeldung entgegen; das bestimmt der Kanton. [[q:rhg]]</p>
        <p>Wer hier arbeitet und dafür eine Bewilligung braucht, meldet sich schon vor dem ersten Arbeitstag an. [[q:aig]] Wer ohne EU- oder EFTA-Pass aus dem Ausland zum Arbeiten herkommt, braucht eine Bewilligung; bei einer Anstellung beantragt sie die Arbeitgeberin oder der Arbeitgeber. [[q:aig]]</p>
        <p>Welche Bewilligung und welche Unterlagen nötig sind, hängt von Staatsangehörigkeit und Zweck des Aufenthalts ab. Auskunft geben die Gemeinde und das kantonale Migrationsamt.</p>`,
    },
    {
      id: 'dranbleiben',
      titel: '4. Dranbleiben: verlängern und Änderungen melden',
      bild: `<ol class="zeit kern" role="list" aria-label="Verlängern und melden">
          <li><span class="jahr">14 Tage vorher</span><span class="was">Verlängerung spätestens beantragen</span></li>
          <li><span class="jahr">14 Tage</span><span class="was">Umzug melden</span></li>
          <li><span class="jahr">vorher</span><span class="was">Bewilligung des neuen Kantons</span></li>
        </ol>`,
      kurz: 'Die Bewilligung verlängert sich nicht von selbst: Das Gesuch muss spätestens 14 Tage vor Ablauf eingereicht sein. [[q:vzae]]',
      wege: [{ href: appBeispiel('bewilligung'), text: 'In der App: Frist zum Verlängern berechnen' }, { href: appBeispiel('umzug'), text: 'In der App: Umzug' }],
      html: `
        <p>Die Aufenthaltsbewilligung (B) wird nicht automatisch verlängert. Das Gesuch muss spätestens 14 Tage vor Ablauf eingereicht sein, frühestens drei Monate davor. [[q:vzae]] Die Niederlassung (C) selbst ist unbefristet, ihr Ausweis aber nicht: Er muss spätestens 14 Tage vor Ablauf zur Verlängerung vorgelegt werden. [[q:vzae]]</p>
        <p>Einen Umzug innerhalb der Schweiz melden Sie innert 14 Tagen. [[q:vzae]] Mit einer Kurzaufenthalts- oder Aufenthaltsbewilligung (L oder B) braucht der Wechsel in einen anderen Kanton vorher eine Bewilligung des neuen Kantons. [[q:aig]]</p>
        <p>Mit einer Aufenthaltsbewilligung (B) zur Erwerbstätigkeit können Sie die Stelle ohne weitere Bewilligung wechseln. Mit einer Kurzaufenthaltsbewilligung (L) geht das nur aus wichtigen Gründen und mit Bewilligung. [[q:aig]] Mit EU- oder EFTA-Pass wechseln Sie Stelle und Kanton frei. [[q:fza]]</p>`,
    },
    {
      id: 'niederlassung',
      titel: '5. Der Weg zur Niederlassung (C)',
      bild: `<ul class="irrtum" role="list">
          <li><span class="falsch"><span class="sr-only">Irrtum: </span>Prämienverbilligung gefährdet die Bewilligung.</span><span class="richtig"><span class="sr-only">Richtig: </span>Sie gilt im Ausländerrecht in der Regel nicht als Sozialhilfe.</span></li>
        </ul>`,
      kurz: 'In der Regel nach zehn Jahren, davon die letzten fünf ohne Unterbruch mit Aufenthaltsbewilligung, ist die Niederlassung (C) möglich; bei guter Integration frühestens nach fünf Jahren. [[q:aig]]',
      wege: [{ href: '/praemienverbilligung/', text: 'Prämienverbilligung' }, { href: '/ergaenzungsleistungen/', text: 'Ergänzungsleistungen' }, { href: KARTE + 'niederlassung', text: 'Auf der Karte: Niederlassung C' }],
      html: `
        <p>In der Regel nach zehn Jahren Aufenthalt, davon die letzten fünf ohne Unterbruch mit Aufenthaltsbewilligung, kann die Niederlassungsbewilligung (C) erteilt werden. Mitgezählt werden Jahre mit Kurzaufenthalts- oder Aufenthaltsbewilligung. Bei erfolgreicher Integration, vor allem mit guten Kenntnissen einer Landessprache, frühestens nach fünf Jahren. Es ist eine Kann-Bestimmung. [[q:aig]]</p>
        <p>Zur Integration zählen etwa die öffentliche Sicherheit und Ordnung, die Werte der Bundesverfassung, Sprachkenntnisse und die Teilnahme am Wirtschaftsleben oder an einer Ausbildung. [[q:aig]]</p>
        <h3>Prämienverbilligung, Ergänzungsleistungen, Sozialhilfe</h3>
        <p><strong>Prämienverbilligung</strong> gilt im Ausländerrecht in der Regel nicht als Sozialhilfe. Ausnahme: Ist Ihre Bewilligung an genügend eigene Mittel geknüpft, fragen Sie vorher beim Migrationsamt oder bei einer Beratungsstelle nach. [[q:semWeisungen]]</p>
        <p><strong>Ergänzungsleistungen (EL)</strong> gelten ebenfalls nicht als Sozialhilfe. Wer jährliche EL bezieht, kann aber in der Regel keine Familienangehörigen nachziehen, und die EL-Stelle meldet den Bezug dem Migrationsamt. [[q:semWeisungen]] [[q:aig]]</p>
        <p><strong>Sozialhilfe</strong> kann Folgen haben: Sie kann zum Widerruf einer Bewilligung führen. Bei der Niederlassung sind die Hürden höher, und die C kann auch durch eine B ersetzt werden. Das Amt wägt den Einzelfall ab. [[q:aig]] Wer in Not ist, soll Hilfe beantragen und sich gleichzeitig beraten lassen.</p>`,
    },
    {
      id: 'einbuergerung',
      titel: '6. Einbürgerung: Gemeinde, Kanton und Bund',
      bild: `<ol class="zeit kern" role="list" aria-label="Wer bei der Einbürgerung entscheidet">
          <li><span class="jahr">Gemeinde</span><span class="was">je nach Kanton: Gesuch und Prüfung</span></li>
          <li><span class="jahr">Kanton</span><span class="was">prüft und sichert zu</span></li>
          <li><span class="jahr">Bund</span><span class="was">SEM erteilt die Bewilligung</span></li>
          <li><span class="jahr">Kanton</span><span class="was">entscheidet</span></li>
        </ol>`,
      kurz: 'Für die ordentliche Einbürgerung braucht es die Niederlassung (C) und zehn Jahre Aufenthalt, dazu eine kantonale Wohnsitzfrist von zwei bis fünf Jahren. [[q:bueg]]',
      wege: [{ href: appBeispiel('einbuergerung'), text: 'In der App: Einbürgerung' }, { href: '/politsystem/', text: 'Politik erklärt: Gemeinde, Kanton, Bund' }, { href: KARTE + 'einbuergerung', text: 'Auf der Karte: Einbürgerungen' }],
      html: `
        <p><strong>Voraussetzungen:</strong> beim Gesuch eine Niederlassungsbewilligung (C) und insgesamt zehn Jahre Aufenthalt in der Schweiz, davon drei in den letzten fünf Jahren vor dem Gesuch. Jahre zwischen dem 8. und dem 18. Geburtstag zählen doppelt; tatsächlich hier gelebt haben müssen Sie aber mindestens sechs Jahre. [[q:bueg]]</p>
        <p>Angerechnet werden Jahre mit Aufenthalts- oder Niederlassungsbewilligung (B, C) und mit Legitimationskarte des EDA, Jahre mit vorläufiger Aufnahme (F) zur Hälfte. Jahre mit Ausweis L, N oder S zählen nicht. [[q:bueg]] [[q:semHandbuch]]</p>
        <p><strong>Integration und Sprache:</strong> Der Bund verlangt eine erfolgreiche Integration. In einer Landessprache gilt mündlich mindestens das Niveau B1, schriftlich A2. [[q:bueg]] [[q:buev]] Wer in den drei Jahren vor dem Gesuch oder während des Verfahrens Sozialhilfe bezieht, erfüllt die Voraussetzung nicht, ausser sie wird vollständig zurückbezahlt. [[q:buev]] Behinderung, Krankheit oder andere gewichtige persönliche Umstände werden angemessen berücksichtigt, und die Kantone können weitere Kriterien vorsehen. [[q:bueg]]</p>
        <p><strong>Das Gesuch:</strong> Wo Sie es einreichen, bestimmt der Kanton, oft ist es die Gemeinde. Das Verfahren in Kanton und Gemeinde regelt das kantonale Recht; eine Frist des Bundes dafür gibt es nicht. Eine Ablehnung muss begründet werden. [[q:bueg]] [[q:semKantone]] Kann der Kanton die Einbürgerung zusichern, erteilt das Staatssekretariat für Migration (SEM) die Bewilligung des Bundes, in der Regel innert acht Monaten nach Eingang der vollständigen Unterlagen. [[q:buev]] Danach entscheidet der Kanton innert eines Jahres. [[q:bueg]] Gemeinde, Kanton und Bund können Gebühren verlangen, höchstens kostendeckend; die Beträge sind je Kanton verschieden. [[q:bueg]]</p>
        <p><strong>Erleichtert:</strong> Wer mit einer Schweizerin oder einem Schweizer verheiratet ist, seit drei Jahren in ehelicher Gemeinschaft lebt und insgesamt fünf Jahre in der Schweiz gewohnt hat, davon das letzte Jahr vor dem Gesuch, kann ein Gesuch um erleichterte Einbürgerung stellen. In der Schweiz geborene Personen der dritten Ausländergeneration können es unter bestimmten Voraussetzungen vor dem 25. Geburtstag. Hier entscheidet das SEM, in der Regel innert zwölf Monaten. [[q:bueg]] [[q:buev]] [[q:semOrdentlich]]</p>
        <h3>Wie lange in Ihrem Kanton?</h3>
        <p>Jeder Kanton verlangt eine eigene Mindestwohndauer, im Rahmen von zwei bis fünf Jahren. [[q:bueg]] Manche Kantone nennen nur eine Frist für die Gemeinde; die Zeit in der Gemeinde ist dann zugleich die Zeit im Kanton. Die Spalte «mindestens» zeigt deshalb die längere der beiden. Ausnahmen, etwa für Jugendliche oder eingetragene Partnerschaften, stehen im jeweiligen Gesetz.</p>
        ${fristenTabelle}`,
    },
    {
      id: 'asyl',
      titel: '7. Asyl und Schutz: ein eigenes Verfahren',
      bild: `<ul class="chips" role="list" aria-label="Ausweise im Asylbereich">
          <li>N · Asylgesuch läuft</li><li>F · vorläufig aufgenommen</li><li>S · Schutzbedürftige</li><li>B · anerkannte Flüchtlinge</li>
        </ul>`,
      kurz: 'Die Fristen gegen einen Entscheid sind sehr kurz, oft nur wenige Arbeitstage. Ihre Frist steht im Entscheid. Gehen Sie am selben Tag zur Rechtsvertretung. [[q:asylg]]',
      wege: [{ href: appBeispiel('asyl'), text: 'In der App: Asyl und Schutz, mit Beratung im Kanton' }, { href: KARTE + 'ausweisf', text: 'Auf der Karte: Ausweis F und Arbeit' }],
      html: `
        <p>Wer in der Schweiz Schutz sucht, durchläuft ein eigenes Verfahren nach dem Asylgesetz. Zuständig ist das Staatssekretariat für Migration (SEM). [[q:semAsylverfahren]]</p>
        <p><strong>Die Ausweise:</strong> N während des Verfahrens; F für vorläufig Aufgenommene, wenn eine Wegweisung nicht möglich, nicht zulässig oder nicht zumutbar ist, F ist keine Bewilligung [[q:aig]]; S für Schutzbedürftige; B für anerkannte Flüchtlinge mit Asyl.</p>
        <p><strong>Arbeiten mit Ausweis F</strong> ist in der ganzen Schweiz erlaubt. Die Stelle wird vorher gemeldet, von der Arbeitgeberseite oder bei selbständiger Arbeit von Ihnen selbst. [[q:aig]]</p>
        <p><strong>Fristen:</strong> Gegen einen Entscheid gelten sehr kurze Fristen, oft nur wenige Arbeitstage. Ihre Frist steht im Entscheid. [[q:asylg]] Im Bundesasylzentrum gibt es eine unentgeltliche Beratung und Rechtsvertretung. Hält sie eine Beschwerde für aussichtslos, kann sie das Mandat beenden; wenden Sie sich dann sofort an eine Rechtsberatungsstelle, die Frist läuft weiter. [[q:asylg]] [[q:sfh]]</p>
        <p>Mehr zum Verfahren, zu den Rechten und zur Beratung in Ihrem Kanton zeigt die Seite «Asyl und Schutz» in der App. Eine eigene Erklärseite zum Asyl ist vorgesehen.</p>`,
    },
    {
      id: 'wegziehen',
      titel: '8. Wegziehen: die Bewilligung erlischt',
      bild: `<ol class="zeit kern" role="list" aria-label="Wegzug mit Ausländerausweis">
          <li><span class="jahr">vorher</span><span class="was">für die C: Gesuch ans Migrationsamt</span></li>
          <li><span class="jahr">14 Tage vorher</span><span class="was">bei der Gemeinde abmelden</span></li>
          <li><span class="jahr">Abmeldung</span><span class="was">die Bewilligung erlischt</span></li>
        </ol>`,
      kurz: 'Mit Ausländerausweis melden Sie sich spätestens 14 Tage vor der Ausreise ab; mit der Abmeldung erlischt die Bewilligung. [[q:vzae]] [[q:aig]]',
      wege: [{ href: appBeispiel('wegzug'), text: 'In der App: Wegzug ins Ausland, mit Krankenkasse und AHV' }],
      html: `
        <p>Mit Ausländerausweis melden Sie sich spätestens 14 Tage vor der Ausreise bei der Gemeinde ab. [[q:vzae]] Mit der Abmeldung erlischt Ihre Bewilligung. Ohne Abmeldung erlischt sie nach sechs Monaten im Ausland; kurze Besuche in der Schweiz unterbrechen diese Frist nicht. [[q:aig]] [[q:vzae]]</p>
        <p>Für die Niederlassung (C) <strong>kann</strong> das Migrationsamt auf begründetes Gesuch die Bewilligung bis vier Jahre aufrechterhalten. Es entscheidet nach Ermessen. Das Gesuch muss vor Ablauf der sechs Monate dort sein; stellen Sie es am besten vor der Ausreise und vor der Abmeldung. [[q:aig]] [[q:vzae]] [[q:semWeisungen]]</p>
        <p>Was beim Wegzug sonst zu erledigen ist, etwa Krankenkasse, AHV und Pensionskasse, zeigt der Ablauf «Wegzug ins Ausland» in der App.</p>`,
    },
    {
      id: 'fragen',
      titel: 'Häufige Fragen',
      bild: '',
      kurz: 'Die Antworten beschreiben die Regel. Ob sie für Sie gilt, entscheidet das Migrationsamt im Einzelfall.',
      wege: [{ href: '/was-steht-mir-zu/', text: 'Was steht mir zu?' }],
      html: `
        <h3>Schadet die Prämienverbilligung meiner Bewilligung?</h3>
        <p>In der Regel nicht. Sie gilt im Ausländerrecht nicht als Sozialhilfe. Ist Ihre Bewilligung an genügend eigene Mittel geknüpft, fragen Sie vorher beim Migrationsamt oder bei einer Beratungsstelle nach. [[q:semWeisungen]]</p>
        <h3>Und Sozialhilfe?</h3>
        <p>Sozialhilfe kann zum Widerruf einer Bewilligung führen; bei der C sind die Hürden höher. [[q:aig]] Für die Einbürgerung gilt: Wer in den drei Jahren vor dem Gesuch oder während des Verfahrens Sozialhilfe bezieht, erfüllt die Voraussetzung nicht, ausser sie wird vollständig zurückbezahlt. [[q:buev]] Wer in Not ist, soll Hilfe beantragen und sich gleichzeitig beraten lassen.</p>
        <h3>Darf ich mit B in einen anderen Kanton ziehen?</h3>
        <p>Erst mit einer Bewilligung des neuen Kantons. [[q:aig]]</p>
        <h3>Zählen die Jahre mit Ausweis S für die Einbürgerung?</h3>
        <p>Nein. Jahre mit Ausweis S werden nicht an die Aufenthaltsdauer angerechnet. [[q:semHandbuch]]</p>
        <h3>Darf ich mit Ausweis F arbeiten?</h3>
        <p>Ja, in der ganzen Schweiz. Die Stelle wird vorher gemeldet. [[q:aig]]</p>
        <h3>Verliere ich die C, wenn ich länger ins Ausland gehe?</h3>
        <p>Mit der Abmeldung erlischt sie sofort, ohne Abmeldung nach sechs Monaten im Ausland. Auf begründetes Gesuch kann das Migrationsamt sie bis vier Jahre aufrechterhalten; stellen Sie das Gesuch vor der Ausreise. [[q:aig]] [[q:vzae]]</p>
        <h3>Ich habe einen negativen Asylentscheid. Was jetzt?</h3>
        <p>Heute noch zur Rechtsvertretung. Ihre Frist steht im Entscheid. [[q:asylg]]</p>`,
    },
  ],
  quellen: [
    { key: 'aig', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.20', titel: 'Bundesgesetz über die Ausländerinnen und Ausländer und über die Integration (AIG)', url: FED('2007/758'), belegt: 'Art. 2 (Geltung neben dem Freizügigkeitsabkommen), 11 und 12 (Bewilligung, Anmeldung vor Stellenantritt), 32 bis 34 (L, B, C), 37 und 38 (Kantons- und Stellenwechsel), 43 (Familiennachzug und EL), 58a (Integrationskriterien), 61 (Erlöschen, Aufrechterhaltung der C), 62 und 63 (Widerruf, Rückstufung), 83 und 85a (vorläufige Aufnahme, Erwerbstätigkeit), 96 (Ermessen), 97 (Meldung der EL)', amtlich: true },
    { key: 'vzae', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.201', titel: 'Verordnung über Zulassung, Aufenthalt und Erwerbstätigkeit (VZAE)', url: FED('2007/759'), belegt: 'Art. 15 (Umzug und Abmeldung), 59 und 63 (Verlängerung von B und Ausweis C), 79 (Aufrechterhaltung der C)', amtlich: true },
    { key: 'fza', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 0.142.112.681', titel: 'Abkommen zwischen der Schweiz und der EG und ihren Mitgliedstaaten über die Freizügigkeit (FZA)', url: FED('2002/243'), belegt: 'Freizügigkeit für Staatsangehörige der EU und EFTA und ihre Familienangehörigen', amtlich: true },
    { key: 'rhg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 431.02', titel: 'Registerharmonisierungsgesetz (RHG)', url: FED('2006/619'), belegt: 'Art. 11 Bst. a: Anmeldung innert 14 Tagen', amtlich: true },
    { key: 'bueg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 141.0', titel: 'Bundesgesetz über das Schweizer Bürgerrecht (BüG)', url: FED('2016/404'), belegt: 'Art. 9 (C und zehn Jahre), 11 und 12 (Integration), 13 bis 16 (Verfahren), 18 (kantonale Wohnsitzfrist), 21, 24a und 25 (erleichterte Einbürgerung), 33 (Anrechnung), 35 (Gebühren)', amtlich: true },
    { key: 'buev', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 141.01', titel: 'Verordnung über das Schweizer Bürgerrecht (BüV)', url: FED('2016/405'), belegt: 'Art. 6 (Sprache B1/A2), 7 Abs. 3 (Sozialhilfe), 23 Abs. 1 und 2 (Fristen des SEM)', amtlich: true },
    { key: 'asylg', herausgeber: 'Systematische Sammlung des Bundesrechts, SR 142.31', titel: 'Asylgesetz (AsylG)', url: FED('1999/358'), belegt: 'Art. 102f (unentgeltliche Beratung und Rechtsvertretung), 102h Abs. 4 (Ende des Mandats), 102l (Rechtsberatung nach Zuweisung an den Kanton), 108 (Beschwerdefristen)', amtlich: true },
    { key: 'semWeisungen', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Weisungen und Erläuterungen Ausländerbereich (Weisungen AIG)', datum: 'Stand 1. November 2026', url: 'https://www.sem.admin.ch/dam/de/sd-web/ttbe59Oe39ie/weisungen-aig-d.pdf', belegt: 'Ziff. 6.13.1, S. 141–142: EL und Prämienverbilligung sind im Ausländerrecht keine Sozialhilfe, Vorbehalt «ausreichende finanzielle Mittel», Meldung der EL; Aufrechterhaltung der Niederlassungsbewilligung nach Ermessen', amtlich: true },
    { key: 'semHandbuch', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Handbuch Bürgerrecht, Kapitel 3: Formelle Einbürgerungsvoraussetzungen', datum: 'PDF vom 21.02.2024, gelesen 07.12.2026', url: 'https://www.sem.admin.ch/dam/de/sd-web/SnQ10LzoHfe8/hb-bueg20-kap3.pdf', belegt: 'S. 10: Aufenthalte mit Ausweis L, G, N und S werden nicht angerechnet', amtlich: true },
    { key: 'semOrdentlich', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Die ordentliche Einbürgerung', datum: 'veröffentlicht 31.07.2026', url: 'https://www.sem.admin.ch/de/ordentliche-einbuergerung', belegt: 'Überblick über die Voraussetzungen und das Verfahren', amtlich: true },
    { key: 'semKantone', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Kantonale Einbürgerungsbehörden', url: 'https://www.sem.admin.ch/de/kantonale-einbuergerungsbehoerden', belegt: 'wohin das Gesuch geht', amtlich: true },
    { key: 'semAsylverfahren', herausgeber: 'Staatssekretariat für Migration (SEM)', titel: 'Das Asylverfahren', url: 'https://www.sem.admin.ch/de/asylverfahren', belegt: 'Ablauf des Asylverfahrens, Bundesasylzentren', amtlich: true },
    { key: 'sfh', herausgeber: 'Schweizerische Flüchtlingshilfe (privater Verein)', titel: 'Rechtsberatungsstellen für Asylsuchende', url: 'https://www.fluechtlingshilfe.ch/', belegt: 'Verzeichnis der Rechtsberatungsstellen', amtlich: false },
    ...FRISTEN.map((f) => ({
      key: `kt${f.k}`,
      herausgeber: `Kanton ${de.cantons[f.k]}, amtliche Gesetzessammlung`,
      titel: f.erlass,
      datum: `${f.fassung}, gelesen am 6./7.12.2026`,
      url: f.url,
      belegt: `Wohnsitzfrist für die ordentliche Einbürgerung: ${f.mind} Jahre (${f.bed})`,
      amtlich: true,
    })),
  ],
  quellenHinweis:
    'Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine Zusammenarbeit und keine Billigung. Die Schweizerische Flüchtlingshilfe ist ein privater Verein, keine Behörde. Ihr Verzeichnis nennt Rechtsberatungsstellen; die Rechtsvertretung im Bundesasylzentrum wird vom SEM zugeteilt (AsylG Art. 102f, 102h). Einige kantonale Gesetzessammlungen zeigen ihren Text erst im Browser an.',
  gesetze: 'AIG Art. 2, 11, 12, 32, 33, 34, 37, 38, 41, 43, 58a, 61, 62, 63, 83, 85a, 96, 97 Abs. 3 Bst. dter; VZAE Art. 15, 59, 63, 79; RHG Art. 11 Bst. a; BüG Art. 9, 11 bis 16, 18, 21, 24a, 25, 33, 35; BüV Art. 6, 7, 23; AsylG Art. 102f, 102h, 102l, 108; ELG Art. 26a.',
  eigeneRechnungen: [
    'Spalte «mindestens» der Kantonstabelle: die längere der beiden Fristen (Kanton, Gemeinde) aus dem jeweiligen Gesetz. Wo die Gemeinde die Frist festlegt (FR, BL, VD), zählt die Frist des Kantons.',
  ],
};
