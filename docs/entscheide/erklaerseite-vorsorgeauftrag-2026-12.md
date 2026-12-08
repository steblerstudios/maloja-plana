# Erklärseite «Vorsorgeauftrag und Patientenverfügung» · Konzept

**Stand:** 06.12.2026 · **Status:** Vorschlag, nicht gebaut; Links, Recht und Fachlogik geprüft und eingearbeitet (Abschnitt «Prüfung»). Gebaut wird erst nach ausdrücklichem Ja von Stebler Studios.
**Herkunft:** Kandidat 7 von 10 aus der Landkarte, Abschnitt «Wo etwas fehlt» in
[`app-ueberblick-2026-11.md`](app-ueberblick-2026-11.md) (19 Verweise im Code, Bereich Gesundheit, Lebensbereich Notfall).
**Spiegelt die App-Seiten:** `vorsorgeauftrag` (Ablauf in sechs Schritten, Schritt 6 = Testament, Anker `testament`),
`patientenverfuegung` (Fragebogen), `bestattung` (Bestattungswünsche), `organ` (Organspende).
**Ton:** ruhig, würdevoll, ohne Druck. Keine Angstbilder, kein «Sie müssen jetzt».

> Fachliche Grundlage: Fast alle Aussagen unten stehen schon in fachgeprüften App-Texten
> (`src/i18n/de.js`, Blöcke `vorsorgeauftrag`, `pv`, `va`, `organ`; Quellen dort «geprüft im September 2026»).
> Was **neu** gegenüber der App ist, steht in der Gliederung mit **(neu)** markiert und war für die Prüfer der Schwerpunkt.

---

## (a) Wer liest die Seite, welche eine Frage beantwortet sie

**Wer liest:**
1. Erwachsene, die für sich selbst vorsorgen wollen. Oft nach einem Anlass: Pensionierung, Diagnose, Geburt eines Kindes,
   Tod eines Elternteils, ein Unfall im Umfeld.
2. Angehörige, die gerade davorstehen: Die Mutter wird vergesslich, der Partner liegt nach einem Unfall im Spital, und
   plötzlich fragt jemand «Wer darf hier entscheiden?».
3. Paare ohne Trauschein, die annehmen, sie dürften füreinander handeln (das stimmt nur teilweise, siehe Teil 1).

**Die eine Frage:**
> **Wer entscheidet für mich, wenn ich es selbst nicht mehr kann — und wie lege ich das heute fest?**

Alles auf der Seite dient dieser Frage. Testament, Bestattung und Organspende kommen vor, weil sie zum selben
«Ordnen für den Ernstfall» gehören und die App sie im selben Ablauf führt; sie bekommen je einen kurzen Teil, nicht
das Hauptgewicht.

**Was die Seite nicht ist:** keine Vorlage, kein Formular, keine Rechtsberatung. Die Vorlagen sind in der App
(Patientenverfügung in Fragen, Vorsorgeauftrag zum Abschreiben, Bestattungswünsche). Kein Testament-Generator: Maloja
erstellt bewusst kein Testament (App-Text `vorsorgeauftrag.step6Warn`).

---

## (b) Gliederung

Form wie `/ergaenzungsleistungen/` und `/arbeitslosigkeit/` in `scripts/seiten-inhalt.mjs`: Vorspann, nummerierte Teile
mit `bild` (A), `kurz` (B, ein Satz), Absätze (C), `wege` (D); danach Häufige Fragen, Quellen, Weiterlesen.
**Keine Beträge und keine kantonalen Gebühren** auf der Seite (Regel der Erklärseiten: Zahlen veralten still).
Bundesrecht, also `bundesrecht: true`.

**Arbeitstitel:** «Vorsorgen für den Ernstfall: Vorsorgeauftrag und Patientenverfügung»
**Brotkrume:** «Vorsorgeauftrag und Patientenverfügung»
**Adresse (Vorschlag):** `/vorsorgeauftrag/` — siehe offene Frage G1.

**Vorspann (Entwurf):**
> Niemand denkt gern daran, einmal nicht mehr selbst entscheiden zu können. Ein Unfall, eine Krankheit, das Alter:
> Es kann alle treffen, in jedem Alter. Wer es heute ordnet, bestimmt selbst, wer dann handelt und was medizinisch
> gelten soll, und nimmt den Nächsten viel ab. Diese Seite erklärt die zwei Dokumente, die das Gesetz dafür vorsieht,
> und was ohne sie gilt.

### Teil 1 · Wer entscheidet, wenn nichts geregelt ist?

- **Bild:** Zwei Spalten «Alltag und Geld» / «Medizin»; darunter, wer ohne Dokumente handeln darf.
- **Kurz:** Ohne eigene Vorsorge dürfen im Alltag nur Ehe- und eingetragene Partner vertreten, die zusammenleben oder
  regelmässig beistehen; bei medizinischen Fragen gibt es eine gesetzliche Reihenfolge naher Personen.
- **Inhalt:**
  - Ehe- oder eingetragene Partnerin bzw. Partner mit gemeinsamem Haushalt oder regelmässigem persönlichem Beistand
    vertritt von Gesetzes wegen, sofern kein Vorsorgeauftrag und keine entsprechende Beistandschaft besteht: üblicher
    Unterhalt, ordentliche Verwaltung von Einkommen und Vermögen, nötigenfalls die Post. Für ausserordentliche
    Vermögensgeschäfte braucht es die Zustimmung der KESB (ZGB Art. 374).
  - Sagt eine Patientenverfügung zur Behandlung nichts (Art. 377), entscheiden der Reihe nach (ZGB Art. 378 Abs. 1):
    1. die in Patientenverfügung oder Vorsorgeauftrag bezeichnete Person; 2. ein Beistand mit Vertretungsrecht bei
    medizinischen Massnahmen; 3. Ehe- oder eingetragene Partner mit gemeinsamem Haushalt oder regelmässigem persönlichem
    Beistand; 4. wer im gemeinsamen Haushalt lebt und regelmässig persönlich beisteht; 5.–7. Nachkommen, Eltern,
    Geschwister, wenn sie regelmässig persönlich Beistand leisten. Fehlen Weisungen, entscheidet die vertretende Person
    nach dem mutmasslichen Willen (Art. 378 Abs. 3).
  - Reicht das nicht, ordnet die KESB wenn nötig eine Beistandschaft an, so wenig wie nötig (ZGB Art. 389, 390).
- **Irrtum-Kasten (Form wie `ul.irrtum`):**
  - «Meine Kinder dürfen automatisch für mich handeln.» → Im Alltag und beim Geld nicht; bei medizinischen Fragen erst
    nach den in Art. 378 vorher Genannten, und nur, wenn sie regelmässig und persönlich Beistand leisten
    (Art. 378 Abs. 1 Ziff. 5).
  - «Wir leben seit Jahren zusammen, also darf ich für meinen Partner handeln.» → Beim Geld nicht von Gesetzes wegen
    (Art. 374 gilt nur für Ehe und eingetragene Partnerschaft); mit einem Vorsorgeauftrag lässt sich das selbst regeln.
    Bei medizinischen Fragen ja, wenn Sie im gemeinsamen Haushalt leben und regelmässig persönlich beistehen, und erst
    nach den in Art. 378 Abs. 1 Ziff. 1–3 Genannten (Ziff. 4). **(neu: Konkubinat ausdrücklich ausgesprochen)**
