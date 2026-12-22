# Erklärseite Vorsorge · Konzept (Entwurf, nicht gebaut)

*Angelegt 30.11.2026, Sitzung «erklaer-vorsorge». Kandidat 2 aus «Wo etwas fehlt»
(`docs/entscheide/app-ueberblick-2026-11.md`): «Vorsorge: die drei Säulen», 26 Verweise im Code,
spiegelt den Vorsorge-Rechner (`view: 'vorsorge'`, `src/VorsorgeRechner.jsx`).*

**Status: Konzept. Gebaut wird erst nach ausdrücklichem Ja von Stebler Studios.**
Fachprüfung und Link-Prüfung am 30.11.2026 eingearbeitet (Ergebnis ganz unten).

---

## 0 · Vorfrage: Was deckt `/ahv-pensionierung/` schon ab?

Gelesen: `public/ahv-pensionierung/index.html`, Quelle `scripts/seiten-inhalt.mjs` ab Zeile 961.

| Thema | auf `/ahv-pensionierung/` | Tiefe |
|---|---|---|
| Drei Säulen im Überblick (BV Art. 111–113) | Teil 1 | ein Absatz je Säule |
| AHV: Beitragsjahre, Lücken, IK-Auszug, Nachzahlen | Teil 2 | ausführlich |
| AHV anmelden, Referenzalter, 13. Rente | Teil 3 | ausführlich |
| AHV Vorbezug und Aufschub | Teil 4 | ausführlich |
| EL, Hilflosenentschädigung, Prämienverbilligung | Teil 5 | kurz, mit Verweis |
| Pensionskasse: Rente oder Kapital, ein Viertel, Zustimmung | Teil 5 | **ein Absatz** |
| Säule 3a | Teil 1 | **ein Satz** (Abzug, nur mit Erwerbseinkommen) |
| Pensionskasse: wer drin ist, Vorsorgeausweis, Stellenwechsel, Freizügigkeit, vergessene Guthaben, Einkauf, Wohneigentum, Scheidung, Wegzug | — | **fehlt** |
| Säule 3a: wer, Höchstbetrag (Struktur), Nachzahlen seit 2025, Bezug, Vorbezugsgründe | — | **fehlt** |
| Steuern auf Vorsorge-Kapital (gesondert besteuert) | — | **fehlt** |

**Befund:** Die erste Säule ist da, und zwar gründlich. Eine Seite «die drei Säulen» würde die AHV-Teile
zur Hälfte wiederholen. Es fehlen die zweite und die dritte Säule, und genau die rechnet der
Vorsorge-Rechner (Reiter «Pensionskasse» und «Zukunft», «Steuer beim Kapitalbezug», «3a auf mehrere
Konten verteilen»).

**Vorschlag: eine neue Seite nur für die zweite und dritte Säule, keine Ergänzung der AHV-Seite.**
Begründung:

1. **Andere Leserschaft, anderer Zeitpunkt.** Die AHV-Seite ist für die Jahre vor der Pensionierung
   geschrieben (anmelden, Vorbezug, Aufschub). Fragen zur Pensionskasse und zur 3a kommen ein ganzes
   Erwerbsleben lang: Stellenwechsel, Teilzeit, Arbeitslosigkeit, Wohnungskauf, Scheidung, Wegzug.
2. **Länge.** Die AHV-Seite hat fünf Teile und fünf Fragen. Sechs weitere Teile würden sie mehr als doppelt
   so lang machen; wer nur die AHV-Anmeldung sucht, scrollt dann durch Freizügigkeit und 3a.
3. **Spiegelung.** Die App hat zwei Seiten: den Ablauf `pensionierung` (zeigt schon auf die AHV-Seite)
   und das Werkzeug `vorsorge` (zeigt heute auf **keine** Erklärseite). Eine Seite je App-Seite hält
   die Zuordnung in `ErklaerseiteLink.jsx` eindeutig.
4. **Die AHV-Seite bleibt, wie sie ist**, bis auf zwei Querverweise (siehe f).

Arbeitstitel: **«Pensionskasse und Säule 3a — eine Orientierung»**.
Adresse (Vorschlag, offen): `/pensionskasse-saeule-3a/`. Bewusst nicht `/vorsorge/`: in der App heisst
auch der Vorsorgeauftrag «Vorsorge» (Gesundheit), das Wort allein ist doppeldeutig.

---

## a · Wer liest die Seite, und welche eine Frage beantwortet sie?

**Wer:** Angestellte zwischen etwa 25 und 60, die einen Vorsorgeausweis bekommen und ihn nicht
verstehen; wer die Stelle wechselt, arbeitslos wird, Teilzeit oder mehrere Stellen hat, sich selbständig
macht, eine Wohnung kaufen will, sich trennt oder wegzieht. Nicht: Fachleute, Anlageberatung.

**Die eine Frage:**
> **«Was ist mit meinem Geld in der Pensionskasse und in der Säule 3a, und was muss ich selbst tun,
> damit nichts verloren geht?»**

Die Seite erklärt die **Struktur** und die **Wendepunkte**, an denen man selbst handeln muss. Sie nennt
wie alle Erklärseiten **keine Beträge, Sätze oder Einkommensgrenzen** (Regel in `seiten-inhalt.mjs`,
Zeile 16); Altersgrenzen und Fristen nur, wo das Bundesrecht sie für alle gleich festlegt. Die Zahlen
stehen im Vorsorge-Rechner.

---

## b · Gliederung

Form wie die bestehenden Seiten im `SEITEN`-Format (`scripts/seiten-inhalt.mjs`): Einleitung,
nummerierte Teile mit Merkliste oben, Absatz, «Ausführlich lesen», Querverweis; dann Häufige Fragen,
Werbekarte mit «Beispiel ansehen», Quellen und Rechner, Weiterlesen. Alle Artikel unten sind am
30.11.2026 am Fedlex-Wortlaut geprüft, ausser wo «aus Wissen» steht.

