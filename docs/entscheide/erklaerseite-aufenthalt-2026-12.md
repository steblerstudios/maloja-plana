# Erklärseite «Aufenthalt, Bewilligung, Einbürgerung» · Konzept (06.12.2026)

Auftrag: Kandidat 6 aus «Wo etwas fehlt» (`app-ueberblick-2026-11.md`, 21 Verweise, Bereich Behörden).
**Stand 27.12.2026:** gebaut (Freigabe «Aufenthalt + Stipendien», 10.12.2026), als Entwurfs-PR offen, nicht gemergt.
Zweig `claude/erklaerseite-aufenthalt`.

Grundlage: die fünf App-Abläufe `bewilligung` (`src/BewilligungFristen.jsx`), `zuzug` (`src/ZuzugAusland.jsx`),
`einbuergerung` (`src/Einbuergerung.jsx`), `asyl` (`src/AsylView.jsx`, Daten `src/data/asylData.js`) und `wegzug`
(`src/Wegzug.jsx`) mit ihren Texten in `src/i18n/de.js` (Blöcke ab Zeile 526, 819, 855, 990, 7912). Diese Texte sind
im September bis November 2026 fachgeprüft worden und tragen ihre Artikel. Die Seite sagt **nichts, was die App nicht
schon sagt**, ausser an den Stellen, die unten als «neu» markiert sind; die brauchen die volle Prüfung.

---

## (a) Wer liest die Seite, und welche eine Frage beantwortet sie

**Wer:** Menschen ohne Schweizer Pass, die hier leben oder herkommen, und ihre Angehörigen. Viele lesen in einer
unsicheren Lage: eine Bewilligung läuft ab, ein Brief vom Migrationsamt liegt da, die Frage «darf ich Hilfe annehmen,
ohne meine Bewilligung zu gefährden?» steht im Raum. Viele lesen Deutsch nicht als erste Sprache.
Daraus folgt der Ton: kurze Sätze, keine Wertung (weder «Integration ist Pflicht» noch «das System ist hart»),
jede Folge mit dem Artikel dazu, und bei jeder Folge der Weg zur Beratung.

**Die eine Frage:** *«Was erlaubt mein Ausweis, und wie geht es weiter?»*
Die Seite zeigt die Leiter **Ankommen → Bewilligung (L/B) → Niederlassung (C) → Bürgerrecht** und an jeder Stufe:
was gilt, was man selbst tun muss (es kommt nichts von allein), wer entscheidet.

### Gehört Asyl auf eine eigene Seite? Prüfung

| | spricht für **eine** Seite | spricht für **eine eigene Asyl-Seite** |
|---|---|---|
| Recht | Ausweis F zählt für die Einbürgerung zur Hälfte, N und S gar nicht (BüG Art. 33); der Weg F → B führt über das AIG | anderes Gesetz (AsylG statt AIG), andere Behörde im Verfahren (SEM, Bundesasylzentrum statt Gemeinde und Migrationsamt) |
| Lage der Lesenden | wer anerkannt ist (B-Flüchtling), steht danach auf derselben Leiter | wer im Verfahren ist, hat Fristen von **5 oder 7 Arbeitstagen** (AsylG Art. 108) und braucht sofort Beratung, keine Übersicht über die C-Bewilligung |
| Ton | | «Bewilligung verlängern» und «Einbürgerung» lesen sich für jemanden mit Ausweis N wie Hohn oder wie Versprechen; beides wäre falsch |
| App | | die App hat für Asyl schon eine eigene, lange Seite (Status, Verfahren, Rechte, Beratung je Kanton) |

**Vorschlag Claude:** Asyl bekommt auf dieser Seite **einen kurzen Teil** «Asyl und Schutz: ein eigenes Verfahren»
(nur: welche Ausweise es gibt, dass die Fristen kurz sind, wo es kostenlose Beratung gibt) und **später eine eigene
Seite** `/asyl/`. Die eigene Seite ist ein zusätzlicher Kandidat, nicht Teil dieser Sitzung. Entscheid: Frage G1.

---

## (b) Gliederung

Form wie `/ergaenzungsleistungen/` und `/steuern/` (`scripts/seiten-inhalt.mjs`): `vorspann`, `schichten: true`,
`abschnitte` mit `bild` / `kurzAbsatz` / `wege` / `titel` / `absaetze`, dann `faq`, `quellen`, `hintergrund`.
**Keine Beträge** (Gebühren sind je Kanton und Gemeinde verschieden, BüG Art. 35; eine Zahl veraltet still).
Fristen in Tagen stehen da, wo das Gesetz sie nennt.

Arbeitstitel: **«Aufenthalt in der Schweiz: Bewilligung, Niederlassung, Einbürgerung»**
Adresse-Vorschlag: `/aufenthalt/` (Frage G2). Brotkrume «Aufenthalt».

**Vorspann (Entwurf):** Wer ohne Schweizer Pass in der Schweiz lebt, hat einen Ausweis, der sagt, wie lange man bleiben
darf und was erlaubt ist. Der Ausweis verlängert sich nicht von selbst, und der Weg zum Schweizer Pass führt über ein
Gesuch. Diese Seite ordnet die Stufen. Sie ersetzt keine Beratung; verbindlich sind Gemeinde, Migrationsamt und SEM.
Stand: Dezember 2026.