- **Wege:** App `vorsorgeauftrag` (Schritt 1).

### Teil 2 · Der Vorsorgeauftrag: wer für mich handelt

- **Bild:** Drei Kärtchen «Für die Person sorgen» · «Für das Vermögen sorgen» · «Vertreten gegenüber Behörden, Banken».
- **Kurz:** Mit einem Vorsorgeauftrag bestimmen Sie selbst, wer für Sie handelt, falls Sie urteilsunfähig werden.
- **Inhalt:**
  - Beauftragen kann man eine Person oder eine Organisation, für Personensorge, Vermögenssorge, Vertretung im
    Rechtsverkehr; Weisungen und eine Ersatzperson sind möglich (ZGB Art. 360).
  - Errichten kann, wer handlungsfähig ist: volljährig und urteilsfähig, und die Handlungsfähigkeit ist nicht durch eine
    Beistandschaft eingeschränkt (ZGB Art. 13, 360 Abs. 1; vgl. 394 Abs. 2, 396, 398 Abs. 3; im Zweifel bei der KESB
    nachfragen).
  - Form: ganz von Hand geschrieben, datiert und unterzeichnet, oder öffentlich beurkundet (ZGB Art. 361 Abs. 1 und 2).
    Am Computer geschrieben und nur unterschrieben genügt nicht.
  - Widerruf jederzeit in einer dieser Formen oder durch Vernichten der Urkunde (ZGB Art. 362).
  - **(neu)** Die beauftragte Person muss den Auftrag annehmen und kann ihn auch ablehnen (ZGB Art. 360 Abs. 3,
    363 Abs. 3).
    Ist im Auftrag nichts zur Entschädigung gesagt, legt die KESB eine
    angemessene Entschädigung fest, wenn das mit Blick auf den Umfang gerechtfertigt ist oder die Leistung üblicherweise
    entgeltlich ist (ZGB Art. 366). Kündigen kann sie jederzeit mit zweimonatiger Frist durch schriftliche Mitteilung an
    die KESB, aus wichtigen Gründen fristlos (ZGB Art. 367).
- **Wege:** App «Vorsorgeauftrag: Vorlage zum Abschreiben» (`va`), Ablauf `vorsorgeauftrag`.

### Teil 3 · Wenn es so weit ist: die KESB prüft

- **Bild:** Zeitleiste `ol.zeit`: «Urteilsunfähig» → «KESB erkundigt sich nötigenfalls beim Zivilstandsamt» → «prüft den Auftrag» →
  «Urkunde für die beauftragte Person».
- **Kurz:** Ein Vorsorgeauftrag wirkt nicht von selbst: Die KESB prüft ihn und gibt der beauftragten Person eine
  Urkunde über ihre Befugnisse.
- **Inhalt:**
  - Auf Antrag trägt das Zivilstandsamt ein, dass es einen Vorsorgeauftrag gibt und wo er liegt (ZGB Art. 361 Abs. 3).
  - Erfährt die KESB, dass eine Person urteilsunfähig geworden ist, und weiss sie nicht, ob ein Vorsorgeauftrag
    vorliegt, erkundigt sie sich beim Zivilstandsamt (Art. 363 Abs. 1). Sie prüft
    Gültigkeit, Eintritt der Urteilsunfähigkeit und Eignung der beauftragten Person und stellt nach Annahme eine
    Urkunde aus (ZGB Art. 363).
  - **(neu)** Sind die Interessen der Person gefährdet oder nicht mehr gewahrt, trifft die KESB von Amtes wegen oder
    auf Antrag einer nahestehenden Person die nötigen Massnahmen, etwa Weisungen, Rechnungsablage oder den Entzug von
    Befugnissen (ZGB Art. 368 Abs. 1 und 2). Wird die Person wieder
    urteilsfähig, verliert der Auftrag von Gesetzes wegen seine Wirkung (ZGB Art. 369 Abs. 1).
  - Die Abläufe und Gebühren bei KESB und Zivilstandsamt unterscheiden sich je nach Kanton — keine Beträge auf der Seite.
- **Wege:** App `vorsorgeauftrag` (Schritt 3), Notfall-Dossier.

### Teil 4 · Die Patientenverfügung: was medizinisch gelten soll

- **Bild:** Zwei Kärtchen «Vorsorgeauftrag: von Hand oder beurkundet» / «Patientenverfügung: schriftlich, datiert,
  unterschrieben — ein vorgedrucktes Formular ist erlaubt, wenn es datiert und unterschrieben ist». Der wichtigste Formunterschied, auf einen Blick.
- **Kurz:** In einer Patientenverfügung legen Sie fest, welchen medizinischen Massnahmen Sie zustimmen oder nicht.
- **Inhalt:**
  - Inhalt: Zustimmung oder Ablehnung medizinischer Massnahmen; eine Vertretungsperson und Ersatz bestimmen
    (ZGB Art. 370 Abs. 1–3). Gilt, wenn man urteilsunfähig ist; gültig nur, wenn urteilsfähig errichtet (Art. 370 Abs. 1).
  - Form: schriftlich, datiert, unterzeichnet; von Hand schreiben ist nicht nötig (ZGB Art. 371 Abs. 1).
  - Bindung: Die Ärztin oder der Arzt entspricht ihr, ausser sie verstösst gegen gesetzliche Vorschriften oder es
    bestehen begründete Zweifel, dass sie auf freiem Willen beruht oder noch dem mutmasslichen Willen entspricht
    (ZGB Art. 372 Abs. 2).
  - Auffinden: Hinweis auf der Versichertenkarte möglich (ZGB Art. 371 Abs. 2; VVK Art. 6 Abs. 1 Bst. i); wer solche
    Einträge vornehmen kann, ist dazu aber nicht verpflichtet (VVK Art. 6 Abs. 3, wie App-Text); die Ärztin oder der Arzt
    klärt anhand der Karte ab, ob eine Verfügung vorliegt (ZGB Art. 372 Abs. 1).
  - Psychiatrie: Wird die psychische Störung einer urteilsunfähigen Person in einer psychiatrischen Klinik behandelt,
    gelten die Regeln der fürsorgerischen Unterbringung (ZGB Art. 380); die Verfügung ist zu berücksichtigen
    (Art. 433 Abs. 3), die Chefärztin oder der Chefarzt kann aber unter Voraussetzungen eine Behandlung ohne Zustimmung
    anordnen (Art. 434).
  - **(neu)** Eine nahestehende Person kann sich schriftlich an die KESB wenden, wenn der Patientenverfügung nicht
    entsprochen wird, die Interessen der Person gefährdet sind oder die Verfügung nicht auf freiem Willen beruht
    (ZGB Art. 373 Abs. 1).
- **Wege:** App «Patientenverfügung in Fragen» (`patientenverfuegung`), Notfallpass.

### Teil 5 · Das Testament: was nach dem Tod gilt

