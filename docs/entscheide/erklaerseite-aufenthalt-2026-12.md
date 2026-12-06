# Erklärseite «Aufenthalt, Bewilligung, Einbürgerung» · Konzept (06.12.2026)

Auftrag: Kandidat 6 aus «Wo etwas fehlt» (`app-ueberblick-2026-11.md`, 21 Verweise, Bereich Behörden).
**Nur Konzept. Gebaut wird erst nach dem ausdrücklichen Ja von Stebler Studios.**
Zweig `claude/erklaer-aufenthalt-0b02e6`. Nichts gepusht.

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
   (BüG Art. 33 Abs. 1). Zu S siehe Frage G7, bevor die Seite etwas dazu sagt. Dazu kantonal zwei bis fünf Jahre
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
- **G6 Sprachen:** nur Deutsch wie die übrigen Erklärseiten, oder ist das hier die Seite, bei der eine gegengelesene
  Übersetzung (fr/it/en) zuerst kommen sollte?
- **G7 Status S und Einbürgerung:** Nach fünf Jahren mit S gibt es eine Aufenthaltsbewilligung (AsylG Art. 74 Abs. 2);
  für die im März 2022 Geschützten also ab März 2027. Ob das SEM diese B für die zehn Jahre anrechnet, ist **nicht
  belegt**. Vorschlag: beim SEM schriftlich nachfragen und bis dahin auf der Seite nichts dazu sagen. Soll Claude die
  Anfrage vorbereiten (senden nur durch Stebler Studios)?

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