| Teil | Titel (Entwurf) | Inhalt in einem Satz | Belege | Weg in die App |
|---|---|---|---|---|
| 1 | Zwei Wege: mit EU/EFTA-Pass oder ohne | Für Staatsangehörige der EU und EFTA **und ihre Familienangehörigen** gilt zuerst das Freizügigkeitsabkommen; das AIG nur, wo das Abkommen nichts anderes regelt oder das AIG günstiger ist; für alle anderen das AIG. | AIG Art. 2 Abs. 2 und 3 (**neu**); FZA; VFP Art. 9 | `zuzug` |
| 2 | Die Ausweise L, B und C | L ist befristet und kurz, B ist befristet und wird verlängert, C ist unbefristet. | AIG Art. 32, 33, 34 | `bewilligung` |
| 3 | Ankommen: anmelden und eine Stelle antreten | Anmeldung bei der Gemeinde (oder der Stelle, die der Kanton bestimmt) innert 14 Tagen; wer arbeitet und eine Bewilligung braucht, vor dem ersten Arbeitstag; wer ohne EU/EFTA-Pass aus dem Ausland zum Arbeiten herkommt, braucht eine Bewilligung (nicht «immer»: mit Ausweis F oder als anerkannter Flüchtling genügt eine Meldung, siehe Teil 7). | 14 Tage: RHG Art. 11 Bst. a (VZAE Art. 10 nur für Aufenthalt ohne Erwerb); vor Stellenantritt: AIG Art. 12 Abs. 1; Bewilligung: AIG Art. 11 Abs. 1 | `zuzug` |
| 4 | Dranbleiben: verlängern und Änderungen melden | Verlängern spätestens 14 Tage vor Ablauf; Umzug in einen anderen Kanton braucht vorher dessen Bewilligung; Stellenwechsel mit B (zur Erwerbstätigkeit) frei, mit L nur aus wichtigen Gründen und mit Bewilligung; für den Ausweis C gilt dieselbe 14-Tage-Frist. | VZAE Art. 59 (B), Art. 63 (C), Art. 15; AIG Art. 32 Abs. 3, 37, 38 | `bewilligung`, `umzug` |
| 5 | Der Weg zur Niederlassung (C) | In der Regel nach zehn Jahren, bei guter Integration frühestens nach fünf; Sozialhilfe kann Folgen haben; Prämienverbilligung gilt im Ausländerrecht in der Regel nicht als Sozialhilfe. EL ebenfalls nicht, **aber** wer jährliche EL bezieht, kann keine Familie nachziehen, und das Migrationsamt wird informiert. | AIG Art. 34, 43 Abs. 1 Bst. e, 58a, 62, 63, 97 Abs. 3 Bst. d<sup>ter</sup> (**63, 97 neu**); ELG Art. 26a; SEM-Weisungen AIG Ziff. 6.13.1 | `bewilligung`, `premium`, Seite `/ergaenzungsleistungen/` |
| 6 | Einbürgerung: Gemeinde, Kanton und Bund | Zehn Jahre und C; Integration und Sprache (mündlich B1, schriftlich A2); Gesuch bei der Stelle, die der Kanton bestimmt (oft die Gemeinde), Bewilligung des Bundes, Entscheid des Kantons; erleichtert nach Heirat oder in der dritten Generation. | BüG Art. 9, 11, 12, 13, 14, 15, 16, 18, 21, 24a, 25, 33, 35; BüV Art. 6, 7, 23 | `einbuergerung`, `heirat` |
| 7 | Asyl und Schutz: ein eigenes Verfahren | Ausweise N, F, S und B für anerkannte Flüchtlinge; die Fristen gegen einen Entscheid sind sehr kurz, oft nur wenige Arbeitstage, und **die eigene Frist steht im Entscheid** (keine Zahl als Handlungsanweisung); unentgeltliche Beratung und Rechtsvertretung im Bundesasylzentrum; beendet die Rechtsvertretung das Mandat, bleibt der Weg zu einer Rechtsberatungsstelle. | AsylG Art. 102f, 102h Abs. 4, 102l, 108; AIG Art. 83, 85a (**83, 102l neu**) | `asyl` |
| 8 | Wegziehen: die Bewilligung erlischt | Mit Ausländerausweis abmelden spätestens 14 Tage vor der Ausreise; mit der Abmeldung erlischt die Bewilligung; für die C **kann** das Migrationsamt auf begründetes Gesuch, gestellt vor der Ausreise, die Bewilligung bis vier Jahre aufrechterhalten (Ermessen). | VZAE Art. 15, 79; AIG Art. 61; SEM-Weisungen AIG (Aufrechterhaltung der C) | `wegzug` |

Bilder je Teil wie bei den Vorbildern (statisch, kein Skript): Teil 2 eine Stufenleiter `ol.zeit` (L · B · C · Pass),
Teil 6 drei Ebenen `ol.zeit` (Gemeinde · Kanton · Bund), Teil 5 ein Irrtum/Richtig-Paar `ul.irrtum`
(«Prämienverbilligung gefährdet die Bewilligung» → «gilt im Ausländerrecht in der Regel nicht als Sozialhilfe»;
nur für die Prämienverbilligung, nicht für EL).

**Häufige Fragen (Entwurf, je mit Beleg).** Darüber ein Satz: «Die Antworten beschreiben die Regel. Ob sie für Sie
gilt, entscheidet das Migrationsamt im Einzelfall.» Jede Antwort mit einer Folge nennt den Beratungsweg.
1. Schadet die Prämienverbilligung meiner Bewilligung? → In der Regel nicht. Sie gilt im Ausländerrecht nicht als
   Sozialhilfe (SEM-Weisungen AIG Ziff. 6.13.1, die BGE 135 II 265 E. 3.7 zitiert). Ausnahme aus derselben Ziffer:
   Ist Ihre Bewilligung an genügend eigene Mittel geknüpft, fragen Sie vorher beim Migrationsamt oder einer
   Beratungsstelle nach (AIG Art. 32 Abs. 2, 33 Abs. 2, 62 Abs. 1 Bst. d).
2. Und Sozialhilfe? → Bewilligung: Sozialhilfe kann zum Widerruf führen, bei der C sind die Hürden höher, die C kann
   auch durch eine B ersetzt werden; das Amt wägt den Einzelfall ab (AIG Art. 62 Abs. 1 Bst. e, Art. 63 Abs. 1
   Bst. c und Abs. 2, Art. 96). Einbürgerung: Wer in den drei Jahren vor dem Gesuch oder während des Verfahrens
   Sozialhilfe bezieht, erfüllt die Voraussetzung nicht, ausser sie wird vollständig zurückbezahlt (BüV Art. 7
   Abs. 3); Kantone können strenger sein (BüG Art. 12 Abs. 3). Dazu ausdrücklich: Wer in Not ist, soll Hilfe
   beantragen und sich gleichzeitig beraten lassen. Kein Satz, der davon abrät, Hilfe zu holen.
3. Darf ich mit B in einen anderen Kanton ziehen? → Erst mit Bewilligung des neuen Kantons (AIG Art. 37).
4. Was zählt für die zehn Jahre der Einbürgerung? → Zehn Jahre, davon drei in den letzten fünf vor dem Gesuch; Jahre
   zwischen 8 und 18 doppelt, mindestens sechs Jahre tatsächlich hier (BüG Art. 9 Abs. 1 Bst. b und Abs. 2).
   Angerechnet werden B, C und die Legitimationskarte des EDA, F zur Hälfte; N, L und S stehen nicht in der Aufzählung
   (BüG Art. 33 Abs. 1); für S ausdrücklich so im SEM-Handbuch Bürgerrecht, Kap. 3, S. 10. Wie die spätere B nach
   AsylG Art. 74 Abs. 2 zählt: offen, Anfrage ans SEM (G7). Dazu kantonal zwei bis fünf Jahre
   (BüG Art. 18).
5. Was kostet die Einbürgerung und wie lange dauert sie? → Höchstens kostendeckende Gebühren von Bund, Kanton und
   Gemeinde (BüG Art. 35), Beträge je Kanton verschieden. Wie lange Gemeinde und Kanton vorher prüfen, regelt das
   kantonale Recht; dafür gibt es keine Frist des Bundes (BüG Art. 15). Danach entscheidet das SEM bei der ordentlichen Einbürgerung in
   der Regel innert acht Monaten nach vollständigen Unterlagen (BüV Art. 23 Abs. 1), danach der Kanton innert eines
   Jahres (BüG Art. 14); bei der erleichterten Einbürgerung in der Regel innert zwölf Monaten (BüV Art. 23 Abs. 2).
6. Darf ich mit Ausweis F arbeiten? → Ja, in der ganzen Schweiz; die Stelle wird vorher gemeldet, von der
   Arbeitgeberseite oder bei selbständiger Arbeit von Ihnen selbst (AIG Art. 85a).