- **Bild:** `ul.irrtum`: «Ohne Testament erbt der Staat.» → «Ohne Testament gilt die gesetzliche Erbfolge. Kanton
  oder Gemeinde erben nur, wenn es weder Ehe- bzw. eingetragene Partner noch Verwandte bis zum Stamm der Grosseltern
  noch eingesetzte Erben gibt (ZGB Art. 457–460, 462, 466).»
- **Kurz:** Vorsorgeauftrag und Patientenverfügung gelten zu Lebzeiten; was nach dem Tod gilt, regelt das Testament.
- **Inhalt:**
  - Ohne Testament gilt die gesetzliche Erbfolge (ZGB Art. 457 ff.).
  - Testierfähig: 18 Jahre und urteilsfähig (ZGB Art. 467).
  - Formen: eigenhändig (von Anfang bis Ende von Hand, mit Jahr, Monat, Tag, unterschrieben, Art. 505 Abs. 1),
    öffentlich beurkundet (Art. 499), mündlich nur in ausserordentlichen Umständen (Art. 506), und es
    verliert 14 Tage nach Wegfall dieser Umstände seine Gültigkeit (Art. 508). Ein eigenhändiges
    Testament kann bei einer Amtsstelle aufbewahrt werden (Art. 505 Abs. 2).
  - Pflichtteil: Nachkommen, Ehe- und eingetragene Partner haben einen Pflichtteil, die Hälfte ihres gesetzlichen
    Erbanspruchs (Art. 470 f.). Eltern haben seit 1.1.2023 keinen Pflichtteil mehr.
  - **(neu)** Gesetzliche Erben sind Nachkommen, der elterliche und der grosselterliche Stamm sowie Ehe- und
    eingetragene Partner; die Aufzählung ist abschliessend (ZGB Art. 457–462, 466). Wer einer Partnerin oder einem
    Partner, mit der oder dem man weder verheiratet noch eingetragen ist, etwas hinterlassen will, braucht ein
    Testament oder einen Erbvertrag; gibt es Pflichtteilserben, geht nur der frei verfügbare Teil (Art. 470 Abs. 1,
    471). Keine Formaussage zum Erbvertrag (nicht geprüft). Ob Erbschaftssteuern
    anfallen, regelt der Kanton (keine Beträge).
  - Hinweis: Maloja erstellt kein Testament; Beratung bei Notariaten und Anwaltschaft.
- **Wege:** App `vorsorgeauftrag#testament` (Schritt 6), Erklärseite Todesfall (falls gebaut, Kandidat 10).

### Teil 6 · Bestattungswünsche festhalten

- **Bild:** Fragenliste als `ul.chips`: «Erd- oder Feuerbestattung» · «Ort» · «Feier oder still» · «Wer soll informiert
  werden».
- **Kurz:** Bestattungswünsche lassen sich formlos festhalten; was möglich ist, regeln Kanton und Gemeinde.
- **Inhalt:**
  - Bestattung und Friedhöfe regeln Kantone und Gemeinden; Auskunft gibt die Wohngemeinde. *(Die frühere
    Negativaussage «kein Bundesgesetz» ist gestrichen, Rechtsprüfung 06.12.2026.)*
  - **(neu)** Ein Testament muss nach dem Tod der Behörde abgeliefert und von ihr innert eines Monats eröffnet werden
    (ZGB Art. 556, 557); das ist oft erst nach der Bestattung. Ratschlag: die Wünsche darum zusätzlich separat
    festhalten und den Angehörigen sagen, wo sie liegen.
  - Keine Kostenangaben (kantonal und je Institut verschieden).
- **Wege:** App «Bestattungswünsche» (`bestattung`), Ablauf `todesfall`.

### Teil 7 · Organspende: heute und ab 2028

- **Bild:** Zeitleiste `ol.zeit`, chronologisch: «15. Mai 2022: Volk sagt Ja zur erweiterten Widerspruchsregelung» →
  «heute: weiterhin erweiterte Zustimmungsregelung» → «laut BAG voraussichtlich 2. Halbjahr 2027: Register» →
  «laut BAG voraussichtlich 1. Halbjahr 2028: Widerspruchsregelung».
- **Kurz:** Heute zählt, was Sie festgehalten haben, sonst entscheiden die Angehörigen; das soll sich voraussichtlich
  2028 ändern.
- **Inhalt:**
  - Heute gilt die erweiterte Zustimmungsregelung: Entnahme nur mit Zustimmung; liegt keine Erklärung vor, werden die
    nächsten Angehörigen gefragt, ob sie eine kennen, sonst entscheiden sie nach dem mutmasslichen Willen
    (TxG Art. 8 Abs. 2 und 3); sind keine erreichbar, ist die Entnahme unzulässig (Art. 8 Abs. 4).
    Einen Entscheid festhalten kann, wer 16 Jahre alt ist (TxG Art. 8 Abs. 7).
  - Am 15. Mai 2022 hat das Volk der erweiterten Widerspruchsregelung zugestimmt. Das Register steht laut BAG
    voraussichtlich im zweiten Halbjahr 2027 zur Verfügung, die Widerspruchsregelung gilt voraussichtlich ab dem ersten
    Halbjahr 2028 (BAG, gelesen 06.12.2026). Auch dann werden die Angehörigen gefragt («erweitert»); wer nicht
    spenden will, hält das fest.
  - Bis dahin: Willen schriftlich festhalten, etwa auf einer Spendekarte oder in der Patientenverfügung, und die
    Angehörigen informieren (BAG).
  - **Riegel:** `pruefenBis: '2027-06-30'` — Teil 7 hat ein Ablaufdatum, weil sich der Rechtsstand ändern wird;
    zusätzlich bei jeder Änderung der BAG-Seite neu lesen.
- **Wege:** App `organ`.

### Häufige Fragen (Entwurf, je 2–4 Sätze)

1. **Brauche ich eine Notarin oder einen Notar?** Für den Vorsorgeauftrag nein, wenn Sie ihn ganz von Hand schreiben;
   öffentlich beurkundet ist die andere Form (ZGB Art. 361). Für die Patientenverfügung nein (Art. 371).
2. **Kann ich den Vorsorgeauftrag am Computer schreiben?** Nein, nur ganz von Hand oder öffentlich beurkundet
   (Art. 361). Die Patientenverfügung schon.
3. **Muss ich die Patientenverfügung erneuern?** Das Gesetz kennt kein Ablaufdatum (ZGB Art. 371, 372). Je älter eine
   Verfügung ist, desto eher kann sie Zweifel wecken, ob sie noch Ihrem Willen entspricht (Art. 372 Abs. 2). Darum ist
   es sinnvoll, sie ab und zu durchzulesen und mit neuem Datum zu unterschreiben, wenn sie noch stimmt. *(Ratschlag,
   keine Pflicht; ohne «viele Fachstellen», Rechtsprüfung 06.12.2026.)*
4. **Kann dieselbe Person in beiden Dokumenten stehen?** Ja, das vermeidet Unklarheiten. Stehen verschiedene Personen
   drin, sagt das Gesetz nicht, wer Vorrang hat; bei Uneinigkeit entscheidet die KESB (App-Text `va.ui.abweichend`,
   ZGB Art. 378 Abs. 1 Ziff. 1, 381 Abs. 2). Handeln mehrere Personen, darf die Ärztin oder der Arzt in gutem Glauben
   voraussetzen, dass jede im Einverständnis der anderen handelt (Art. 378 Abs. 2).