**Einleitung.** Neben der AHV gibt es zwei weitere Säulen: die Pensionskasse und die Säule 3a. Bei beiden
sammelt sich über die Jahre Geld an, das Ihnen gehört. Es geht nicht von selbst verloren, aber es kann
liegen bleiben oder vergessen werden. Orientierung, keine Rechts- oder Finanzberatung.

**1 · Drei Säulen, eine Aufgabe** (kurz; die Einzelheiten zur AHV stehen auf der AHV-Seite)
- Merkliste: AHV — Existenzbedarf (BV Art. 112 Abs. 2 Bst. b) · Pensionskasse — zusammen mit der AHV
  die gewohnte Lebenshaltung (BV Art. 113 Abs. 2 Bst. a) · Säule 3a — freiwillige Selbstvorsorge, vom
  Bund über die Steuern gefördert (BV Art. 111 Abs. 4).
- → Querverweis `/ahv-pensionierung/`.

**2 · Wer in der Pensionskasse ist, und was der Vorsorgeausweis sagt**
- Obligatorisch versichert sind Angestellte, deren Lohn bei einer Arbeitgeberin oder einem Arbeitgeber
  über der **Eintrittsschwelle** liegt (BVG Art. 2 Abs. 1, Art. 7). *Nicht «Mindestlohn» schreiben:
  das Wort ist in Maloja für den kantonalen Mindestlohn besetzt.* Für Tod und Invalidität ab dem
  1. Januar nach dem 17. Geburtstag, fürs Alter ab dem 1. Januar nach dem 24. Geburtstag
  (BVG Art. 7 Abs. 1).
- Ausnahmen, etwa kurze befristete Stellen oder ein Nebenerwerb neben einer versicherten Haupttätigkeit
  (BVV 2 Art. 1j, gestützt auf BVG Art. 2 Abs. 4).
- Versichert ist nicht der ganze Lohn, sondern der «koordinierte Lohn» (BVG Art. 8). Viele Kassen
  versichern mehr, als das Gesetz verlangt; was gilt, steht im Reglement.
- Wer bei mehreren Arbeitgebenden je unter der Schwelle verdient, kann sich unter Umständen freiwillig
  versichern (BVG Art. 46). Selbständige sind nicht obligatorisch versichert, können sich aber freiwillig
  anschliessen (BVG Art. 4, 44).
- Die Kasse muss jährlich informieren, unter anderem über Leistungsansprüche, koordinierten Lohn,
  Beitragssatz und Altersguthaben (BVG Art. 86b Abs. 1 Bst. a). In der Praxis heisst das Blatt
  «Vorsorgeausweis» (das Wort steht nicht im Gesetz).
- Merkliste «Auf dem Vorsorgeausweis»: Altersguthaben · versicherter Lohn · Leistungen bei Invalidität
  und Tod · oft auch der mögliche Einkauf.

**3 · Stelle gewechselt, verloren oder aufgegeben: das Geld zieht mit**
- Beim Austritt erhalten Sie eine Austrittsleistung (FZG Art. 2 Abs. 1). Treten Sie in eine neue Kasse
  ein, wird sie dorthin überwiesen (FZG Art. 3 Abs. 1).
- **Das müssen Sie tun:** Gibt es keine neue Kasse, sagen Sie der alten, wohin das Geld soll:
  Freizügigkeitskonto oder -police (FZG Art. 4 Abs. 1). Ohne Meldung überweist die Kasse es frühestens
  sechs Monate, spätestens zwei Jahre nach dem Austritt an die Auffangeinrichtung (FZG Art. 4 Abs. 2).
  Treten Sie später in eine neue Kasse ein, müssen Sie Ihre Freizügigkeitsgelder selbst dorthin
  überweisen lassen (FZG Art. 4 Abs. 2bis).
- Bei Arbeitslosigkeit mit Taggeld sind Tod und Invalidität über die Auffangeinrichtung versichert
  (BVG Art. 2 Abs. 3, Art. 60 Abs. 2 Bst. e; SR 837.174 Art. 1 Abs. 1). Fürs Alter wird in dieser Zeit
  nichts gutgeschrieben; das bisherige Guthaben liegt verzinst auf dem Freizügigkeitskonto. Die
  Altersvorsorge lässt sich freiwillig weiterführen (BVG Art. 47 Abs. 1).
- Wer nach dem 58. Geburtstag von der Arbeitgeberin oder dem Arbeitgeber gekündigt wird, kann bei der
  bisherigen Kasse versichert bleiben; das Reglement kann das schon ab 55 erlauben (BVG Art. 47a
  Abs. 1 und 7).
- Vergessene Guthaben findet die **Zentralstelle 2. Säule**, angesiedelt beim Sicherheitsfonds BVG
  (FZG Art. 24a, 24c–24f; Art. 24b ist aufgehoben; Auskunft an Versicherte Art. 24d Abs. 4;
  BVG Art. 56 Abs. 1 Bst. f).
- → Querverweis `/arbeitslosigkeit/`.

**4 · Einkaufen und Wohneigentum**
- Fehlt Ihnen etwas zu den vollen reglementarischen Leistungen, können Sie sich einkaufen
  (BVG Art. 79b Abs. 1; FZG Art. 9 Abs. 2). Einkäufe sind vom steuerbaren Einkommen abziehbar
  (DBG Art. 33 Abs. 1 Bst. d; StHG Art. 9 Abs. 2 Bst. d).
- Was eingekauft wurde, darf in den nächsten drei Jahren nicht als Kapital bezogen werden
  (BVG Art. 79b Abs. 3 Satz 1).