7. Verliere ich die C, wenn ich länger ins Ausland gehe? → Sie erlischt mit der Abmeldung (AIG Art. 61 Abs. 1
   Bst. a). Ohne Abmeldung erlischt sie nach sechs Monaten im Ausland; kurze Besuche in der Schweiz unterbrechen diese
   Frist nicht (AIG Art. 61 Abs. 2; VZAE Art. 79 Abs. 1). Auf begründetes Gesuch **kann** das Migrationsamt sie bis
   vier Jahre aufrechterhalten; es entscheidet nach Ermessen. Das Gesuch muss vor Ablauf der sechs Monate dort sein,
   am besten vor der Ausreise und vor der Abmeldung (AIG Art. 61 Abs. 2; VZAE Art. 79 Abs. 2; SEM-Weisungen AIG).
   (Wortlaut wie App `wegzug.step1Bewilligung`, `de.js:999`.)
8. Ich habe einen negativen Asylentscheid. Was jetzt? → Heute noch zur Rechtsvertretung; Ihre Frist steht im
   Entscheid (AsylG Art. 108). Beendet die Rechtsvertretung das Mandat, weil sie eine Beschwerde für aussichtslos
   hält, wenden Sie sich sofort an eine Rechtsberatungsstelle; die Frist läuft weiter (AsylG Art. 102h Abs. 4, 102l).

**Quellen:** siehe (c). **Weiterlesen (`hintergrund`):** `politsystem` (drei Ebenen, siehe f), `kantonsatlas`
(sobald es Behörden-Karten gibt, siehe e), `praemienverbilligung`, `ergaenzungsleistungen`.

**Was die Seite bewusst nicht tut:** keine Einschätzung von Chancen, keine Liste der Länder, keine Beträge,
keine Kantonsrangliste («wo es leichter geht»), keine Aussage zur Asylpolitik.

---

## (c) Quellen

**Gesetze** (Fedlex; ELI am 06.12.2026 über den Fedlex-SPARQL-Endpunkt aus der SR-Nummer bestimmt, Seiten mit
`curl` erreichbar, HTTP 200). Die Artikel-Anker folgen dem Muster der App (`#art_59`, `#art_85_a`).

| Schlüssel | Erlass | SR | Link | Artikel, die die Seite braucht |
|---|---|---|---|---|
| `aig` | Ausländer- und Integrationsgesetz (AIG) | 142.20 | https://www.fedlex.admin.ch/eli/cc/2007/758/de | Art. 2, 11, 12, 32, 33, 34, 37, 38, 58a, 61, 62, 63, 83, 85a |
| `vzae` | Verordnung über Zulassung, Aufenthalt und Erwerbstätigkeit (VZAE) | 142.201 | https://www.fedlex.admin.ch/eli/cc/2007/759/de | Art. 10, 15, 59, 79 |
| `vfp` | Verordnung über den freien Personenverkehr (VFP) | 142.203 | https://www.fedlex.admin.ch/eli/cc/2002/261/de | Art. 9 |
| `fza` | Freizügigkeitsabkommen Schweiz–EU (FZA) | 0.142.112.681 | https://www.fedlex.admin.ch/eli/cc/2002/243/de | Grundsatz Freizügigkeit (ohne Artikel auf der Seite) |
| `rhg` | Registerharmonisierungsgesetz (RHG) | 431.02 | https://www.fedlex.admin.ch/eli/cc/2006/619/de | Art. 11 |
| `bueg` | Bürgerrechtsgesetz (BüG) | 141.0 | https://www.fedlex.admin.ch/eli/cc/2016/404/de | Art. 9, 11, 12, 13, 14, 15, 16, 18, 21, 24a, 25, 33, 35 |
| `buev` | Bürgerrechtsverordnung (BüV) | 141.01 | https://www.fedlex.admin.ch/eli/cc/2016/405/de | Art. 2, 6, 7, 23 |
| `asylg` | Asylgesetz (AsylG) | 142.31 | https://www.fedlex.admin.ch/eli/cc/1999/358/de | Art. 102h, 108 |

**Ämter**

| Schlüssel | Herausgeber, Titel | Link | belegt |
|---|---|---|---|
| `semWeisungenAig` | SEM, Weisungen und Erläuterungen Ausländerbereich (Weisungen AIG), Stand 1. November 2026 | https://www.sem.admin.ch/dam/de/sd-web/ttbe59Oe39ie/weisungen-aig-d.pdf | Ziff. 6.13.1, gedruckte S. 141–142 (PDF-Seite 156 f.; Vorbehalt «ausreichende Mittel» auf S. 142): EL und Prämienverbilligung sind im AIG keine Sozialhilfe; Vorbehalt Bedingung «ausreichende Mittel» (am 06.12.2026 im PDF nachgelesen) |
| `semOrdentlich` | SEM, Die ordentliche Einbürgerung (veröffentlicht 31.07.2026) | https://www.sem.admin.ch/de/ordentliche-einbuergerung | zehn Jahre und C, Doppelzählung 8–18, F zur Hälfte, N und L nicht, kantonal zwei bis fünf Jahre |
| `semHeirat` | SEM, Verheiratet mit einer Schweizerin oder einem Schweizer | https://www.sem.admin.ch/de/verheiratet-mit-einer-schweizerin-oder-einem-schweizer | erleichterte Einbürgerung nach Heirat |
| `semDritte` | SEM, Ausländerinnen und Ausländer der dritten Generation | https://www.sem.admin.ch/de/auslaenderinnen-und-auslaender-der-dritten-generation | erleichterte Einbürgerung dritte Generation |
| `semKantone` | SEM, Kantonale Einbürgerungsbehörden | https://www.sem.admin.ch/de/kantonale-einbuergerungsbehoerden | wohin das Gesuch geht |
| `semAsylverfahren` | SEM, Das Asylverfahren | https://www.sem.admin.ch/de/asylverfahren | Ablauf, Bundesasylzentren |
| `semFaqAufenthalt` | SEM, FAQ Aufenthalt und Integrationskriterien | https://www.sem.admin.ch/de/faq-aufenthalt-und-integrationskriterien | Integrationskriterien, Sprachnachweise |
| `chEinbuergerung` | ch.ch (Bund und Kantone), Einbürgerung | https://www.ch.ch/de/auslander-in-der-schweiz/einburgerung/ | Einstieg für Lesende |

**Nicht amtlich, nur als Beratungsweg** (Block «Weitere Quellen», `amtlich: false`): Schweizerische Flüchtlingshilfe,
Verzeichnis der Rechtsberatungsstellen. URL wird beim Bau neu bestimmt und geprüft (der PDF-Verweis in
`src/data/asylData.js:74` veraltet leicht). Eigener `quellenHinweis` nach dem Vorbild `scripts/seiten/krankenkasse.mjs`
(Vorschlag rechts-pruefer): «Maloja Plana steht mit diesen Stellen in keiner Verbindung; die Verlinkung bedeutet keine
Zusammenarbeit und keine Billigung. Die Schweizerische Flüchtlingshilfe ist ein privater Verein, keine Behörde. Ihr
Verzeichnis nennt Rechtsberatungsstellen; die Rechtsvertretung im Bundesasylzentrum wird vom SEM zugeteilt
(AsylG Art. 102f, 102h).»

**Linkprüfung:** Ergebnis des `link-checker` unten im Abschnitt «Prüfung».

---

## (d) Knöpfe zwischen Seite und App

**Seite → App** («Beispiel ansehen», `WERKZEUG_IN_DER_APP` in `scripts/build-seiten.mjs`): ein Eintrag
`aufenthalt: 'bewilligung'`. Begründung: `bewilligung` ist der Ablauf mit den meisten Wegen zu den anderen vier
(`einbuergerung` und `zuzug` verlinken ihn schon). Dazu in den Teilen die `wege` auf die Abläufe wie in der Tabelle (b).