5. **Was kostet die Prüfung durch die KESB?** Das bestimmt der Kanton. Bitte bei der KESB des Wohnorts nachfragen.
6. **Gelten meine Dokumente im Ausland?** Nicht belegt — keine Aussage auf der Seite, Verweis auf Fachberatung.
   *(Bewusst offen gelassen.)*
7. **Was ist mit meinen Konten und Passwörtern?** Verweis auf die App-Seite «Digitale Ordnung»; keine Rechtsaussage.

### Vorbehalt (sichtbar, unter dem Vorspann und unter den Häufigen Fragen)

> Diese Seite ist eine Orientierungshilfe auf Basis öffentlicher Informationen, keine Rechtsberatung. Massgebend sind
> der Gesetzestext und die zuständige Stelle. Beratung bieten Notariate, die Anwaltschaft, die KESB Ihres Wohnorts und
> Fachstellen; die Abläufe bei KESB und Zivilstandsamt unterscheiden sich je nach Kanton.

(Inhalt wie App-Text `vorsorgeauftrag.footerNote`; ergänzt nach Rechtsprüfung 06.12.2026, Befund 17.)

### Quellen, Weiterlesen

- Quellen nach (c), nummeriert wie auf `/krankenkasse/` (`[[q:schluessel]]`) oder als `quellen: [...]` wie auf
  `/ergaenzungsleistungen/` (Entscheid beim Bau, siehe G4).
- **Weiterlesen (`hintergrund`):** `/ergaenzungsleistungen/` (Heim, Pflege), `/ahv-pensionierung/`,
  `/was-steht-mir-zu/`, und — sobald gebaut — «Krank oder verunfallt» und «Todesfall».

---

## (c) Quellenliste

Alle Links am 06.12.2026 abgerufen (HTTP 200 nach Weiterleitungen) und vom `link-checker` geprüft, Ergebnis unten.
Der KOKES-Link leitet auf eine PDF-Datei unter `kokes.ch/application/files/…` um; beim Bau die Übersichtsseite
verlinken, weil die Download-Adresse jedes Jahr wechselt.
Fedlex-Anker im Format der App (`#art_360`), Fedlex rendert clientseitig — der Anker ist geprüft wie in der App.

| Schlüssel | Herausgeber | Titel | Link | belegt (aufs Wort) |
|---|---|---|---|---|
| `zgb` | Bundeskanzlei (Fedlex), SR 210 | Schweizerisches Zivilgesetzbuch (ZGB) | https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de | Art. 13 (Handlungsfähigkeit); Art. 360–369 (Vorsorgeauftrag: 360 Inhalt, 361 Form und Eintrag Zivilstandsamt Abs. 3, 362 Widerruf, 363 Prüfung KESB, 366 Entschädigung, 367 Kündigung, 368 Einschreiten KESB, 369 Wiedererlangen der Urteilsfähigkeit); Art. 370–373 (Patientenverfügung: 370 Inhalt, 371 Form und Versichertenkarte Abs. 2, 372 Eintritt der Urteilsunfähigkeit, 373 Einschreiten KESB); Art. 374 (Vertretung durch Ehegatten/eingetr. Partner); Art. 378 (Vertretung bei medizinischen Massnahmen); Art. 380, 433 (Psychiatrie, fürsorgerische Unterbringung); Art. 381 Abs. 2 (KESB bei Uneinigkeit); Art. 389, 390 (Beistandschaft); Art. 398 Abs. 3 (umfassende Beistandschaft); Art. 457–466 (gesetzliche Erben); Art. 467 (Testierfähigkeit); Art. 470, 471 (Pflichtteil); Art. 499, 505, 506 (Testamentsformen); Art. 557 (Eröffnung) |
| `txg` | Bundeskanzlei (Fedlex), SR 810.21 | Bundesgesetz über die Transplantation von Organen, Geweben und Zellen (Transplantationsgesetz, TxG) | https://www.fedlex.admin.ch/eli/cc/2007/279/de#art_8 | Art. 8 (Zustimmung, Angehörige, Abs. 7 ab 16 Jahren) — geltende Fassung; die beschlossene Änderung (Widerspruchsregelung) ist noch nicht in Kraft |
| `vvk` | Bundeskanzlei (Fedlex), SR 832.105 | Verordnung über die Versichertenkarte für die obligatorische Krankenpflegeversicherung (VVK) | https://www.fedlex.admin.ch/eli/cc/2007/101/de#art_6 | Art. 6 Abs. 1 Bst. i (Hinweis auf Patientenverfügung) |
| `bagRegister` | Bundesamt für Gesundheit | Organ- und Gewebespenderegister | https://www.bag.admin.ch/de/organ-und-gewebespenderegister | Volksabstimmung 15. Mai 2022; Register voraussichtlich 2. Halbjahr 2027; Widerspruchsregelung voraussichtlich 1. Halbjahr 2028; schriftliche Erklärungen bleiben gültig |
| `bagRegelung` | Bundesamt für Gesundheit | Organspende: Zustimmungsregelung oder Widerspruchsregelung | https://www.bag.admin.ch/de/organspende-zustimmungsregelung-oder-widerspruchsregelung | heute geltende erweiterte Zustimmungsregelung; Inkrafttreten der neuen Regelung voraussichtlich 1. Halbjahr 2028 |
| `chPv` | Bund, Kantone und Gemeinden (ch.ch) | Patientenverfügung in der Schweiz | https://www.ch.ch/de/gesundheit/patientenverfugung/ | allgemeine Orientierung Patientenverfügung (Weiterlesen, kein Beleg für Einzelaussagen) |
| `chTod` | Bund, Kantone und Gemeinden (ch.ch) | Todesfall | https://www.ch.ch/de/familie-und-partnerschaft/todesfall/ | Orientierung Todesfall und Bestattung; Zuständigkeit Kanton/Gemeinde (Weiterlesen) |
| `kokes` | Konferenz für Kinder- und Erwachsenenschutz (KOKES) | KOKES-Statistik 2025: Erwachsene, Bestand nach Massnahmenart und Kanton | https://www.kokes.ch/download_file/view/c105337b-1cd1-472a-84f2-70717b67569c/262 (Übersicht: https://www.kokes.ch/de/dokumentation/statistik/aktuellste-zahlen) | Erwachsene mit Schutzmassnahmen per 31.12.2025 je Kanton und je 1000 Erwachsene; 25 Kantone (ohne UR); Bevölkerung: BFS. Nur für die Atlas-Karte (e). **`amtlich: false`** (interkantonale Fachkonferenz, keine Bundesstatistik) |
| `swisstransplant` | Swisstransplant (Stiftung, keine Behörde) | Organspende-Karte bestellen | https://www.swisstransplant.org/de/organ-gewebespende/organspender-werden/organspende-karte-bestellen | wo man eine Spendekarte bekommt. `amtlich: false`, steht schon in der App |