- Für selbst bewohntes Wohneigentum können Sie Geld aus der Pensionskasse verpfänden oder vorbeziehen
  (BVG Art. 30b, 30c), vorbeziehen bis drei Jahre vor dem Anspruch auf Altersleistungen
  (BVG Art. 30c Abs. 1) und höchstens alle fünf Jahre (WEFV Art. 5 Abs. 3). Bei Verheirateten und in
  eingetragener Partnerschaft braucht es die schriftliche Zustimmung (BVG Art. 30c Abs. 5).
- Der Vorbezug verkleinert die späteren Leistungen und wird besteuert; die Kasse muss darauf hinweisen
  (WEFV Art. 11 Bst. b–d). Sie bietet eine Zusatzversicherung an oder vermittelt eine (BVG Art. 30c
  Abs. 4); die Kosten tragen Sie (WEFV Art. 17).
- Ein Vorbezug muss zurückgezahlt werden, bevor wieder freiwillig eingekauft werden kann
  (BVG Art. 79b Abs. 3 Satz 2). Ausnahmen: wenn die Rückzahlung nicht mehr zulässig ist und das
  Reglement es erlaubt (BVV 2 Art. 60d), und der Wiedereinkauf nach einer Scheidung (BVG Art. 79b Abs. 4).

**5 · Die Säule 3a: wer darf, und wann kommt man an das Geld**
- Einzahlen können Angestellte und Selbständige mit Erwerbseinkommen (BVV 3 Art. 7 Abs. 1). Wer eine
  Pensionskasse hat, darf weniger einzahlen als wer keine hat (Bst. a und b). Die Höchstbeträge hängen
  am oberen BVG-Grenzbetrag und ändern mit ihm (BVV 3 Art. 7 Abs. 1, BVG Art. 8 Abs. 1). Einzahlen
  geht bis höchstens fünf Jahre nach dem Referenzalter, solange man erwerbstätig ist
  (BVV 3 Art. 7 Abs. 3). Beträge: BSV, Link unter Quellen.
- Seit 2025 lassen sich fehlende Einzahlungen nachholen: für bis zu zehn Jahre zurück, nur wenn im
  laufenden Jahr der volle Betrag eingezahlt ist, auf schriftliches Gesuch, und nicht mehr nach einem
  Bezug (BVV 3 Art. 7a Abs. 1 Bst. a und c, Abs. 4; Art. 7b). Nachholen lassen sich nur Lücken ab 2025
  (Übergangsbestimmung zur Änderung vom 6. November 2024, AS 2024 622).
- Das Geld wird frühestens fünf Jahre vor dem Referenzalter ausbezahlt, spätestens beim Referenzalter,
  oder bis fünf Jahre später, wer weiter erwerbstätig ist (BVV 3 Art. 3 Abs. 1).
- Früher nur aus bestimmten Gründen (BVV 3 Art. 3 Abs. 2 und 3, Art. 3a Abs. 1 Bst. a):
  - ganze Invalidenrente der IV, wenn das Invaliditätsrisiko nicht versichert ist (Abs. 2 Bst. a);
  - Wechsel zu einer andersartigen selbständigen Tätigkeit (Abs. 2 Bst. c);
  - die Gründe der Barauszahlung nach FZG Art. 5: Schweiz endgültig verlassen, selbständig werden,
    sehr kleines Guthaben (Abs. 2 Bst. d);
  - Wohneigentum, auch die Rückzahlung einer Hypothek (Abs. 3);
  - Übertragen in die Pensionskasse für einen Einkauf (Art. 3a Abs. 1 Bst. a; nicht mehr Art. 3 Abs. 2
    Bst. b, der ist seit 1.1.2021 aufgehoben).
- Einzahlungen sind vom steuerbaren Einkommen abziehbar (DBG Art. 33 Abs. 1 Bst. e; StHG Art. 9 Abs. 2
  Bst. e).

**6 · Rente oder Kapital, und was die Steuer daraus macht**
- Renten aus Pensionskasse und 3a sind Einkommen und werden mit dem übrigen Einkommen besteuert
  (DBG Art. 22 Abs. 1).
- Kapital wird gesondert besteuert, für das Jahr der Auszahlung, beim Bund zu einem Fünftel des Tarifs
  (DBG Art. 38 Abs. 1, 1bis, 2). Auch die Kantone besteuern es für sich allein, mit einer vollen
  Jahressteuer; wie hoch, regelt jeder Kanton selbst (StHG Art. 11 Abs. 3).
- Bei der Pensionskasse kann man einen Viertel des Altersguthabens als Kapital verlangen (BVG Art. 37
  Abs. 2); das Reglement kann eine Frist setzen, bis wann man das anmelden muss (Art. 37 Abs. 4 Bst. b).
  Kapital lässt sich in höchstens drei Schritten beziehen (BVG Art. 13a Abs. 2). Zustimmung bei
  Verheirateten: Art. 37a, steht schon auf der AHV-Seite.
- Vorbezug der PK-Altersleistung: gesetzlich ab 63, Aufschub bis 70 (BVG Art. 13 Abs. 2); das Reglement
  kann einen Bezug ab 58 vorsehen (BVV 2 Art. 1i). Nur ein Satz, falls die AHV-Seite es nicht abdeckt.
- Freizügigkeitsgeld wird frühestens fünf Jahre vor dem Referenzalter ausbezahlt (FZV Art. 16 Abs. 1).
- → Querverweis `/ahv-pensionierung/`, `/steuern/`.

**Häufige Fragen** (fünf, wie auf den anderen Seiten)
1. *Wie finde ich vergessenes Geld aus einer früheren Pensionskasse?* — Anfrage bei der Zentralstelle
   2. Säule (Sicherheitsfonds BVG), FZG Art. 24d Abs. 4. **Nichts zu den Kosten sagen:** weder Gesetz
   noch Website nennen sie (Fachprüfung 30.11.2026).