**App → Seite**, in `src/components/ErklaerseiteLink.jsx` (**nicht angefasst**, nur beschrieben):

1. `MEHR_DAZU` bekommt `aufenthalt: ['/aufenthalt/', 'Aufenthalt, Bewilligung, Einbürgerung']`. Die fünf Abläufe sind
   Abläufe, nicht Werkzeuge; für sie gilt die Form «Mehr dazu: <Seite>» (D-A). Standorte:
   - `BewilligungFristen.jsx` Schritt 4 (Weg zur C),
   - `ZuzugAusland.jsx` Schritt 1 (neben dem bestehenden «Mehr dazu: Wie die Schweiz entscheidet»),
   - `Einbuergerung.jsx` Schritt 1 (Voraussetzungen),
   - `Wegzug.jsx` Schritt 1 (Bewilligung erlischt),
   - `AsylView.jsx`: **nur wenn G1 = eine Seite**; sonst später auf `/asyl/`.
2. `ZUM_VERSTEHEN` bekommt einen Eintrag `behoerden` (heute fehlt er ganz, Kommentar Zeile 55–56):
   `{ seiten: [['/aufenthalt/', 'Aufenthalt'], ['/politsystem/', 'Wie die Schweiz entscheidet']], karten: [...] }`.
   «Politik erklärt» stünde damit zum ersten Mal an einem Kapitel, wie im Vorschlag der zwei Türen.
3. `ERKLAERSEITE` und `KANTONSKARTE` bleiben unverändert (dort stehen Werkzeuge, kein Behörden-Werkzeug).
4. Mitzuziehen beim Bau (andere Sitzungen fassen sie auch an, darum hier nur genannt): `BetaGate.jsx` `ERKLAERSEITEN`,
   `public/sitemap.xml`, Wächter `appZurErklaerseite.test.js`, i18n-Schlüssel nur, falls ein neuer Linktext nötig wird.

---

## (e) Atlas-Karten für Behörden

Heute: keine. Ziel: mindestens drei. Gefunden: **vier mit amtlicher Quelle**, alle beim SEM, je eine Datei je Karte.
Die Werte sind Bestände oder Jahressummen, keine Beurteilung. Abrufe am 06.12.2026, gelesen mit einem eigenen
kleinen Leser (kein Zusatzpaket).

| Karte (Titel-Entwurf) | Kennzahl | Datei (SEM) | Stand | Schweiz gesamt | Vorbehalt |
|---|---|---|---|---|---|
| **Niederlassung C** | Anteil C an der ständigen ausländischen Wohnbevölkerung | Ausländerstatistik 2-10 «Bestand nach Kanton und Ausländergruppe», https://www.sem.admin.ch/dam/de/sd-web/Dq9Osjr0d87N/2-10-best-tot-kat-2026-10-d.xlsx | 31.10.2026, monatlich | 1'453'237 von 2'450'142 (59,3 %) | eigene Rechnung C / ständige Total; Zusammensetzung (EU/EFTA, Dauer) erklärt Unterschiede mit |
| **Einbürgerungen** | Einbürgerungen 2025 je 100 Personen der ständigen ausländischen Wohnbevölkerung | Einbürgerungen nach Kanton, https://www.sem.admin.ch/dam/de/sd-web/ylaWut7yqOvn/einbuergerungen-kanton.xlsx (Titelzeile «1.1.2025 bis 31.12.2025»); Nenner aus derselben Ausländerstatistik (Stand Ende 2025, Datei noch zu wählen) | Jahr 2025 | 41'838 (davon 33'460 ordentlich) | Zähler und Nenner zum selben Stichtag nehmen; 704 Einbürgerungen von Personen im Ausland abziehen; laut Datei ohne Einbürgerungen durch Feststellung oder Adoption; AI hat 0 ordentliche (kleine Zahlen) |
| **Ausweis F und Arbeit** | Erwerbstätigenquote der 18- bis 64-Jährigen mit Ausweis F | Asylstatistik 6-20 «Bestand im Asylprozess mit Erwerb nach Kanton», https://www.sem.admin.ch/dam/de/sd-web/3XIaAvWOLLco/6-20-best-asylprozess-erwerb-2026-10-d.xlsx | 31.10.2026, monatlich | 47,3 % (14'696 von 31'069) | Quote steht in der Datei als Zahl (Zelle 0,4730…, Spalte «Erwerbstätigenquote»), nicht als Text; nachgerechnet 14'696 / 31'069 = 47,30 %; kleine Kantone mit wenigen Personen (AI: 57) schwanken stark; schliesst vorläufig aufgenommene Flüchtlinge ein, Status S nicht; keine Ursache ablesbar |
| **Ausländische Wohnbevölkerung** | Anteil an der ständigen Wohnbevölkerung | Zähler SEM 2-10 (wie oben); Nenner: ständige Wohnbevölkerung je Kanton, BFS STATPOP | 31.10.2026 / Ende 2025 | 2'450'142 Personen | zwei Ämter, zwei Stichtage; das SEM nennt eigene Unterschiede zum BFS (Faktenblatt «Unterschiede Statistiken»); genaue BFS-Datei **noch nicht festgelegt** |