**Bewusst nicht als Quelle:** FMH- und SRK-Vorlagen (Link nicht stabil: FMH 403, SRK 404 am 06.12.2026; die App nennt sie
nur namentlich). Kantonale Bestattungsgesetze (26 verschiedene; die Seite sagt nur «kantonal und kommunal geregelt»).
**ch.ch-Seite zum Vorsorgeauftrag: keine gefunden** (Suche und naheliegende Adresse ergaben 404). Beleg bleibt Fedlex.

---

## (d) Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

**Von der Erklärseite in die App** (Muster «Im Werkzeug ausprobieren», je Teil ein Knopf, Ziel über `seiten-ziele.mjs`):

| Teil | Knopf (Arbeitstext) | Ziel in der App |
|---|---|---|
| 1, 3 | «Vorsorge Schritt für Schritt ordnen» | `#vorsorgeauftrag` |
| 2 | «Vorsorgeauftrag: Vorlage zum Abschreiben» | Vorlage `va` (Einstieg aus `vorsorgeauftrag`, Link `vorlageLink`) |
| 4 | «Patientenverfügung in Fragen erstellen» | `#patientenverfuegung` |
| 5 | «Was zum Testament wichtig ist» | `#testament` (→ `vorsorgeauftrag`, Anker `mp-testament`, `hashRouter.js:101`) |
| 6 | «Bestattungswünsche festhalten» | `#bestattung` |
| 7 | «Entscheid zur Organspende festhalten» | `#organ` |

**Von der App zur Erklärseite** — nur beschrieben, **nicht geändert** (Datei wird auch von anderen Sitzungen angefasst):

```js
// ERKLAERSEITE: der Textlink «Wie das System funktioniert» unter dem Werkzeug
vorsorgeauftrag: '/vorsorgeauftrag/',
patientenverfuegung: '/vorsorgeauftrag/#patientenverfuegung',   // Anker = Teil-id
bestattung: '/vorsorgeauftrag/#bestattung',
organ: '/vorsorgeauftrag/#organspende',

// ZUM_VERSTEHEN: Kapitel-Schlüssel ist 'notfall' (CHAPTER_KEYS, constants.js:499), heute ohne Eintrag
notfall: {
  seiten: [['/vorsorgeauftrag/', 'Vorsorgeauftrag und Patientenverfügung']],
  karten: [[ATLAS + 'kesb', 'Erwachsene mit Schutzmassnahme']],   // erst wenn Karte (e) gebaut ist
},

// KANTONSKARTE / VERSTEHEN: vorerst nichts. Eine KESB-Karte direkt am Werkzeug wäre eher beunruhigend als hilfreich
// (Ton); nur unter «Auf der Karte» am Kapitelende. Entscheid G3.
```

Folgeänderungen beim Bau (nur Liste): Kommentar in `ZUM_VERSTEHEN` «Behörden und Gesundheit haben weder …» anpassen;
Wächter `appZurErklaerseite.test.js` (prüft, dass jedes Ziel auf der Seite steht); `BetaGate.jsx` `ERKLAERSEITEN`;
`build-seiten.mjs` (Sprachzuordnung wie `steuern: 'tax'` → hier `vorsorgeauftrag: 'vorsorgeauftrag'`); `sitemap.xml`;
i18n-Schlüssel für die Knöpfe in fünf Sprachen. Diese Dateien teilen sich alle Erklärseiten-Sitzungen —
**nacheinander bauen, nicht parallel.**

---

## (e) Atlas-Karten für Gesundheit

Heute: **keine** (Landkarte: Gesundheit 15·0·0). Ziel: mindestens drei, nur mit amtlicher Datenquelle.
Abgestimmt gedacht mit der Sitzung «Krank oder verunfallt» (gleicher Bereich): Karte 1 gehört zu dieser Seite,
Karte 2 passt zu beiden, für Karte 3 ist die andere Sitzung näher dran.

| # | Karte | Datenquelle | Stand | Befund |
|---|---|---|---|---|
| 1 | **Erwachsene mit Schutzmassnahme, je 1000 Erwachsene** | KOKES-Statistik 2025 (Konferenz für Kinder- und Erwachsenenschutz, interkantonal, keine Bundesbehörde; Bevölkerung: BFS) | per 31.12.2025, 25 Kantone | **Quelle gefunden.** Schweiz 15.13 je 1000; Spanne von 7.44 (ZG) bis 27.21 (NE). **Uri fehlt** in der Statistik → auf der Karte grau mit «keine Angabe». KOKES warnt selbst: Zählweisen weichen ab (Fussnote 1). Die Karte zeigt Unterschiede, keine Wertung («mehr Massnahmen» heisst nicht «schlechtere KESB»). **Widerspricht der Regel «nur amtliche Quelle»:** KOKES ist eine interkantonale Fachkonferenz, keine Bundesstatistik. Bauen nur, wenn Stebler Studios die Regel für diese Karte ausdrücklich aufhebt (G3). Weitere Fallen (Rechtsprüfung): die Zeile heisst «Fälle», gezählt werden Personen; AG und TI zählen teils anders; in GE blähen Verfahrensvertretungen (kantonales Recht) das Total auf; der Schweizer Wert ist ohne UR. **Pflicht-Vorbehalt auf der Karte, wörtlich:** «Anzahl Erwachsene mit einer Schutzmassnahme des Erwachsenenschutzes (z. B. Beistandschaft) je 1000 Erwachsene, Stand 31.12.2025. Quelle: KOKES, eine interkantonale Fachkonferenz, keine Bundesstatistik; Bevölkerung: BFS. Die Kantone zählen teilweise unterschiedlich; Unterschiede sagen nichts über die Arbeit der KESB oder über die Bevölkerung aus. Uri: keine Angabe; der Schweizer Wert ist ohne Uri berechnet.» Neutraler Titel, nur am Kapitelende. |
| 2 | **Bewohnerinnen und Bewohner von Alters- und Pflegeheimen, je 1000 Personen ab 80** | BFS, Statistik der sozialmedizinischen Institutionen (SOMED), Tabelle Klientinnen und Klienten nach Kanton | Tabelle 2006–2024 laut Suchergebnis, **nicht belegt** | **Quelle wahrscheinlich, aber nicht belegt.** Der Link unten leitet heute auf die allgemeine Themenseite «Gesundheit Aktuell» (statistik.admin.ch) um, nicht auf die Tabelle (link-checker 06.12.2026). Vor dem Bau die konkrete SOMED-Tabelle suchen; ohne sie keine Karte. Bezug zur Seite: Heimeintritt ist ein häufiger Anlass für Vorsorgeauftrag und Patientenverfügung. Bezug zu «Krank oder verunfallt» und zu `/ergaenzungsleistungen/` (Heim). Link: https://www.bfs.admin.ch/bfs/de/home/statistiken/gesundheit/gesundheitswesen/alters-pflegeheime.html |
| 3 | Organspende je Kanton | — | — | **Keine amtliche Quelle gefunden.** Swisstransplant und BAG veröffentlichen Spenderaten national und je Spital-Netzwerk, nicht je Wohnkanton. Nicht bauen. |
| 4 | Hinterlegte Vorsorgeaufträge je Kanton | — | — | **Keine Quelle gefunden.** Die Zivilstandsämter führen die Einträge (Art. 361 Abs. 3), eine öffentliche Statistik je Kanton wurde nicht gefunden. |
| 5 | Anteil Feuerbestattungen je Kanton | — | — | **Keine amtliche Quelle gefunden.** |