2. *Ich bin selbständig. Habe ich eine Pensionskasse?* — nicht obligatorisch, freiwillig möglich
   (BVG Art. 4, 44); in der Säule 3a gilt dann die höhere Grenze (BVV 3 Art. 7 Abs. 1 Bst. b).
3. *Was passiert bei einer Scheidung mit der Pensionskasse?* — Ausgeglichen wird, was während der Ehe bis
   zur Einleitung des Scheidungsverfahrens angespart wurde, grundsätzlich hälftig, auch
   Wohneigentums-Vorbezüge (ZGB Art. 122, 123 Abs. 1); Ausnahmen und Abweichungen ZGB Art. 123 Abs. 2,
   124b. Die Säule 3a gehört ins Güterrecht, nicht in den Vorsorgeausgleich (BVV 3 Art. 4 Abs. 3).
4. *Ich ziehe ins Ausland. Kann ich das Geld mitnehmen?* — Barauszahlung bei endgültigem Verlassen
   der Schweiz (FZG Art. 5 Abs. 1 Bst. a), bei Verheirateten mit Zustimmung (FZG Art. 5 Abs. 2). In einen
   EU- oder EFTA-Staat, wo man weiter obligatorisch versichert ist, bleibt das BVG-Altersguthaben
   gesperrt; für Liechtenstein genügt der Wohnsitz (FZG Art. 25f). Säule 3a: BVV 3 Art. 3 Abs. 2 Bst. d
   mit FZG Art. 5 Abs. 1 Bst. a. Quellensteuer auf Auszahlungen ins Ausland (DBG Art. 96 ff.): aus
   Wissen, vor dem Bau prüfen.
5. *Was geschieht mit dem Geld, wenn ich sterbe?* — Pensionskasse: Leistungen an Hinterlassene
   (BVG Art. 18–22), Lebenspartner:innen nur, wenn das Reglement es vorsieht (BVG Art. 20a Abs. 1
   Bst. a). Säule 3a: eine gesetzliche Reihenfolge der Begünstigten, die man in Grenzen anpassen kann
   (BVV 3 Art. 2). **Ab 1.6.2027 neuer Art. 2 Abs. 2** (AS 2026 325, mehr Spielraum); die Seite muss beim
   Bau auf diese Fassung vorbereitet sein.

**Werbekarte:** «Mit Ihren Angaben lässt sich das in der App durchrechnen.» → `/app/?beispiel#/vorsorge`.

**Quellen und Rechner:** siehe c. **Weiterlesen:** AHV und Pensionierung · Steuern ·
Arbeitslosigkeit · Ergänzungsleistungen · Kantonsatlas · Rechtliches.

---

## c · Quellen

Rechtsnormen aus Fedlex, deutsche Fassung. Link-Prüfung 30.11.2026 (link-checker):
`www.fedlex.admin.ch` lässt sich mit curl **nicht** gegenprüfen (rendert clientseitig, erfundene
Adressen liefern auch 200). Geprüft wurde deshalb über `fedlex.data.admin.ch` (echte ELI 303 und
Metadaten mit Kurztitel und SR-Nummer, erfundene ELI 404). Für die Seite gilt die Schreibweise mit
Artikelanker `…/de#art_N`, wie sonst im Repo.

| Kurz | Erlass / Stelle | Artikel | Link | Prüfung |
|---|---|---|---|---|
| BV | Bundesverfassung, SR 101 | Art. 111 Abs. 4, 112 Abs. 2 Bst. b, 113 Abs. 2 Bst. a | https://www.fedlex.admin.ch/eli/cc/1999/404/de | ok (SR 101 über fdx) |
| BVG | SR 831.40 | Art. 2, 4, 7, 8, 13, 13a, 18–22, 20a, 30b, 30c, 37, 37a, 44, 46, 47, 47a, 56, 60, 79b, 86b | https://www.fedlex.admin.ch/eli/cc/1983/797_797_797/de | ok (SR 831.40) |
| BVV 2 | SR 831.441.1 | Art. 1i, 1j, 60d | https://www.fedlex.admin.ch/eli/cc/1984/543_543_543/de | **beim Bau messen** |
| FZG | SR 831.42 | Art. 2, 3, 4, 5, 9, 24a–24f, 25f | https://www.fedlex.admin.ch/eli/cc/1994/2386_2386_2386/de | ok (SR 831.42) |
| FZV | SR 831.425 | Art. 16 | (Adresse beim Bau messen) | offen |
| WEFV | SR 831.411 | Art. 5, 11, 17 | (Adresse beim Bau messen) | offen |
| SR 837.174 | Verordnung über die obligatorische berufliche Vorsorge von arbeitslosen Personen | Art. 1 | (Adresse beim Bau messen) | offen |
| BVV 3 | SR 831.461.3 | Art. 2, 3, 3a, 4, 7, 7a, 7b | https://www.fedlex.admin.ch/eli/cc/1985/1778_1778_1778/de | ok (SR 831.461.3) |
| DBG | SR 642.11 | Art. 22, 33 Abs. 1 Bst. d und e, 38 | https://www.fedlex.admin.ch/eli/cc/1991/1184_1184_1184/de | ok (SR 642.11) |
| StHG | SR 642.14 | Art. 9 Abs. 2 Bst. d und e, 11 Abs. 3 | https://www.fedlex.admin.ch/eli/cc/1991/1256_1256_1256/de | ok (SR 642.14) |
| ZGB | SR 210 | Art. 122, 123, 124b | https://www.fedlex.admin.ch/eli/cc/24/233_245_233/de | ok (SR 210) |
| BSV | «Berufliche Vorsorge (BVG) und 3. Säule – Übersicht» | Übersicht | https://www.bsv.admin.ch/de/bvg-3-saeule | ok: 200, Gegenprobe 404 |
| BSV | «Die dritte Säule» | 3a, Höchstbeträge im FAQ-Teil | https://www.bsv.admin.ch/de/die-dritte-saeule | ok: 200, Gegenprobe 404 |
| BSV FAQ | «Welche Beiträge kann ich in die Säule 3a einzahlen?» | Höchstbeträge | https://faq.bsv.admin.ch/de/3-saeule/welche-beitraege-kann-ich-die-saeule-3a-einzahlen | ok: 200, Gegenprobe 404 |
| Zentralstelle 2. Säule | Sicherheitsfonds BVG, «Suche nach Guthaben» | vergessene Guthaben | https://sfbvg.ch/aufgaben/suche-nach-guthaben | ok: 200, Gegenprobe 404 (`zentralstelle.ch` leitet auf sfbvg.ch um) |
| Auffangeinrichtung | Stiftung Auffangeinrichtung BVG | Freizügigkeit, Arbeitslose | https://aeis.ch/ | ok: 200, Gegenprobe 404 |