**Geprüft und nicht vorgeschlagen:** «Personen im Asylprozess je 1000 Einwohner» (SEM 6-10, gibt es): Die Kantone
erhalten Asylsuchende «möglichst bevölkerungsproportional», mit Ausgleich für Kantone mit Bundesasylzentren
(SEM/SODK/KKJPD, Faktenblatt 6 «Verteilmechanismus», Stand Oktober 2018,
https://www.sem.admin.ch/dam/de/sd-web/DP64coAZ7P1T/6-verteilmechanismus.pdf); die Karte zeigte vor allem diesen
Schlüssel und seine Ausgleiche. **Kantonale Mindestwohndauer für die Einbürgerung
(zwei bis fünf Jahre):** keine amtliche Sammlung der 26 Werte gefunden; nur aus 26 kantonalen Gesetzen erhebbar
(Frage G5).

Ort im Atlas: `scripts/seiten/kantonsatlas.mjs`, neue Gruppe «Behörden». Die Daten wie die übrigen Karten als
Datei im Repo mit `pruefenBis`, weil die SEM-Zahlen monatlich wechseln (Vorschlag: jährlich auf Stand Dezember).

---

## (f) Überschneidungen mit bestehenden Seiten

| Seite | Überschneidung | Abgrenzung |
|---|---|---|
| `/politsystem/` «Politik erklärt» | Einbürgerung auf drei Ebenen; Stimm- und Wahlrecht erst mit dem Bürgerrecht | Politik erklärt **wie** Gemeinde, Kanton und Bund entscheiden; diese Seite sagt **was die Person tun muss**. Teil 6 verlinkt dorthin, statt die Ebenen neu zu erklären. Beide stehen im Bereich Behörden. |
| `/steuern/` | Quellensteuer ohne C (DBG Art. 83) | Ein Satz in Teil 5 mit Weg nach `/steuern/` und zum App-Ablauf `quellensteuer`; nichts doppelt erklären. |
| `/ergaenzungsleistungen/` | EL und Familiennachzug (AIG Art. 43, 44, dort schon belegt); EL ist keine Sozialhilfe | Teil 5 übernimmt den Grundsatz und verlinkt; der Familiennachzug bleibt auf der EL-Seite. |
| `/praemienverbilligung/` | «IPV schadet der Bewilligung nicht» | Nur der eine Satz mit Beleg; Anspruch steht dort. |
| `/sozialhilfe/` | Folgen der Sozialhilfe für Bewilligung und Einbürgerung | Die Folgen stehen hier (Teil 5, Frage 2); die Sozialhilfe selbst dort. |
| `/krankenkasse/` | Versicherungspflicht innert drei Monaten (KVG Art. 3) | nicht auf dieser Seite; die App führt das in `kkerst`. |
| `/was-steht-mir-zu/` | Überblick | Weg von dort hierher prüfen (Teil «Themen»). |

---

## (g) Offene Fragen an Stebler Studios

- **G1 Asyl:** ein kurzer Teil hier und später eine eigene Seite `/asyl/` (Vorschlag) · oder alles auf einer Seite ·
  oder Asyl ganz weglassen?
  **Entschieden 06.12.2026, Stebler Studios («Ja, so»):** kurzer Teil 7 auf dieser Seite, eine eigene Seite `/asyl/`
  später als eigener Kandidat. Folge für (d): `AsylView.jsx` bekommt vorerst **keinen** «Mehr dazu»-Link auf diese
  Seite, sondern später auf `/asyl/`.
- **G2 Adresse und Titel:** `/aufenthalt/` mit «Aufenthalt in der Schweiz: Bewilligung, Niederlassung, Einbürgerung»?
  (Eine Adresse bleibt für immer; der Server leitet nicht weiter.)
  **Entschieden 06.12.2026, Stebler Studios («Ja, /aufenthalt/»):** Adresse `/aufenthalt/`, `pfad: 'aufenthalt'`.
  Der Titel bleibt Arbeitstitel bis zum Bau.
- **G3 Wegzug:** gehört Teil 8 auf diese Seite, oder reicht der App-Ablauf? (Wegzug betrifft auch Schweizerinnen
  und Schweizer; der Teil hier spräche nur von der Bewilligung.)
  **Entschieden 06.12.2026, Stebler Studios («Ja, behalten»):** Teil 8 bleibt auf der Seite, nur zur Bewilligung;
  alles Übrige (Krankenkasse, AHV, Steuern) bleibt im App-Ablauf `wegzug`, mit Weg dorthin.
- **G4 Atlas-Karten:** welche der vier bauen? Vorschlag: C, Einbürgerungen, Ausweis F und Arbeit (alle drei nur
  SEM-Daten). Die vierte erst, wenn die BFS-Datei feststeht.
  **Entschieden 06.12.2026, Stebler Studios («alle vier und dann schauen welche davon in die App»):** alle vier
  Karten in den Atlas. Für die vierte wird beim Bau die BFS-Datei (ständige Wohnbevölkerung je Kanton) festgelegt
  und geprüft. Welche Karten zusätzlich in der App erscheinen: Frage G4b.
- **G4b Karten in der App** (Muster: `VerstehenImWerkzeug` mit `karte` an einem Ablaufschritt, wie bei «Kind» und
  «Trennung»; dazu die Zeile «Auf der Karte» in `ZUM_VERSTEHEN.behoerden`). Vorschlag Claude:

  | Karte | in der App? | wo | warum |
  |---|---|---|---|
  | Ausländische Wohnbevölkerung | ja | `zuzug` Schritt 1 | neutral, hilft beim Ankommen, keine Aussage über die eigene Lage |
  | Einbürgerungen | ja, mit Satz darunter | `einbuergerung` Schritt 3 (Gesuch bei Gemeinde und Kanton) | zeigt, dass die Kantone verschieden sind; der Satz «Die Karte zeigt nicht, wie leicht oder schwer es in Ihrem Kanton ist» ist Pflicht, sonst liest sie sich als Rangliste |
  | Niederlassung C | nein, nur Atlas | – | neben «Weg zur C» liest sich der eigene Kantonswert wie eine Prognose |
  | Ausweis F und Arbeit | nein, nur Atlas | – | auf der Asyl-Seite, neben der eigenen Lage, kann eine tiefe Quote entmutigen; Ursache nicht ablesbar |

  Alle vier stehen ohnehin in `ZUM_VERSTEHEN.behoerden` unter «Auf der Karte» (Link in den Atlas, kein eigener Wert).
  **Entschieden 06.12.2026, Stebler Studios («Ja, diese zwei»):** in der App nur «Ausländische Wohnbevölkerung»
  (`zuzug` Schritt 1) und «Einbürgerungen» (`einbuergerung` Schritt 3, mit dem Pflichtsatz darunter). C und
  Ausweis F nur im Atlas. Beim Bau: zwei Einträge in `KARTEN_NAME` (`ErklaerseiteLink.jsx`), neuer Satz in alle
  fünf Sprachen.
- **G5 Kantonale Wohndauer:** aus 26 kantonalen Gesetzen als Tabelle erheben (viel Arbeit, 26 Quellen) oder nur
  «zwei bis fünf Jahre» stehen lassen?
  **Entschieden 06.12.2026, Stebler Studios («Ja, erheben»):** die 26 Werte werden aus den kantonalen Gesetzen
  erhoben, je mit Erlass, Artikel und amtlichem Link. Ergebnis: Anhang «Kantonale Wohnsitzfristen» unten.
- **G6 Sprachen:** nur Deutsch wie die übrigen Erklärseiten, oder ist das hier die Seite, bei der eine gegengelesene
  Übersetzung (fr/it/en) zuerst kommen sollte?
  **Entschieden 07.12.2026, Stebler Studios (Auswahl-Dialog «Deutsch, Übersetzung vormerken»):** gebaut wird auf
  Deutsch. Die Seite ist die **erste Kandidatin für eine gegengelesene Übersetzung** (fr, it, en), sobald jemand sie
  fachlich gegenlesen kann. Keine maschinelle Fassung, bis dahin kein Sprachumschalter.
- **G7 Status S und Einbürgerung:** Nach fünf Jahren mit S gibt es eine Aufenthaltsbewilligung (AsylG Art. 74 Abs. 2);
  für die im März 2022 Geschützten also ab März 2027. Ob das SEM diese B für die zehn Jahre anrechnet, ist **nicht
  belegt**. Vorschlag: beim SEM schriftlich nachfragen und bis dahin auf der Seite nichts dazu sagen. Soll Claude die
  Anfrage vorbereiten (senden nur durch Stebler Studios)?
  **Entschieden 07.12.2026, Stebler Studios (Auswahl-Dialog «Entwurf ans SEM»):** Claude bereitet einen Entwurf vor,
  senden tut nur Stebler Studios. **Neu belegt beim Vorbereiten:** Jahre mit Ausweis S zählen nicht. SEM, Handbuch
  Bürgerrecht, Kapitel 3 «Formelle Einbürgerungsvoraussetzungen», S. 10/77, Abschnitt «Aufenthaltsstati, die nicht
  an die Aufenthaltsdauer in der Schweiz angerechnet werden»: «Ein Aufenthalt in der Schweiz mit einem Ausweis S …
  kann nicht an die Aufenthaltsdauer … angerechnet werden» (PDF erstellt 21.02.2024,
  https://www.sem.admin.ch/dam/de/sd-web/SnQ10LzoHfe8/hb-bueg20-kap3.pdf). Offen bleibt nur, ab wann und wie die B
  nach AsylG Art. 74 Abs. 2 zählt. Entwurf: `docs/entscheide/anfrage-sem-status-s-2026-12.md`. Bis zur Antwort sagt
  die Seite nur, was belegt ist: «Jahre mit Ausweis S zählen nicht.»

---

## Nebenbefund (nicht behoben, ausserhalb des Auftrags)

Das SEM hat seine Website umgebaut. Alte Adressen unter `https://www.sem.admin.ch/sem/de/home/…` geben HTTP 404
(gemessen 06.12.2026 an neun Adressen). In der App betroffen: `src/data/asylData.js:23`, Link «SEM» auf der Asyl-Seite.
Neue Adresse, vom `link-checker` bestätigt (HTTP 200): https://www.sem.admin.ch/de/das-schweizer-asylwesen

---

## Prüfung · 06.12.2026

Drei Prüfer, unabhängig voneinander, am Gesetzestext über den Fedlex-SPARQL-Endpunkt (AIG Stand 1.11.2026,
VZAE 1.10.2026, BüG 1.9.2023, BüV 1.8.2026, AsylG 12.6.2026, RHG 1.1.2022, VFP 1.1.2026) und an den SEM-Dateien.
**Alle Befunde oben eingearbeitet**; das Konzept hier ist die korrigierte Fassung.

| Prüfer | Urteil | Hauptbefunde (eingearbeitet) |
|---|---|---|
| `link-checker` | alle Links erreichbar, einer falsch | VFP-Link zeigte auf die aufgehobene VEP (`2002/260` → `2002/261`); ch.ch-Weiterleitung durch Endadresse ersetzt; neue SEM-Asyl-Adresse bestätigt; Zahlen in den SEM-Dateien gefunden |
| `rechts-pruefer` | als Konzept vertretbar: **ja** | drei Antworten klangen wie Zusicherungen: Prämienverbilligung «Nein» → «in der Regel nicht» mit Vorbehalt; C «bleibt erhalten» → «kann, nach Ermessen»; Sozialhilfe und Einbürgerung jetzt mit BüV Art. 7 Abs. 3; EL getrennt (Familiennachzug, Meldung ans Migrationsamt); Asyl ohne Fristzahl als Handlungsanweisung, mit Weg nach Ende des Mandats (AsylG 102h Abs. 4, 102l); Satz zum Einzelfall über den Fragen; Kennzeichnung der Flüchtlingshilfe als privater Verein |
| `swiss-precision-pruefer` | freigabefähig als Konzept nach fünf Korrekturen: **erfüllt** | VFP-Link (wie oben); FAQ 7 nach AIG Art. 61 und VZAE Art. 79 Abs. 1 neu; Teil 1 mit Familienangehörigen; Teil 3 ohne «immer» (sonst Widerspruch zu Ausweis F); Teil 4 L nur aus wichtigen Gründen, VZAE Art. 63 für C; Teil 6 «Stelle, die der Kanton bestimmt»; FAQ 5 kantonale Dauer ohne Bundesfrist; Seitenzahl Weisungen 141–142; **alle Zahlen in (e) bestätigt** |

Nicht geprüft: RHG Art. 11 und VFP Art. 9 im Volltext nur vom swiss-precision-pruefer; die BGE im Original (nur als
Zitat des SEM verwendet); die SEM-Webseiten ausser Weisungen und Einbürgerungsseite inhaltlich. Hinweis rechts-pruefer:
AsylG Art. 102h wurde am 12.06.2026 geändert (AS 2026 230); die App-Texte zu Asyl (geprüft bis November) beim Bau
darauf abgleichen. Vor dem Bau läuft der volle Prüfdurchgang erneut über den fertigen Seitentext.

---

## Prüfung der gebauten Seite · 27.12.2026

Bundesrecht am Fedlex-Wortlaut gelesen und mit den Fassungen ab 1.1.2027 verglichen (AIG, VZAE, AsylG, ELG: zitierte
Artikel inhaltlich gleich; für BüG, BüV, RHG, FZA führt Fedlex keine spätere Fassung). 25 Kantone am Gesetz nachgelesen,
Waadt nicht: Die Sammlung meldete einen Fehler, es bleibt bei der Lesung vom 7.12. über LexFind. Vier Prüfer.

Wichtigste Korrekturen:
- Ohne Abmeldung erlischt L nach drei Monaten, B und C nach sechs (AIG Art. 61 Abs. 2). Vorher stand für alle sechs.
- C verlangt auch nach zehn Jahren Integration und keinen Widerrufsgrund (Art. 34 Abs. 2); nach fünf Jahren zählt die
  Landessprache am Wohnort (Art. 34 Abs. 4, VZAE Art. 60 und 62); Anspruch für Ehegatten (Art. 42 Abs. 3, 43 Abs. 5).
- Kantonswechsel mit C braucht laut SEM-Weisungen (S. 44) ebenfalls vorher eine Bewilligung.
- Ein EL-Gesuch kann eine an eigene Mittel geknüpfte Bewilligung gefährden (Weisungen Ziff. 6.13.1).
- Sozialhilfe und Einbürgerung: AG, BE, GR zehn Jahre, BL und ZG fünf; Ausnahmen nach BüV Art. 9.

Offen: Antwort des SEM zu Status S (G7). Ab März 2027 erreichen die ersten Personen mit S fünf Jahre
(AsylG Art. 74 Abs. 2), also vor dem nächsten Prüfdatum der Seite.

## Anhang · Kantonale Wohnsitzfristen für die ordentliche Einbürgerung (G5)

Erhoben 06.12.2026 aus den amtlichen kantonalen Gesetzessammlungen (Volltext selbst gelesen, meist über die
Schnittstelle `/api/de/texts_of_law/<Nr>` der Sammlung; ZH und SZ aus dem amtlichen PDF). Bundesrahmen: BüG Art. 18
Abs. 1, «zwei bis fünf Jahre». Nur ordentliche Einbürgerung von Ausländerinnen und Ausländern; Sonderregeln
(Jugendliche, zweite Generation, Partnerschaft) stehen in den Bemerkungen.
**Status: erhoben und gegengeprüft** (swiss-precision-pruefer, 07.12.2026; siehe Prüfung am Schluss des Anhangs).

**Lesehilfe:** Wo das Gesetz nur eine Gemeindefrist nennt, steht in der Spalte Kanton «–». Das heisst **nicht**
«0 Jahre»: die Zeit in der Gemeinde ist zugleich Zeit im Kanton. Auf der Seite deshalb eine Spalte «mindestens»
(die längere der beiden) und den Wortlaut des Gesetzes («Aufenthalt», «Wohnsitz», «gewohnt») übernehmen.

| Kanton | Kanton (J.) | Gemeinde (J.) | Bedingung | Erlass, Nr., Artikel | Link | Fassung |
|---|---|---|---|---|---|---|
| ZH | – | 2 | seit zwei Jahren bei Gesuchstellung; unter 25: 2 J. im Kanton genügen | KBüG, LS 141.1, § 5 Abs. 1 und 2 | https://www.zh.ch/de/politik-staat/gesetze-beschluesse/gesetzessammlung/zhlex-ls/erlass-141_1-2021_11_15-2023_07_01-121.html | 01.07.2023 |
| BE | – | 2 | ununterbrochen, Aufenthalt nach BüG Art. 33 Abs. 1; dazu C (Abs. 2); Gemeinden können weitergehende Voraussetzungen festlegen (Art. 10 Abs. 2; ob auch eine längere Frist: nicht belegt) | KBüG, BSG 121.1, Art. 11 Abs. 1, 2 | https://www.belex.sites.be.ch/app/de/texts_of_law/121.1 | 01.09.2026 |
| LU | – | 3 in den letzten 5 J. | und mindestens 1 J. ununterbrochen unmittelbar vor der Einbürgerung (nicht vor dem Gesuch) | KBüG, SRL Nr. 2, § 18 Abs. 1 i. V. m. § 17 Abs. 1 Bst. a, b | https://srl.lu.ch/app/de/texts_of_law/2 | 01.01.2018 |
| UR | – | 5 | die letzten 5 J. ununterbrochen | KBüG, RB 1.4121, Art. 4 Abs. 1 | https://rechtsbuch.ur.ch/app/de/texts_of_law/1.4121 | 01.01.2018 |
| SZ | – | 5 | ununterbrochen bei Einreichung; dazu C | KBüG, SRSZ 110.100, § 3 Abs. 1 | https://www.sz.ch/public/upload/assets/3640/110_100.pdf | 01.01.2014 (LexFind: aktuell; PDF-Stempel 1.1.2015) ⚠ |
| OW | 5 | 5 | unmittelbar vor Gesuch, ununterbrochen, Kanton und dieselbe Gemeinde | BRG, GDB 111.2, Art. 5 Abs. 1 | https://gdb.ow.ch/app/de/texts_of_law/111.2 | 01.09.2023 |
| NW | 5 | 5 | unmittelbar vor Gesuch, ununterbrochen; Doppelzählung 8–18 gilt für die Gemeinde nicht | kBüG, NG 121.1, Art. 6 Abs. 1 Ziff. 2, Abs. 2 | https://gesetze.nw.ch/app/de/texts_of_law/121.1 | 01.01.2026 |
| GL | 5 insgesamt | 3 | Gemeinde: die letzten 3 J. ohne Unterbruch | KBüG, GS I C/12/2, Art. 8 Abs. 2 Bst. g | https://gesetze.gl.ch/app/de/texts_of_law/I-C.12.2 | 01.01.2023 |
| ZG | 5 (ohne «ununterbrochen») | 3 | Gemeinde: die letzten 3 J. ununterbrochen; Ausbildung unterbricht nicht | BüG ZG, BGS 121.3, § 10 Abs. 1, 2 | https://bgs.zg.ch/app/de/texts_of_law/121.3 | 01.01.2025 |
| FR | 3 | Gemeinde legt fest, höchstens 3 | Kanton: 2 der 3 J. in den letzten 5 J.; während des Verfahrens im Kanton wohnen | BRG, SGF 114.1.1, Art. 9 Abs. 1, 3, 4 | https://bdlf.fr.ch/app/de/texts_of_law/114.1.1 | 01.01.2024 |
| SO | 4 | 2 | Kanton: 2 der 4 J. unmittelbar vor Gesuch; «Niederlassung» heisst hier Hauptwohnsitz, nicht C | Bürgerrechtsgesetz, BGS 112.11, § 14 Abs. 1, § 18 Abs. 1 | https://bgs.so.ch/app/de/texts_of_law/112.11 | 01.01.2024 |
| BS | – | 2 | ununterbrochen | BüRG, SG 121.100, § 3 Abs. 1 | https://www.gesetzessammlung.bs.ch/app/de/texts_of_law/121.100 | 01.07.2026 |
| BL | 5 | Gemeinde legt fest, 2 bis 5 | vor Einreichung des Gesuchs; «Niederlassung» heisst hier Wohnsitz (§ 7), nicht C | BüG BL, SGS 110, § 8 Abs. 1, 4 | https://bl.clex.ch/app/de/texts_of_law/110 | 01.01.2018 |
| SH | – | 2 | ohne Unterbruch | Bürgerrechtsgesetz, SHR 141.100, Art. 7 Abs. 1 | https://rechtsbuch.sh.ch/app/de/texts_of_law/141.100 | 01.01.2023 |
| AR | – | 3 | seit 3 J. in derselben Gemeinde | Gesetz über Landrecht und Gemeindebürgerrecht, bGS 121.1, Art. 4 Abs. 1 | https://ar.clex.ch/app/de/texts_of_law/121.1 | 01.01.2013 |
| AI | 5 | – | davon 2 J. unmittelbar und ununterbrochen vor der Einbürgerung | Landsgemeindebeschluss über die Erteilung des Bürgerrechtes, GS 141.000, Art. 1 Abs. 1 | https://ai.clex.ch/app/de/texts_of_law/141.000 | Art. 1 in Kraft seit 01.01.1997 |
| SG | 5 | 5 | die letzten 5 J. ununterbrochen im Kanton und in der politischen Gemeinde; dazu C | BRG, sGS 121.1, Art. 9 Abs. 1 | https://www.gesetzessammlung.sg.ch/app/de/texts_of_law/121.1 | 01.01.2018 |
| GR | – | 5 | davon 2 J. unmittelbar vor Gesuch; Bürgergemeinden können bis 5 J. ununterbrochen verlangen, sofern die gesamte Wohnsitzdauer in der Gemeinde 12 J. nicht überschreitet; dazu C | KBüG, BR 130.100, Art. 4 Abs. 1, 2 | https://www.gr-lex.gr.ch/app/de/texts_of_law/130.100 | 01.01.2026 |
| AG | 5 | 3 | Gemeinde: 3 J. ununterbrochen vor Einreichung; wer den Aufenthaltsort verlegt, bevor die zuständige Stelle rechtskräftig entschieden hat, dessen Verfahren wird gegenstandslos (§ 15 Abs. 1) | KBüG, SAR 121.200, § 4 Abs. 1 Bst. a | https://gesetzessammlungen.ag.ch/app/de/texts_of_law/121.200 | 01.07.2024 |
| TG | 5 insgesamt | 3 | Gemeinde: 3 J. ohne Unterbruch; dazu C | KBüG, RB 141.1, § 4 Abs. 1 | https://www.rechtsbuch.tg.ch/app/de/texts_of_law/141.1 | 01.01.2018 |
| TI | 5 | 3 | Gemeinde: davon die letzten 2 J. ununterbrochen vor dem Gesuch | LCCit, RL 141.100, art. 12 cpv. 1 lett. a, art. 13 | https://m3.ti.ch/CAN/RLeggi/public/index.php/raccolta-leggi/legge/num/4 | letzte Änderung 01.09.2021 |
| VD | 2 | Gemeinde kann 1 J. verlangen | Kanton: 2 volle J., davon das Jahr vor dem Gesuch; Gemeinde: das Jahr muss nicht vor dem Gesuch liegen (art. 13 al. 1); bei Einreichung Wohnsitz in der Gemeinde | LDCV, BLV 141.11, art. 12 al. 1 ch. 3, art. 13 al. 1 | https://prestations.vd.ch/pub/blv-publication/actes/consolide/141.11 | 01.01.2018 ⚠ |
| VS | 5 | 3 | Gemeinde: gilt auch bei insgesamt drei Jahren in zwei verschiedenen Gemeinden (die zweite holt bei der ersten eine Vormeinung ein); Wohnsitz grundsätzlich auch während des Verfahrens | Gesetz über das Walliser Bürgerrecht, SGS 141.1, Art. 3 Abs. 1 Bst. a, Abs. 2 Bst. a | https://lex.vs.ch/app/de/texts_of_law/141.1 | 01.01.2013 |
| NE | 2 | – | seit zwei Jahren bei Einreichung; keine Gemeindefrist im Gesetz | LDCN, RSN 131.0, art. 14 let. b | https://rsn.ne.ch/DATA/program/books/rsne/htm/131.0.htm | État au 1.1.2026 |
| GE | 2 | – | im Kanton tatsächlich gewohnt («résidé d'une manière effective»), davon die 12 Monate vor dem Gesuch; Gesuch in der jetzigen oder einer früheren Wohngemeinde (art. 27 al. 3); während des Verfahrens tatsächlich in der Schweiz und gültige C (art. 17 al. 4) | LDCG, rsGE A 4 05, art. 17 al. 1 let. b | https://silgeneve.ch/legis/data/rsg/rsg_a4_05.htm | in Kraft 01.09.2024, Änderungen bis 01.06.2025 |
| JU | – | 2 | in der Regel, unmittelbar vor dem Gesuch; Ausnahmen aus wichtigen Gründen (art. 3 al. 2) | LDC, RSJU 141.1, art. 3 al. 1; Décret RSJU 141.11, art. 4 | https://rsju.jura.ch/fr/viewdocument.html?idn=20008&id=34142 | 01.01.2013 |

**Bemerkungen**
- ⚠ **VD:** Die Sammlung BLV verweigerte jeden automatischen Abruf (HTTP 403). Der Wortlaut ist aus der Kopie des
  kantonalen PDF auf LexFind gelesen (Fassung vom 11.11.2021, laut LexFind geltend). Vor der Veröffentlichung
  art. 12 und 13 im Browser auf der BLV-Seite gegenlesen. Eingetragene Partnerschaft mit einer Schweizer Person:
  keine Fristen (art. 14).
- **JU:** keine eigene Kantonsfrist im Gesetz; «2 Jahre im Kanton» wäre eine Folgerung, kein Gesetzestext. Das Gesetz
  stammt von 1978 und nimmt das neue BüG nicht ausdrücklich auf. **VS** verweist ebenfalls noch auf das BüG von 1952;
  beide sind laut Sammlung geltend.
- **Weitere Sonderregeln, gelesen:** TI eingetragene Partnerschaft 3 J. Kanton (art. 12 cpv. 2), Jugendliche mit
  10 J. im Tessin seit Geburt (art. 24); NE zweite Generation und Partnerschaft 2 J., davon das Jahr vor dem Gesuch
  (art. 15, 16); TG prüft die Fristen beim Kanton, bevor das Gesuch an die Gemeinde geht (§ 8 Abs. 2).
- ⚠ **SZ:** Die Sammlung bietet nur ein PDF mit Stand 1.1.2015. Spätere Änderungen sind dort nicht sichtbar. Vor
  der Veröffentlichung bei der Fachstelle Bürgerrecht des Kantons Schwyz nachfragen.
- **Ältere Fassungen** (LU, UR 2018; BL, SG 2018; AR 2013; AI 1996): laut Sammlung geltend, ohne angekündigte
  Änderung. Ob politisch eine Revision läuft, ist nicht geprüft.
- **Sonderregeln, gelesen:** ZH unter 25 (§ 5 Abs. 2); FR zweite Generation 2 J. (Art. 9 Abs. 2) und Milderung aus
  wichtigen Gründen (Abs. 5); SO Doppelzählung 8–18 (§ 14 Abs. 2) und eingetragene Partnerschaft (Abs. 3); BL
  Ehegatten und Partnerschaft 3 J. (§ 8 Abs. 2, 3, 5); SG Partner einer Bürgerin oder eines Bürgers 3 J. Kanton,
  2 J. Gemeinde (Art. 10); GR Partnerschaft 2 J. (Art. 4 Abs. 3); ZG zweite Generation vor 22 nur 5 J. Kanton (§ 11)
  und Absehen von Fristen (§ 12); BS und SO: bis ein Jahr auswärts für Arbeit oder Ausbildung unterbricht nicht
  (BS BüRV § 6, SO § 14 Abs. 4).
- **Nicht gelesen:** die kantonalen Verordnungen ausser BS (BüRV) und AI (VLG); Gemeindereglemente (BE Art. 10
  Abs. 2, GL Art. 8 Abs. 3 erlauben weitere Kriterien).
- **Systematik-Kürzel** (LS, BSG, SRL …) sind die üblichen Bezeichnungen der Sammlungen; die Schnittstellen liefern
  nur die Nummer. Beim Bau gegenlesen.
- Die `/app/…`-Seiten sind amtlich, bauen sich aber erst im Browser auf.

**Auf der Seite** (Vorschlag): Teil 6 nennt weiter «zwei bis fünf Jahre» und verlinkt eine aufklappbare Tabelle
«Wie lange in Ihrem Kanton?». Mögliche Atlas-Karte «Wohnsitzfrist Einbürgerung» (Kennzahl: die längere der beiden
Fristen), Quelle die 26 Erlasse oben. Das wäre die fünfte Behörden-Karte; Entscheid offen.

**Prüfung des Anhangs · 07.12.2026**
- `curl` auf alle 26 Links: HTTP 200 (VD: Seite erreichbar, Text für Abrufe gesperrt).
- `swiss-precision-pruefer`, unabhängig, am Wortlaut (19 Kantone über die Schnittstelle neu abgefragt, GE als PDF
  neu geladen, SZ/VD/TI/JU/NE über LexFind abgeglichen): **alle 26 Zahlenpaare stimmen**, auch die «–»-Fälle;
  alle Fassungen gelten, keine künftige Fassung angekündigt. Eingearbeitet: VS zwei Gemeinden, GE Wortlaut und
  Gemeindewahl, VD «1 Jahr, nicht zwingend vor dem Gesuch», GR 12-Jahre-Grenze, SO/BL «Niederlassung = Wohnsitz»,
  BE Art. 10 Abs. 2 und C, AG «rechtskräftig», LU Wortlaut, ZG ohne «ununterbrochen», SZ und AI Fassung.
- Weitere Hinweise des Prüfers für den Bau: SG Art. 10 gilt für Ehe und eingetragene Partnerschaft; TI art. 24
  Gesuch bis zum 22. Geburtstag; JU Wohnsitz nach ZGB Art. 23 (Décret art. 4 al. 2), Gemeinden dürfen weitere
  Bedingungen festlegen, aber nicht an art. 3 vorbei; GL Art. 8 Abs. 2 Bst. a verlangt ebenfalls C («dazu C» beim
  Bau einheitlich setzen oder weglassen, BüG Art. 9 verlangt es ohnehin).
- **Nicht belegt:** ob Berner Gemeinden eine längere Frist als 2 Jahre verlangen dürfen; VD direkt auf der
  BLV-Seite (nur über LexFind); die Verordnungen von VD, NE, GE, TI auf zusätzliche Fristen.