**Ergebnis:** Für diese Seite trägt **eine** Karte sicher (1), eine zweite ist wahrscheinlich (2). Die dritte
Gesundheitskarte sollte aus «Krank oder verunfallt» kommen (Kandidaten dort naheliegend: Ärztedichte, Spitalbetten,
beide BFS). Ziel «drei» also **für den Bereich gemeinsam**, nicht für diese Seite allein. Bewusst **nicht** vorgeschlagen,
obwohl amtliche Zahlen je Kanton existieren: assistierter Suizid (BFS) — passt nicht zum ruhigen Ton und wäre ohne
Einordnung missverständlich. Entscheid bei Stebler Studios, falls gewünscht.

---

## (f) Überschneidungen

| Mit | Überschneidung | Vorschlag |
|---|---|---|
| **«Krank oder verunfallt: wer zahlt was»** (gleicher Bereich, eigene Sitzung) | Beide sprechen von Spital und Urteilsunfähigkeit. Jene Seite fragt «wer zahlt», diese «wer entscheidet». | Klare Trennung: hier kein Wort zu Kosten, Taggeld, IV; dort kein Wort zu Vorsorgeauftrag. Gegenseitig in `wege`/Weiterlesen verlinken. Gemeinsame Atlas-Planung (e). Karte 2 nur einmal bauen. |
| **«Todesfall»** (Kandidat 10, 6 Verweise) | Testament, Bestattung, Erbschaft ausschlagen. | Hier nur «was ich zu Lebzeiten für nachher festhalte» (Teile 5, 6). Ausschlagung, Erbschein, Fristen gehören zu «Todesfall». Solange jene Seite nicht existiert: Weg zur App `todesfall`. |
| **«Familie und Geld»** (Kandidat 4) | Heirat/Trennung ändern, wer gesetzlich vertritt und erbt. | Nur ein Satz in Teil 1/5 mit Weg dorthin, keine Wiederholung. |
| `/ergaenzungsleistungen/` | Heim, Pflegekosten. | Nur Weiterlesen; Karte 2 könnte dort auch erscheinen. |
| `/ahv-pensionierung/` | Pensionierung als Anlass zum Vorsorgen (`ablaufVerwandte.js:17`). | Nur Weiterlesen. |
| Kandidat «Vorsorge: die drei Säulen» | **Namensfalle:** «Vorsorge» heisst dort Altersvorsorge, hier Vorsorge für Urteilsunfähigkeit. | Diese Seite nie nur «Vorsorge» nennen; Adresse nicht `/vorsorge/`. Darum Vorschlag `/vorsorgeauftrag/` (G1). |

---

## (g) Offene Fragen an Stebler Studios

- **G1 Adresse und Titel.** Vorschlag `/vorsorgeauftrag/`, Titel «Vorsorgen für den Ernstfall: Vorsorgeauftrag und
  Patientenverfügung». Alternative `/vorsorgeauftrag-patientenverfuegung/` (länger, aber genau). Einmal gewählt, bleibt die
  Adresse für immer.
- **G2 Umfang.** Alle sieben Teile auf einer Seite (Vorschlag), oder Testament, Bestattung, Organspende weglassen und
  später zur Seite «Todesfall» schlagen? Mit allen sieben spiegelt die Seite die vier App-Seiten vollständig.
- **G3 Atlas-Karte KESB.** Soll die Karte «Erwachsene mit Schutzmassnahme» gebaut werden? Daten sind da (KOKES, nicht
  Bund), Uri fehlt, Thema ist heikel. Bauen hiesse, die Regel «nur amtliche Datenquelle» für diese Karte ausdrücklich
  aufzuheben; dann nur mit dem Pflicht-Vorbehalt aus (e). Und: nur unter «Auf der Karte» am Kapitelende, nicht am Werkzeug (Vorschlag).

### Entscheide Stebler Studios · 07.12.2026 (Auswahl-Dialog)

- **G1 → `/vorsorgeauftrag/`.** Titel wie vorgeschlagen.
- **G2 → alle sieben Teile auf einer Seite.**
- **G3 → zurückgestellt.** Wörtlich: «ich denke das wir generell über solche quellen reden sollten und diese beachten
  aber vlt ein system oder eine logik für sie aufbauen». Also kein Einzelentscheid für KOKES, sondern zuerst eine
  allgemeine Regel, welche Art Quelle (Bund, Kanton, interkantonale Konferenz, Fachverband, Stiftung, Studie) wofür
  taugt und wie sie gekennzeichnet wird. Bis diese Regel steht, wird die KESB-Karte nicht gebaut.
- **G4 → ja, `pruefenBis: '2027-06-30'`** (Auswahl-Dialog 07.12.2026). Erste Erklärseite in `seiten-inhalt.mjs` mit
  Ablaufdatum; beim Bau den Wächter wie in `src/__tests__/hintergrundSeiten.test.js` mitziehen.
- **G5 → ja, Paare ohne Trauschein ausdrücklich ansprechen** (Teil 1 und Teil 5, in der geprüften Fassung).
- **G6 → nach «Krank oder verunfallt» bauen.** Diese Seite wartet, bis jene Seite die gemeinsamen Dateien
  (`build-seiten.mjs`, `sitemap.xml`, `BetaGate.jsx`, `ErklaerseiteLink.jsx`) geändert hat.

**Damit sind alle Fragen beantwortet. Das Ja zum Bau steht noch aus.** Vor dem Bau zu klären: die offene Stelle aus der
Fachprüfung (hindern auch andere Beistandschaften als die umfassende die Errichtung eines Vorsorgeauftrags?).
- **G4 Zahlen- und Datumsriegel.** Die Seite hat keine Beträge, aber Teil 7 nennt Daten (2027/2028). Mit `pruefenBis`
  (Vorschlag 30.06.2027) wie bei `/krankenkasse/`? Das wäre die erste Erklärseite in `seiten-inhalt.mjs` mit Ablaufdatum.
- **G5 Konkubinat.** Die Seite spricht das Konkubinat ausdrücklich an (Teil 1, Teil 5). Gewollt? Es ist der häufigste
  Irrtum, aber neu gegenüber der App.
- **G6 Reihenfolge.** Diese Seite vor oder nach «Krank oder verunfallt» bauen? Beide brauchen dieselben gemeinsamen
  Dateien (d), also nacheinander.

---

## Prüfung

Beauftragt am 06.12.2026: `link-checker` (Links), `rechts-pruefer` (Recht, Quellen-Redlichkeit),
`swiss-precision-pruefer` (Fachlogik).

### link-checker · 06.12.2026 · erledigt, eingearbeitet

- Alle 11 Links HTTP 200 nach Weiterleitungen; Fedlex-ELI passen zu SR 210, 810.21, 832.105 (über SPARQL).
- BAG-Seiten belegen wörtlich: 15. Mai 2022, Register «voraussichtlich im zweiten Halbjahr 2027», Widerspruchsregelung
  «voraussichtlich ab dem ersten Halbjahr 2028», schriftliche Erklärungen bleiben gültig.