🛑 **Nie `chaeis.net` verwenden:** Die Domain liefert heute eine Casino-Werbeseite, nicht die
Auffangeinrichtung (link-checker, 30.11.2026). Die richtige Adresse ist `aeis.ch`.

Für die Höchstbeträge der 3a fand der link-checker **keine eigene Tabellen-Seite** von BSV oder ESTV;
die BSV-Seite und die FAQ nennen sie im Text. Wie bei den anderen Seiten wird ch.ch nicht verlinkt.

---

## d · Knöpfe in die App und was in `ErklaerseiteLink.jsx` dazukäme

**Von der Seite in die App**
- «Beispiel ansehen» → Werkzeug `vorsorge`: in `scripts/build-seiten.mjs`, `WERKZEUG_IN_DER_APP`,
  eine Zeile `'pensionskasse-saeule-3a': 'vorsorge'`. `vorsorge` steht schon in `SANDBOX_VIEWS`
  (`src/main.jsx:679`), das Beispiel funktioniert also ohne Zugangscode.

**Von der App zur Seite** (nur beschrieben, diese Datei fasst diese Sitzung nicht an):

```js
// ERKLAERSEITE: Vorsorge-Rechner → neue Seite (heute fehlt dort jeder Eintrag)
vorsorge: '/pensionskasse-saeule-3a/',

// ZUM_VERSTEHEN.versicherungen.seiten: fünfter Eintrag
['/pensionskasse-saeule-3a/', 'Pensionskasse und Säule 3a'],

// MEHR_DAZU: am passenden Schritt der Abläufe
vorsorge: ['/pensionskasse-saeule-3a/', 'Pensionskasse und Säule 3a'],

// KANTONSKARTE und VERSTEHEN: erst, wenn eine Vorsorge-Karte mit amtlicher Quelle gebaut ist (siehe e)
```

Abläufe, an denen `MehrDazu seite="vorsorge"` passt (Schrittitel aus `src/i18n/de.js`):
- Pensionierung, Schritt 2 «Pensionskasse: Rente oder Kapital» und Schritt 3 «Säule 3a beziehen»
- Stelle verloren, Schritt 3 «AHV-Beiträge und Pensionskasse — Lücken vermeiden»
- Wegzug, Schritt 4 «Pensionskasse und Säule 3a»
- Selbständigkeit, Schritt 4 «Versicherungen & Vorsorge»
- Trennung (Vorsorgeausgleich), sofern dort ein Schritt dazu steht (beim Bau nachsehen)

Weitere Stellen, die beim Bau mitlaufen und mit anderen Erklärseiten-Sitzungen kollidieren können:
`scripts/seiten-inhalt.mjs` (`SEITEN`, `QUELLEN`), `scripts/seiten/{fr,it,en,rm}.mjs`,
`public/sitemap.xml`, `src/BetaGate.jsx` (`ERKLAERSEITEN`), die Wächter-Tests
(`oeffentlicheSeiten.test.js`, `appZurErklaerseite.test.js`, `erklaerseiteZumWerkzeug.test.js`).
**Darum: nacheinander bauen, nicht parallel.**

---

## e · Karten im Kantonsatlas

Heute im Bereich Versicherungen: Prämie Erwachsene · Prämienlast nach Verbilligung · EL zur AHV (drei).
Das Ziel «mindestens drei» ist erfüllt; für Vorsorge gibt es noch **keine** Karte. Geprüfte Kandidaten:

