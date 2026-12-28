# EL-Stellen und Anmeldeformulare je Kanton — Belege

Stand der Erhebung: **21.12.2026**. Grundlage für `src/data/elStellen.js` und das
Vorbereitungsblatt EL (Punkt A, `docs/entscheide/weplus-luecken-2026-12.md`).

## Quellen

- **Verzeichnis der Stellen:** ahv-iv.ch, «Kantonale Stellen für Ergänzungsleistungen /
  Überbrückungsleistungen» (curl 200, gelesen 21.12.2026). Name und Telefon je Kanton von dort.
  Wortlaut der Einleitung: «Sie befinden sich in der Regel bei der kantonalen Ausgleichskasse des Wohnkantons.»
- **Merkblatt 5.02** «Ihr Recht auf Ergänzungsleistungen zur AHV und IV», Stand 1.1.2026,
  Ausgabe November 2025 (https://www.ahv-iv.ch/p/5.02.d), Abschnitt «Auf einen Blick»: «Ein Anspruch auf
  Ergänzungsleistungen entsteht mit der Einreichung des offiziellen Antragsformulars oder unter
  gewissen Voraussetzungen rückwirkend, wenn in den sechs Monaten vor dem Antrag ein Rentenentscheid
  eröffnet wurde.» Abschnitt «So kommen Sie zu Ihrem Recht»: «Die Zweigstelle Ihres Wohnortes hilft Ihnen beim Ausfüllen des
  EL-Anmeldeformulars.» Direkt darunter: Ausnahmen mit eigener Einreichungsstelle **BS, GE, ZH**
  (ZH: «Zusatzleistungsstelle der Wohnsitzgemeinde», eigene Ämter für die Städte Zürich und Winterthur).
- **Merkblatt 5.01**, Stand 1.1.2025, Ziffer 15: Anspruch bei der zuständigen EL-Stelle geltend
  machen, dort gibt es die amtlichen Formulare; einreichen können die Person, ihre Stellvertretung
  oder eine nahe verwandte Person.
- **Merkblatt 5.01**, Ziffer 20: «Das Gesuch um EL müssen Sie in der Regel bei der AHV-Zweigstelle am
  Wohnort einreichen.» (Ziffer 21 «Wo erhalte ich Auskunft?» betrifft die Auskunft, nicht die Einreichung.
  Bis zur Fachprüfung vom 21.12.2026 stand im Blatt für die meisten Kantone «bei der Stelle selbst»; das war
  falsch und ist korrigiert.)
- **Einreichungsort ausdrücklich im Formular** (Formulare heruntergeladen und gelesen 21.12.2026):
  - BE: «Bitte reichen Sie die vollständig ausgefüllte Anmeldung … bei der AHV-Zweigstelle Ihrer Wohnsitzgemeinde ein.»
  - BL: «… an die Gemeindeverwaltung / AHV-Zweigstelle Ihrer Einwohnergemeinde abzugeben. Senden Sie dieses Formular bitte nicht an die SVA Basel-Landschaft.»
  - GR: «Die Anmeldung ist bei der AHV-Zweigstelle der Wohnsitzgemeinde einzureichen.»
  - JU, VS: «Ce formulaire doit être présenté ou envoyé par courrier postal à l’agence AVS de votre commune de domicile».
  - LU: «Das Formular ist bei der AHV-Zweigstelle der Wohngemeinde einzureichen.»
  - SO: «Das Formular ist immer bei der AHV-Zweigstelle Ihrer Wohnsitzgemeinde oder der entsprechenden Sozialregion einzureichen.»
  - TG: «Die Anmeldung ist bei der AHV-Zweigstelle Ihrer Wohnsitzgemeinde einzureichen.»
  - TI: «La richiesta compilata va consegnata all’agenzia AVS del Comune di domicilio; la data di consegna sarà determinante per la decorrenza del diritto alle PC».
  - **Nachtrag 22.12.2026 (die übrigen 13 Kantone, Formulare und Seiten der Stellen gelesen):**
    - ZG, Seite der Ausgleichskasse: «Reichen Sie das ausgefüllte, unterzeichnete Formular zusammen mit allen
      Beilagen bei der AHV-Zweigstelle in Ihrer Wohngemeinde ein.» → `zweigstelle`
    - NE, Seite der Caisse AVS: «La demande doit être déposée formellement auprès de l'agence régionale AVS de
      son lieu de domicile à l'aide du formulaire officiel.»; Anleitung «Préparer votre demande»: «transmettez
      votre dossier à l'agence régionale AVS de votre domicile» → `agenceRegionale`
    - FR, Formular: «La formule de demande doit être complétée, signée et adressée, avec les justificatifs, à la
      Caisse de compensation, Case postale, 1762 Givisiez.» → bei der Stelle (`null`)
    - OW, Seite der Ausgleichskasse: «Reichen Sie uns das vollständig ausgefüllte und unterschriebene Formular
      per Post ein.» → `null`
    - SG, Formular 5010 (07.2026): «Dann senden Sie die Anmeldung für Ergänzungsleistungen an uns.» → `null`
    - SH, Seite der SVA: «… meldet sich direkt beim Sozialversicherungsamt Schaffhausen mit dem entsprechenden
      Formular an. Dieses kann auch bei der AHV-Zweigstelle der Wohngemeinde bezogen werden.» → `null`
    - UR, Formular (als Bild gelesen): «… können Sie bei der Sozialversicherungsstelle Uri Ergänzungsleistungen
      (EL) beantragen.», Anschrift an die Stelle → `null`
  - **Zweiter Nachtrag 22.12.2026 (die letzten 6):**
    - AG, Seite «Ergänzungsleistungen (EL) anmelden» der SVA (jaehrliche-el-0): «Die Anmeldung per Post ist
      weiterhin möglich. Diese reichen Sie bei der SVA-Gemeindezweigstelle Ihres Wohnortes ein.» (die Seite nennt
      auch eine digitale Anmeldung); Formular FOR_4004_11/2025 (EL-Anmeldung.pdf): «Bitte reichen Sie Ihre Anmeldung
      zusammen mit den benötigten Unterlagen auf Ihrer Gemeinde ein. Die Gemeinde wird die Anmeldung an SVA Aargau
      weiterleiten.» → `zweigstelle`. Die Seite ist seither als `seite` verlinkt (curl 200, Titel
      «Ergänzungsleistungen (EL) anmelden | SVA Aargau»).
    - AR, Online-Formular der SOVAR (finfo, Orbeon, per POST abgerufen): «Die Anmeldung ist bei der AHV-Zweigstelle
      der Wohnsitzgemeinde einzureichen.» → `zweigstelle` (verlinkt bleibt die Seite der SOVAR, s. finfo oben).
    - NW: Widerspruch. «EL-Bericht 2023» der Ausgleichskasse (datiert April 2024): «Die Anmeldung ist direkt an die
      Ausgleichskasse Nidwalden zu richten.» Das heute verlinkte Formular hat aber einen Teil 13 «Bericht der
      Gemeindezweigstelle» (Zweigstelle prüft Personalien, stempelt). → `regel`, bis die Kasse es klärt
      (Fachprüfung 22.12.2026).
    - SZ, aktuelles verlinktes Formular (Anmeldung_Ergaenzungsleistungen_SVA.pdf) an «SVA Schwyz, Postfach,
      6431 Schwyz» adressiert; den Satz zur Hilfe der AHV-Zweigstelle, den das ältere aksz.ch-Formular hatte, gibt
      es dort nicht mehr. Vollzugsverordnung SRSZ 362.211 § 26a Abs. 2 (Übergangsbestimmung zur Teilrevision vom
      10.12.2025, «in der Übergangszeit», ohne Enddatum): die Zweigstellen «nehmen die Anmeldungen zum Bezug von
      Ergänzungsleistungen entgegen» → `beides`, Text «geht an die Stelle oben. Zurzeit nimmt es auch die
      AHV-Zweigstelle … entgegen (Übergangsregel des Kantons)». Vor jedem Release nachlesen.
    - **Weiter offen, `einreichen: 'regel'`:** NW (Widerspruch, s. o.), AI (Formular ohne Satz zum Einreichungsort, Seite ebenso) und GL
      (Online-Formular, Seite, EG ELG und KELV GS VIII D/13/1 und /13/2 ohne Satz dazu). Dort zeigt das Blatt die
      Regel aus Merkblatt 5.01 und sagt, dass das Formular den Ort nennt.
- **VD:** Seite der Caisse cantonale vaudoise: «la demande … doit obligatoirement être déposée
  auprès de l'agence d'assurances sociales de votre région de domicile».
- **VS:** Formular der Caisse AVS du Valais, erste Seite: «Ce formulaire doit être présenté ou envoyé par
  courrier postal à l'agence AVS de votre commune de domicile».

## Belegliste (Grundlage für das Blatt)

Das Blatt nennt nur Belege, die in den folgenden amtlichen Listen vorkommen (alle in BE, JU und VD,
ausser «Aufenthaltsbewilligung»: BE und VD), zeigt sie je nach Lage (Lohn nur mit Lohn, Miete oder
Eigentum, Bewilligung nur ohne Schweizer Staatsangehörigkeit) und sagt dazu, dass das Formular des
Kantons massgebend ist. Entscheid zur Gestaltung: Stebler Studios, 21.12.2026, Variante 1 (Stelle in
Schritt 3, Kästchen nur bei den Belegen), nach Vorschau im echten Maloja (Beispiel Maria, 375 px,
hell und dunkel).

- BE, Anmeldeformular (akbern.ch/Htdocs/Files/v/5984.pdf): «Beizulegen >>» Rentenentscheid /
  aktuelle Gutschriftsanzeige; Lohnausweis Vorjahr und aktuelle Lohnabrechnung; Steuererklärung
  des Vorjahres, Zins-/Kapitalausweis aller Konti/Wertschriften; Policen mit Rückkaufswert;
  aktuelle Krankenkassen-Policen; Eigenmietwertblatt, Hypothekarzinsen; Aufenthaltsbewilligung.
- JU, «Liste des documents à joindre aux demandes officielles» (2026): extraits de compte,
  dépôts de titres, valeur de rachat assurances-vie, 2e/3e pilier; justificatifs rente AVS/AI et
  autres rentes; certificat de salaire; polices LAMal/LCA; bail à loyer et preuve de paiement;
  dernière décision de taxation; si propriétaire: estimation de l'immeuble, dette hypothécaire.
- VD, «Liste des justificatifs à préparer» (verlinkt auf der Seite der Caisse vaudoise).

## Messung der Links (curl, 21.12.2026)

Je Link: Status nach Weiterleitungen und Titel (HTML) bzw. PDF-Signatur und Grösse.
Gegenprobe mit erfundenem Pfad: sva-aargau.ch 404, akbern.ch 410, zh.ch 404,
**finfo.zas.admin.ch 200** (auch für ein erfundenes Formular) — darum sind die Online-Formulare
von AR, GL und ZG auf finfo **nicht** verlinkt, sondern die Formular-Seite der Stelle.

Nicht direkt verlinkt (Feld `formular: null`, das Blatt führt zur Seite und sagt «bei der Stelle
nachfragen»): AG (Formular erscheint nur per Skript), AI (Download-Link mit wechselndem Hash),
AR, GL, ZG (finfo, s. o.), NE (nur Anleitung gefunden), ZH Gemeinden und Stadt Zürich.

```
AG	seite	200 text/html; charset=utf-8	Anmeldung Ergänzungsleistungen | SVA Aargau
AI	seite	200 text/html; charset=UTF-8	Formulare Ergänzungsleistungen - Ausgleichskasse Appenzell Innerrhoden
AR	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen (EL)
AR	formular	200 text/html;charset=UTF-8	AHV-IV
BE	seite	200 text/html; charset=utf-8	Ergänzungsleistungen
BE	formular	200 application/pdf	PDF 112228
BL	seite	200 text/html; charset=utf-8	SVA Basel-Landschaft: Jährliche Ergänzungsleistungen (EL)
BL	formular	200 application/pdf	PDF 1107301
BS	seite	200 text/html;charset=utf-8	Ergänzungsleistungen beantragen | Kanton Basel-Stadt
BS	formular	200 text/html;charset=UTF-8	Kanton Basel-Stadt - Onlineformular ( asb_antrag_ergaenzungsleistung )
FR	seite	200 text/html; charset=utf-8	Prestations complémentaires
FR	formular	200 application/pdf	PDF 1639621
GE	seite	200 text/html; charset=utf-8	Prestations complémentaires AVS/AI | ge.ch
GE	formular	200 text/html; charset=utf-8	Formulaire de demande de prestations complémentaires AVS/AI | ge.ch
GL	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen (EL)
GL	formular	200 text/html;charset=UTF-8	AHV-IV
GR	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen EL - SVA Kanton Graubünden deutsch
GR	formular	200 application/pdf	PDF 1015724
JU	seite	200 text/html; charset=utf-8	Prestations complémentaires
JU	formular	200 application/pdf	PDF 933222
LU	seite	200 text/html; charset=utf-8	Ergänzungsleistungen (EL) | WAS Luzern
LU	formular	200 application/pdf	PDF 156553
NE	seite	200 text/html; charset=utf-8	Prestations complémentaires
NW	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen (EL)
NW	formular	200 application/pdf	PDF 144961
OW	seite	200 text/html; charset=UTF-8	Formulare Ergänzungsleistungen
OW	formular	200 application/pdf	PDF 302255
SG	seite	200 text/html; charset=utf-8	Formulare Ergänzungsleistungen (EL) – SVA St.Gallen
SG	formular	200 text/html; charset=utf-8	Anmeldung für Ergänzungsleistungen (EL) – SVA St.Gallen
SH	seite	200 text/html; charset=UTF-8	Anmeldung | SVA Schaffhausen
SH	formular	200 application/pdf	PDF 1202397
SO	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen (EL)
SO	formular	200 application/pdf	PDF 1075351
SZ	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen
SZ	formular	200 application/pdf	PDF 740810
TG	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen (EL) - Sozialversicherungszentrum Thurgau
TG	formular	200 application/pdf	PDF 552285
TI	seite	200 text/html; charset=utf-8	Prestazioni complementari - come fare richiesta - IAS (DSS) - Repubbli
TI	formular	200 application/pdf	PDF 943654
UR	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen
UR	formular	200 application/pdf	PDF 1952338
VD	seite	200 text/html; charset=utf-8	Prestations complémentaires
VD	formular	200 application/pdf	PDF 406736
VS	seite	200 text/html; charset=utf-8	Prestations complémentaires
VS	formular	200 application/pdf	PDF 491600
ZG	seite	200 text/html; charset=UTF-8	Ergänzungsleistungen (EL)
ZG	formular	200 text/html;charset=UTF-8	AHV-IV
ZH	seite	200 text/html;charset=utf-8	Ergänzungsleistungen zur AHV und IV | Kanton Zürich
ZHS	seite	200 text/html;charset=utf-8	Amt für Zusatzleistungen zur AHV/IV | Stadt Zürich
ZHW	seite	200 text/html;charset=utf-8	Zusatzleistungen zur AHV &#x2F; IV | Stadt Winterthur
ZHW	formular	200 application/pdf	PDF 2324539
GEGENPROBE
404 https://www.sva-aargau.ch/xyz-erfunden-404
410 https://www.akbern.ch/Htdocs/Files/v/99999999.pdf
404 https://www.zh.ch/de/erfunden-xyz.html
200 https://finfo.zas.admin.ch/ahv/jsp/front.jsp?app=AK-XX&form=EL-Erfunden
```

## Nachträge aus den Prüfungen (21.12.2026)

- **ZH genauer als das Merkblatt.** Seite des Kantons (zh.ch/de/soziales/ergaenzungsleistungen-ahv-iv.html):
  «Diese befindet sich im Kanton Zürich bei der Wohngemeinde oder der Sozialversicherungsanstalt des Kantons
  Zürich (SVA).» und «Im Kanton Zürich sind 40 Durchführungsstellen für den Vollzug der Zusatzleistungen
  verantwortlich.» Die Suche der Seite nennt je Gemeinde die Stelle. Das Blatt sagt darum «eine Stelle der
  Gemeinde oder die SVA Zürich» und verweist auf diese Seite.
- **Anspruchsbeginn in fr und it gelesen.** Mémento 5.02 f, S. 1: «ce droit prend naissance à la date de dépôt
  du formulaire officiel de demande voire, sous certaines conditions rétroactivement …». Promemoria 5.02 i,
  S. 1: «Il diritto a PC nasce al più presto alla data in cui è inoltrato il modulo di richiesta ufficiale …».
  Das Blatt sagt in allen Sprachen «ein allfälliger Anspruch … frühestens», damit es keine Zusage liest.
- **VD-Liste (Wortlaut, Auszug).** «Liste des justificatifs à préparer pour votre demande de prestations
  complémentaires AVS/AI»: Permis de séjour – Copie du permis; Déclaration d’impôt – Dernière déclaration
  complète; Décision de taxation – Dernière décision fiscale; Rente AVS/AI – Avis bancaire/postal de la rente
  mensuelle + décision; Rente LPP – Preuve de rente + décision; Revenu d’activité salariée – Certificat de
  salaire + fiches; Loyer – Contrat de bail + dernière facture …; Assurance-maladie – Police / attestation;
  Comptes bancaires/postaux – Relevés de tous vos comptes …; Titres – État au 31.12. …; Capital LPP –
  Attestation du capital …; Assurance-vie (3e pilier) – Contrat + valeur de rachat …; Biens immobiliers –
  Registre foncier + dernière estimation; Dettes hypothécaires – Relevé de dettes ….
- **Domains, die vom Verzeichnis abweichen.** Die Verzeichnis-Adressen leiten weiter (curl -L, 21.12.2026):
  sva-ag.ch → www.sva-aargau.ch, ksvafr.ch → www.ecasfr.ch, avs.vs.ch → www.avsvalais.ch. BS: Die Seite
  verlinkt von bs.ch auf das Online-Formular des Kantons bei ktbs.jaxforms.com (Titel «Kanton Basel-Stadt –
  Onlineformular»); verlinkt ist es, weil bs.ch selbst dorthin führt.
- **Offen:** Die rätoromanischen Texte sind provisorisch (Marke in rm.js) und brauchen eine Gegenlese. Bei
  blockiertem Druckfenster legt `openPrintWindow` das Blatt als HTML-Datei in die Downloads (bestehendes
  Verhalten aller Druckblätter, nicht Teil dieses Auftrags).

## Abschluss 22.12.2026 (Fachprüfung der Nachträge)

- Hinweis `zweigstelle` sagt «so steht es in den Unterlagen der Stelle» (vorher «im Formular des Kantons»; bei ZG
  stammt der Beleg von der Seite, nicht vom Formular).
- Neuer Hinweis `direkt` für Kantone, bei denen das Formular an die Stelle selbst geht (BS, GE, Städte Zürich und
  Winterthur, FR, OW, SG, SH, UR). Vorher stand dort nichts.
- NE: Originalname «Agence régionale AVS» statt einer eigenen Übersetzung.
- Band «Druck als Datei»: «wurde als Datei gespeichert, meist im Ordner Downloads» statt «liegt bei Ihren
  Downloads»; die Blob-Adresse wird erst nach 30 s freigegeben. Nicht getestet: der Rückfall in Safari/iOS und in
  der Capacitor-App.
- Stand je Kanton jetzt: Stelle selbst 7 (BS, GE, FR, OW, SG, SH, UR) und die Städte Zürich und Winterthur · AHV-Zweigstelle 12
  (AG, AR, BE, BL, GR, JU, LU, SO, TG, TI, VS, ZG) · VD Agence · NE Agence régionale · ZH Gemeinde oder SVA ·
  SZ beides (Übergangsregel) · Regel aus Merkblatt 5.01: AI, GL, NW.