- **Eingearbeitet:** `chTod` auf die Zieladresse nach Weiterleitung umgestellt; KOKES-Name vereinheitlicht; KOKES-Download
  leitet auf eine Jahres-PDF um (beim Bau Übersichtsseite verlinken).
- **Nicht belegt:** BFS-Link zu Karte 2 landet auf der allgemeinen Themenseite «Gesundheit Aktuell», nicht auf der
  SOMED-Tabelle → Karte 2 jetzt als «nicht belegt» geführt.

### rechts-pruefer · 06.12.2026 · erledigt, eingearbeitet

Am Fedlex-Wortlaut geprüft (ZGB Fassung 1.7.2026; TxG 1.2.2021; VVK 1.1.2023). **Wörtlich richtig:** ZGB Art. 360,
361 Abs. 1–3, 362, 363 Abs. 2, 366, 367, 369 Abs. 1, 370, 371 Abs. 1–2, 372 Abs. 1–2, 374 Abs. 1–3, 378 Abs. 1 Ziff. 4,
381 Abs. 2, 462, 466, 467, 470, 471, 505 Abs. 1–2; TxG Art. 8 Abs. 2 und 7; VVK Art. 6 Abs. 1 Bst. i; BAG-Daten;
KOKES-Zahlen (15.13 CH, 7.44 ZG, 27.21 NE, 25 Kantone ohne UR).

Korrigiert (Muss/Soll, Nummern wie im Prüfbericht):
- (3) «kann ablehnen» stand fälschlich bei Art. 366 → Art. 363 Abs. 3.
- (4) «ein Bundesgesetz gibt es nicht» gestrichen (absolute Negativaussage ohne Beleg; z. B. StGB Art. 262).
- (5) Reihenfolge Art. 378 genau nach Ziffern, Bedingung je Stufe, Art. 377 und 378 Abs. 3 ergänzt.
- (2) FAQ 3: «viele Fachstellen» gestrichen, als Ratschlag formuliert.
- (6) KOKES: `amtlich: false`, Widerspruch zur Regel «nur amtlich» offen benannt → Entscheid G3; Pflicht-Vorbehalt
  für die Karte wörtlich übernommen (Befund 18).
- (7) Konkubinat: «nicht von Gesetzes wegen», Weg über Vorsorgeauftrag, Rang nach Ziff. 1–3.
- (8) Erbrecht: gesetzliche Erben positiv aufgezählt (Art. 457–462), Pflichtteile gehen vor, Erbschaftssteuer kantonal.
- (9) Art. 557: Monatsfrist nach Einlieferung, Art. 556 dazu; «separat festhalten» als Ratschlag.
- (10) Art. 368: «gefährdet oder nicht mehr gewahrt», «nahestehende Person».
- (11) Art. 373: «nahestehende Person», alle drei Ziffern.
- (12) «eine Vorlage genügt» → «vorgedrucktes Formular erlaubt, wenn datiert und unterschrieben».
- (13) FAQ 4: «vermeidet Unklarheiten» statt «zu empfehlen», Art. 378 Abs. 2 ergänzt.
- (14) Handlungsfähigkeit: jede einschränkende Beistandschaft, nicht nur die umfassende.
- (15) Organspende: Zeitleiste chronologisch, «laut BAG, voraussichtlich», Angehörige auch nach 2028, TxG Art. 8 Abs. 4.
- (16) VVK: Eintrag nicht verpflichtend (wie App).
- (17) Sichtbarer Vorbehalt ergänzt.
- Kann-Befunde übernommen: (19) «nötigenfalls» beim Zivilstandsamt, (20) Art. 433 Abs. 3, (21) Art. 508, (22) Eltern
  ohne Pflichtteil seit 2023, (23) Bedingung im Kurzsatz Teil 1.

Nicht selbst geprüft vom Prüfer: Fedlex-Anker in der Browser-Darstellung; Angabe «App-Texte geprüft im September 2026».

### swiss-precision-pruefer · 06.12.2026 · erledigt, eingearbeitet

Am Gesetzestext geprüft (ZGB Fedlex Stand 1.7.2026, ab 1.1.2027 an den geprüften Artikeln unverändert; TxG 1.2.2021;
VVK 1.1.2023; KOKES-PDF 2025; BAG-Registerseite, je abgerufen 06.12.2026). **Kein Befund, der den Bau stoppt.**

**Korrekt bestätigt:** Reihenfolge Art. 378 Abs. 1 Ziff. 1–7; Art. 13, 360, 361 Abs. 1–3, 362, 366 Abs. 1, 367,
369 Abs. 1, 370–372, 374, 389, 390, 398 Abs. 3, 467, 470 Abs. 1 (Fassung seit 1.1.2023, Eltern ohne Pflichtteil),
471, 499, 505, 506; Konkubinat ohne gesetzliches Erbrecht (Aufzählung abschliessend, Art. 460); Konkubinat bei
medizinischen Massnahmen (Art. 378 Abs. 1 Ziff. 4, Haushalt **und** Beistand); FAQ 1–4; TxG Art. 8 Abs. 1–4, 7;
VVK Art. 6 Abs. 1 Bst. i; BAG-Daten; Atlas-Zahlen (CH 15.13, ZG 7.44 tiefster, NE 27.21 höchster, UR fehlt).

**Falsch oder verschoben, korrigiert** (deckungsgleich mit der Rechtsprüfung): «kann ablehnen» bei Art. 366 →
Art. 360 Abs. 3, 363 Abs. 3; Art. 368 ist Pflicht der KESB und Antrag nur durch nahestehende Person; Art. 557 sagt
nicht «Kanton bestimmt», sondern Monatsfrist nach Einlieferung (Art. 556 Abs. 1); «kein Bundesgesetz zur Bestattung»
gestrichen.

**Ungenau, ergänzt:** Art. 363 Abs. 1 «nötigenfalls»; Art. 373 Abs. 1 «nahestehende Person», Ziff. 1–3; Kinder nur
mit regelmässigem Beistand (Art. 378 Abs. 1 Ziff. 5); Konkubinat medizinisch nur, wenn niemand aus Ziff. 1–3;
Psychiatrie: «urteilsunfähig» (Art. 380), «zu berücksichtigen» (Art. 433 Abs. 3), Behandlung ohne Zustimmung
(Art. 434); Irrtum «erbt der Staat» genauer (Art. 457–460, 462, 466); «ohne Trauschein» → «weder verheiratet noch
eingetragen», nur frei verfügbarer Teil bei Pflichtteilserben; TxG Art. 8 Abs. 2 und 3 genauer; Art. 368 Abs. 2
Beispiele.

**Nicht geprüft vom Fachprüfer, darum offen markiert:**
- Ob auch andere Beistandschaften als die umfassende die Errichtung eines Vorsorgeauftrags hindern. Die Rechtsprüfung
  sagt ja (Art. 394 Abs. 2, 396); der Fachprüfer hat das nicht nachgelesen. Im Text steht darum «im Zweifel bei der
  KESB nachfragen». **Vor dem Bau am Wortlaut klären.**