| Karte (Arbeitstitel) | Amtliche Datenquelle | Befund 30.11.2026 |
|---|---|---|
| Steuer auf Vorsorgekapital, je Kantonshauptort | ESTV, «Steuerbelastung in den Kantonshauptorten» (https://www.estv.admin.ch/de/steuerbelastung-in-den-kantonshauptorten, 200, Gegenprobe 404) | **keine Quelle gefunden.** Die Tabelle 2021 (XLSX) hat keine Kapitalleistungen aus Vorsorge; die PDFs sind nicht durchsucht. Ein ESTV-Bericht zur Interpellation 25.3376 Walti behandelt Kapital gegen Rente, ob kantonal, ist nicht gelesen. |
| AHV-Altersrenten nach Wohnkanton, Vorbezug und Aufschub | BSV, AHV-Statistik (https://www.bsv.admin.ch/de/statistik-ahv, 200, Gegenprobe 404) | **keine Quelle gefunden.** Die geöffnete Tabelle kennt nur Schweiz und Ausland; das PDF 2025 ist nicht gelesen. |
| Kapital statt Rente bei Neupensionierten | BFS, Neurentenstatistik (https://statistik.admin.ch/de/daten-statistiken-verstehen/erhebungen/nrs, 200, Gegenprobe 404) | **keine Quelle gefunden** für eine Aufteilung nach Kanton. Die Erhebung kennt Kapitalbezüge 2. Säule und 3a seit 2015, nach Kanton ist nichts belegt. |

**Folge:** Heute kann keine Vorsorge-Karte gebaut werden. Bevor eine dazukommt, müssten jemand die
ESTV-PDFs und das BSV-PDF öffnen oder bei den Stellen nachfragen.

Achtung: Der Vorsorge-Rechner rechnet die kantonale Kapitalsteuer heute mit Effektivsätzen von
**finpension** (`src/data/kapitalbezugSteuer.js`, Zeile 24), also keiner amtlichen Quelle. Eine
Atlas-Karte darf darauf nicht aufbauen.

---

## f · Überschneidungen mit bestehenden Seiten

| Seite | Was sich überschneidet | Umgang |
|---|---|---|
| `/ahv-pensionierung/` Teil 1 | drei Säulen | neue Seite Teil 1 kurz, verweist dorthin |
| `/ahv-pensionierung/` Teil 5 | Rente oder Kapital, ein Viertel, Zustimmung | neue Seite Teil 6 kurz und mit Verweis; Steuer, Frist, Schritte kommen neu dazu |
| `/steuern/` | Abzüge, Kapitalsteuer | beim Bau prüfen, was dort steht; Querverweis statt Wiederholung |
| `/arbeitslosigkeit/` | Pensionskasse bei Arbeitslosigkeit | Querverweis |
| Erklärseiten anderer Sitzungen: «Familie und Geld» (Trennung), «Aufenthalt … Wegzug», «Todesfall» | Vorsorgeausgleich, Barauszahlung bei Wegzug, Hinterlassene | dort nur verweisen; die Regel steht einmal, hier |

**Zwei kleine Ergänzungen der AHV-Seite** (nur mit Ja): in Teil 1 und Teil 5 je ein Querverweis
«→ Pensionskasse und Säule 3a», und dieselbe Seite unter «Weiterlesen».

---

## g · Offene Fragen an Stebler Studios

1. ~~**Neue Seite oder Ergänzung?** Vorschlag: neue Seite nur für die zweite und dritte Säule (Gründe in 0).~~
   **Entschieden, Stebler Studios 30.11.2026** (Auswahl «Ja, neue Seite»): neue Seite für die zweite und
   dritte Säule; die AHV-Seite bekommt nur die Querverweise aus f. Gebaut ist damit noch nichts.
2. ~~**Titel und Adresse:** «Pensionskasse und Säule 3a» unter `/pensionskasse-saeule-3a/`? Oder doch
   «Vorsorge: die drei Säulen»?~~ **Entschieden 30.11.2026** (Rückfrage «alle drei Säulen zusammen
   oder?», dann Auswahl «Die drei Säulen»): Titel **«Vorsorge: die drei Säulen»**, Adresse
   **`/drei-saeulen/`**. Die Seite zeigt alle drei Säulen; die AHV kurz mit Verweis auf
   `/ahv-pensionierung/`, Pensionskasse und 3a ausführlich. Alle Nennungen von `/pensionskasse-saeule-3a/`
   oben gelten damit als `/drei-saeulen/`.
3. ~~**Sprachen:**~~ **Entschieden 30.11.2026:** zuerst nur Deutsch.
4. **Karten:** Heute gibt es keine amtliche, nach Kanton aufgeteilte Quelle für eine Vorsorge-Karte.
   Sollen die ESTV-, BSV- und BFS-Unterlagen noch genauer gesucht oder die Stellen angefragt werden?
   Oder bleibt Vorsorge vorerst ohne Karte?
5. **Kapitalsteuer im Rechner:** Soll die finpension-Quelle ersetzt werden, sobald es eine amtliche gibt?
   Das wäre eine eigene Aufgabe, nicht Teil dieser Seite.
6. ~~**Reihenfolge beim Bau:**~~ **Entschieden 30.11.2026:** jetzt bauen, in dieser Sitzung, auf dem
   Zweig `claude/erklaer-vorsorge-c94e62`. Die anderen Sitzungen ändern dieselben gemeinsamen Dateien
   danach; beim Zusammenführen auf Konflikte achten.

---

## Prüfungen · 30.11.2026

**Fachprüfung (swiss-precision-pruefer), am Fedlex-Wortlaut der heute geltenden Fassungen**
(BVG 1.1.2025, FZG 1.1.2024, BVV 3 1.1.2025, DBG 2.9.2026, StHG 1.1.2025, ZGB 1.7.2026,
SR 837.174 1.1.2024, WEFV 1.10.2017, BVV 2 1.8.2026, FZV 1.8.2026, BV 3.3.2024; dazu BVG ab 1.1.2027 und
BVV 3 ab 1.6.2027): **3 Blocker, 9 «sollte», 7 «kann». Alle in Teil b oben eingearbeitet.**
- Blocker 1: 3a beim Wegzug ist BVV 3 Art. 3 Abs. 2 **Bst. d** (mit FZG Art. 5), nicht Bst. c. Behoben.
- Blocker 2: Vorbezugsgründe der 3a falsch: Einkauf läuft über Art. 3a (Art. 3 Abs. 2 Bst. b aufgehoben
  seit 1.1.2021); IV-Rente nur, wenn das Risiko nicht versichert ist; Selbständigkeit über Bst. d. Behoben.
- Blocker 3: «Zentralstelle-Anfrage kostenlos» nicht belegbar. Gestrichen.
- Wichtigste «sollte»: «AHV-pflichtig» steht nicht in BVV 3 Art. 7 Abs. 1; die Grenze 2025 fürs
  Nachholen steht in der Übergangsbestimmung, nicht in Art. 7a; StHG Art. 11 Abs. 3 sagt nichts über
  einen «eigenen Tarif»; Hinweispflicht beim Wohneigentum steht in WEFV Art. 11; «Alterssparen ruht»
  war irreführend; BVG Art. 47a (ab 58 weiterversichert) und FZG Art. 4 Abs. 2bis (Freizügigkeitsgeld
  selbst melden) fehlten; BVV 3 Art. 2 hat ab 1.6.2027 eine neue Fassung. Alles behoben.
- Nebenbefund für die App, nicht diese Seite: Fedlex führt neue BVG-Grenzbeträge ab 1.1.2027
  (AS 2026 547); damit ändern auch die 3a-Höchstbeträge. Der Vorsorge-Rechner braucht die Werte 2027.

**Link-Prüfung (link-checker):** 7 Fedlex-Erlasse über `fedlex.data.admin.ch` bestätigt; BSV (2 Seiten,
1 FAQ), Zentralstelle (sfbvg.ch), Auffangeinrichtung (aeis.ch), ESTV, BSV-Statistik und BFS-NRS je
200 mit Gegenprobe 404. Nicht gemessen: BVV 2, FZV, WEFV, SR 837.174 (beim Bau). Nebenbefunde:
`chaeis.net` ist eine Spam-Domain; die Repo-Adresse in `src/data/saeule3a.js:25` (BSV-FAQ) leitet um
und sollte auf `…/de/3-saeule/…` nachgeführt werden; alte `www.bfs.admin.ch/bfs/de/home/…`-Pfade
liefern teils 404.

**Noch nicht gelaufen:** Rechtsprüfung (`rechts-pruefer`), Sprach- und Barrierefreiheitsprüfung. Die
kommen mit dem Bau.

*Hinweis: Den gemeinsamen Notizordner der zehn Sitzungen (`~/Library/Application Support/…`) konnte
diese Sitzung nicht lesen; ein Hook sperrt `~/Library`.*

---

## Bau · 07.12.2026

Gebaut als Erklärseite im `SEITEN`-Format: `scripts/seiten-inhalt.mjs`, `pfad: 'drei-saeulen'`, Ausgabe
`public/drei-saeulen/index.html`. Sechs Teile, fünf Fragen, vier Quellen (`bsvBvg`, `bsvSaeule3a`,
`zentralstelle2Saeule`, `auffangeinrichtung`).

**«Zuerst nur Deutsch» praktisch:** Erklärseiten müssen in allen fünf Sprachen dieselben Seiten haben
(`erklaerseitenSprachen.test.js`). Wie die Seite «Krank oder verunfallt» (Zweig
`claude/erklaer-krank-unfall-743847`) gibt es darum fr/it/en/rm als **Entwürfe**: sichtbar markiert,
`noindex`, nicht in der Sitemap, Deutsch gilt. Gegengelesen und indexiert ist nur Deutsch.

**Verknüpfungen:** `WERKZEUG_IN_DER_APP['drei-saeulen'] = 'vorsorge'` (build-seiten.mjs);
`ERKLAERSEITE.vorsorge`, `ZUM_VERSTEHEN.versicherungen` (fünfte Seite), `MEHR_DAZU.vorsorge`
(ErklaerseiteLink.jsx); `MehrDazu` am Schritt 2 des Ablaufs Pensionierung; Beta-Tor (`ERKLAERSEITEN`);
Startseite (Zum Nachlesen, Fussliste); AHV-Seite Teil 1 und Teil 5 mit Weg «→ Die drei Säulen».
Keine Atlas-Karte (keine amtliche Quelle je Kanton, siehe e).

**Fachprüfung der fertigen Seite (swiss-precision-pruefer, 07.12.2026, am Fedlex-Wortlaut):**
2 Blocker, 11 «sollte», 11 «kann». Eingearbeitet:
- B1: «ohne Pensionskasse mehr in die 3a» gilt nicht immer (Grenze ist ein Teil des Erwerbseinkommens,
  BVV 3 Art. 7 Abs. 1 Bst. b); Teil 5 und FAQ Selbständige korrigiert.
- B2: Nachholen ist nur nach Bezug der **Altersleistung** ausgeschlossen, nicht nach jedem Bezug
  (BVV 3 Art. 7a Abs. 4); Bedingung «Jahre mit Erwerbseinkommen» ergänzt.
- S1–S11: Merklisten präzisiert (Anspruch auf Altersleistungen, neue Pensionskasse statt neue Stelle,
  Freizügigkeitspolice, frühestens/spätestens), Schwelle bei Arbeitslosen, BVG Art. 44 wörtlich,
  Scheidung (Freizügigkeit, ZGB Art. 124/124a), Wegzug (Liechtenstein, Mindestteil, Zustimmung 3a),
  FZG Art. 9 Abs. 2 als Grundlage des Einkaufs, Rückzahlung WEF als Voraussetzung, Übergangsbestimmung
  genannt, eingetragene Partnerschaft bei BVG Art. 37a.
- Kann: K1–K8, K10, K11 eingearbeitet. **K9 offen** für Stebler Studios: Sind Brüche wie «ein Viertel»
  (BVG Art. 37) und «ein Fünftel des Tarifs» (DBG Art. 38) mit der Zahlen-Regel vereinbar? Die AHV-Seite
  nennt «einen Viertel» schon. Dazu: Der Kopf von `seiten-inhalt.mjs` sagt «KEINE FRISTEN», die
  Bundesrecht-Seiten nennen aber Fristen; der Kopf sollte nachgeführt werden (nicht in dieser Sitzung).
- Offen, nicht am Wortlaut geklärt: ob FZG Art. 25f auch die 3a erfasst. Die Seite behauptet es nicht.

**Sprachprüfung (copy-pruefer, 07.12.2026):** keine Blocker; Altersangaben ausgeschrieben, Fachwörter mit
Halbsatz erklärt (Existenzbedarf, koordinierter Lohn, Austrittsleistung, Freizügigkeitskonto,
Auffangeinrichtung, Referenzalter), Titel Teil 3, 4 und 6 klarer, Bandwurmsätze geteilt.

**Nicht gelaufen:** Rechtsprüfung (`rechts-pruefer`) und Barrierefreiheit (`a11y-pruefer`). Die
Übersetzungsentwürfe sind nicht fachlich geprüft.

**Rechtsprüfung (rechts-pruefer, 07.12.2026):** 1 Blocker, 4 «sollte», 4 «kann».
- Blocker: erzeugtes HTML war älter als die Quelle; neu gebaut.
- Sprachumschalter zeigte auf fehlende fr/it/en/rm-Seiten: mit den Übersetzungsentwürfen behoben.
- Eingearbeitet: «Geld, das Ihnen gehört / geht nicht verloren» ersetzt durch «Anspruch, kann liegen
  bleiben»; «Lassen Sie sich früh beraten» ersetzt durch Pensionskasse und kantonale Steuerverwaltung;
  «Es lohnt sich …» neutral; Zentralstelle verwaltet selbst kein Geld; Auffangeinrichtung mit Namen
  statt unbelegtem «vom Gesetz vorgesehene Stiftung».
- **Offen:** Das Prüfdatum «November 2026» gilt global für alle deutschen Seiten (`seiten-sprachen.mjs`);
  diese Seite wurde im Dezember geprüft. Ein Prüfdatum je Seite gibt es nicht. Entscheid Stebler Studios.
- **Offen:** Auf der AHV-Seite steht derselbe Satz «Lassen Sie sich früh beraten» (Teil 5); sinnvoll,
  ihn dort gleich zu ändern (eigene kleine Aufgabe).
- Fedlex-Links in der Quellenliste: wie bei der AHV-Seite keine; später möglich.

## Nachtrag · 07.12.2026 (auf Bitte der Sitzung «Erklärseiten-Matrix»)

**Barrierefreiheit (a11y-pruefer, am fertigen HTML):** keine Blocker. IDs eindeutig, Überschriften ohne
Sprung, Wege-Links und Landmarks unterscheidbar, Tippflächen und `lang` wie auf der AHV-Seite.
- Eingearbeitet: die Gründe für einen frühen 3a-Bezug stehen jetzt als «Erstens … Sechstens», damit
  «Schweiz verlassen» und «selbständig werden» nicht als eine Bedingung gelesen werden. (Eine echte
  Liste geht nicht: Absätze werden als `<p>` ausgegeben, und die Zahl der Absätze muss in allen Sprachen
  gleich bleiben.)
- Nicht geändert, als Hinweis für die gemeinsame Seitenhülle (`build-seiten.mjs`, alle Seiten):
  `overflow-wrap:break-word; hyphens:auto` für Absätze (lange Wörter wie «Freizügigkeitseinrichtungen» bei
  320 px knapp); unterscheidbare Beschriftung der Aufklapper «Ausführlich lesen»; Kürzel wie BVG/FZG
  ohne Erklärung (auf allen Bundesrecht-Seiten gleich).
- Absätze mit 85 bis 90 Wörtern bleiben vorerst; Teilen ginge nur mit gleicher Absatzzahl in allen Sprachen.

**AHV-Seite angeglichen (Befund Rechtsprüfung):** Teil 5 sagt statt «Lassen Sie sich früh beraten» jetzt
«Fragen Sie früh bei Ihrer Pensionskasse nach; zur Steuer gibt die Steuerverwaltung Ihres Kantons
Auskunft.» Die fr/it/en/rm-Entwürfe der AHV-Seite und der neuen Seite tragen diese und die anderen
späten Änderungen noch nicht (Entwürfe, ungeprüft).

## Entscheide Stebler Studios · 08.12.2026 (Auswahl-Dialog)

- **Brüche (K9):** «Ja, stehen lassen». Feste Brüche aus einem Bundesgesetz («einen Viertel», «ein Fünftel
  des Tarifs») bleiben ausgeschrieben stehen. Festgehalten im Kopf von `scripts/seiten-inhalt.mjs`, dort
  auch die Klarstellung zu Fristen auf Bundesrecht-Seiten.
- **Prüfdatum:** «Ein Datum je Seite». Jede Erklärseite soll ein eigenes Prüfdatum tragen können; ohne
  Eintrag gilt das gemeinsame. **Noch nicht umgesetzt:** eigener Schritt nach PR #953, weil er den
  gemeinsamen Generator (`build-seiten.mjs`) und die Tests aller Seiten betrifft. Die Vorsorge-Seite
  bekommt dann «Dezember 2026».

## Nachtrag · 21.12.2026 · Übersetzungen nachgeführt

Die fr/it/en/rm-Entwürfe tragen jetzt die späten deutschen Änderungen (Rechts- und Barrierefreiheits-Prüfung
vom 07.12.):
- Einleitung: «Geld, auf das Sie Anspruch haben» statt «Geld, das Ihnen gehört / geht nicht verloren».
- Vorsorgeausweis: was darauf steht, statt «lohnt sich, jedes Jahr hineinzuschauen».
- Auffangeinrichtung mit Namen statt «vom Gesetz vorgesehene Stiftung» (fr/it amtliche Namen; rm mit dem
  deutschen Namen, weil es keinen amtlichen rätoromanischen gibt).
- Säule 3a, früher Bezug: «Erstens … Sechstens» wie im Deutschen.
- Rente oder Kapital und AHV-Seite Teil 5: Pensionskasse und kantonale Steuerverwaltung statt «Lassen Sie
  sich früh beraten».
- Häufige Frage 1: «Die Zentralstelle selbst verwaltet kein Geld» ergänzt.
- Kurzbeschreibung: «wann Sie an das Geld kommen» gestrichen, wie im Deutschen.

Weiterhin Entwürfe ohne menschliche Gegenlesung (`freigegeben: false`, noindex). Tests: 637 Dateien grün.