- Form des Erbvertrags (keine Aussage auf der Seite).
- Wo die Kantone die Eröffnungsbehörde bestimmen (Beleg weggelassen).

**Wahlweise, nicht übernommen** (beim Bau entscheiden): Art. 362 Abs. 3 (neuer Auftrag ersetzt den alten), Art. 366
Abs. 2, Art. 369 Abs. 2, Art. 370 verlangt keine Volljährigkeit (Unterschied zum Vorsorgeauftrag), Art. 472.

---

## Bau · 07.12.2026

**Bau-Ja:** Stebler Studios, 07.12.2026, «ja bitte baue» (Antwort auf die Erklärseiten-Matrix, weitergeleitet von der
Sitzung «Erklärseiten-Matrix»). Eigener Zweig ab `origin/main` (`claude/erklaerseite-vorsorgeauftrag`), nur Entwurfs-PR.

**Gebaut als Hintergrundseite** (wie `/todesfall/`, `/krankenkasse/`), nicht in `seiten-inhalt.mjs`: nur Deutsch, nummerierte
Quellen, `pruefenBis`. Grund: keine ungelesene Übersetzung von Vorsorge- und Erbrecht. Datei `scripts/seiten/vorsorgeauftrag.mjs`,
eigener Wächter `src/__tests__/vorsorgeauftragSeite.test.js`.

**Gemeinsame Dateien, je ein kleiner, angehängter Eintrag** (damit das Zusammenführen mit «Krank oder verunfallt», `/todesfall/`
#951 und `/drei-saeulen/` #953 leicht bleibt): `scripts/seiten/hintergrund.mjs`, `scripts/build-seiten.mjs`
(`WERKZEUG_IN_DER_APP`), `src/BetaGate.jsx`, `src/components/ErklaerseiteLink.jsx` (`ERKLAERSEITE.vorsorgeauftrag`,
`ZUM_VERSTEHEN.notfall` ohne Karte), `src/Vorsorgeauftrag.jsx` (Rückweg-Link in Schritt 1), Tests `appZurErklaerseite`,
`politsystemSeite`. Erwartbare Konflikte sind reine Listen-Ergänzungen (beide Einträge behalten).

**Fachfrage Beistandschaften, am Fedlex-Wortlaut geklärt:** ZGB Art. 360 Abs. 1 verlangt eine «handlungsfähige Person»;
handlungsunfähig sind nach Art. 17 Urteilsunfähige, Minderjährige und Personen unter umfassender Beistandschaft. Art. 393 Abs. 2
(Begleitbeistandschaft schränkt nicht ein), 394 Abs. 2 (kann einschränken), 396 Abs. 2 (schränkt von Gesetzes wegen ein). Für den
Vorsorgeauftrag bei teilweiser Einschränkung gibt es keine ausdrückliche Bestimmung. Die Seite sagt das so und verweist an die KESB.
Rechts- und Fachprüfung am fertigen Text bestätigen das als redlich.

### Prüfung am fertigen Text · 07.12.2026

- **link-checker:** 6 externe Links 200 (Fedlex-ELI per SPARQL zu SR 210, 810.21, 832.105), 6 App-Ziele in `VALID_VIEWS`,
  21 Anker, 12 interne Pfade. Kein Befund. Nachträglich ergänzt und geprüft: ZStGV `eli/cc/1999/490` (SPARQL zu SR 172.042.110, 200),
  BVG `eli/cc/1983/797_797_797`.
- **swiss-precision-pruefer:** kein Blocker. **Falsch, korrigiert:** (1/2) Eintragsgebühr Zivilstandsamt ist Bundestarif
  (ZStGV Art. 1 Abs. 2, Anhang 1 Ziff. 23), nicht kantonal; (3) Organspende: Entnahme auch mit Zustimmung der Angehörigen
  (TxG Art. 8 Abs. 3); (4) Erbfolge: neben den Grosseltern erbt kein Ehegatte, er erhält alles (ZGB Art. 462 Ziff. 3).
  **Ungenau, ergänzt:** Art. 380 (urteilsunfähig, psychiatrische Klinik), 369 Abs. 2 (nur bei Gefährdung), 372 Abs. 1 (dringliche
  Fälle), 378 Ziff. 5 (Nachkommen), 373 Ziff. 2 («nicht mehr gewahrt»), 381 Abs. 2 (oder Beistandschaft), 363 Abs. 2 Ziff. 2,
  506 (andere Form verhindert); BVG Art. 20a (Pensionskasse für Paare ohne Trauschein); «oft nach der Bestattung» → «kann».
- **rechts-pruefer:** dieselben zwei Muss-Befunde (Gebühr, Erbfolge), dazu umgesetzt: TxG Art. 8 Abs. 5 (eigener Wille geht vor),
  Art. 379 (dringliche Fälle), Widerruf der Patientenverfügung in derselben Form, «Rechenschaft» statt «Rechnungen», «nicht
  ausdrücklich», Art. 393 Abs. 2, Art. 370 Abs. 2 (natürliche Person), Art. 507 (Zeugen schreiben auf), Art. 512 (Erbvertrag
  beurkundet), Erbschaftssteuer als Verweis an die Steuerverwaltung, Bestattung ohne unbelegte Zuständigkeitsaussage, Vorbehalt
  nur noch für die KESB kantonal, Herausgeber Swisstransplant ohne Doppelung.
- **copy-pruefer:** umgesetzt: KESB beim ersten Vorkommen ausgeschrieben und erklärt, «urteilsunfähig», «öffentlich beurkundet»,
  «mutmasslicher Wille», «umfassende Beistandschaft», «fürsorgerische Unterbringung» erklärt; Vorspann ohne Angstton; «Gut zu
  wissen» statt «Wichtig»; Titel Teil 2 in Sie-Form; holprige Sätze in Teil 1, 2, 4, 5 geglättet; einheitlich «Organspende-Karte».
  Nicht übernommen: «Oft gedacht / Tatsächlich» statt «Irrtum / Richtig» (Hausstil wie `/todesfall/`, `/ergaenzungsleistungen/`).
- **a11y:** Agent vom Nutzer gestoppt; Kontraste selbst gerechnet (WCAG): `--heidel-text` hell 5,5 bis 6,7 : 1, dunkel 6,1 bis 7,0 : 1;
  `--heidel` (Linien) mindestens 3,9 : 1. Besteht AA.
- **Tests:** ganzer Lauf 638 Dateien, 10 828 Tests grün. Ein Ausreisser im ersten Lauf (`erinnerungImBeispiel`, Zeitüberschreitung
  unter Last) läuft einzeln und im zweiten Gesamtlauf durch.
- **Sicht im Browser:** `/vorsorgeauftrag/index.html` auf dem Dev-Server, keine Konsolenfehler.

**Nicht geprüft:** Säule 3a (darum nicht genannt), ob der Eintrag auf der Versichertenkarte heute praktisch angeboten wird.
**Offen nach dem Merge:** sobald `/todesfall/` (#951) auf main ist, in Teil 5 und 6 auf die Seite statt auf den App-Ablauf verlinken.
Kein Merge, kein Deploy: Stebler Studios.
