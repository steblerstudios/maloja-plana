# Maloja Plana — Brand Guidelines

**Stand:** Juni 2026, **Logo und Farben nachgeführt 24.09.2026** (Markenpaket 1.0) · **Firma:** Stebler Studios (Basel)

Das **eine** kanonische Marken-Referenz-Dokument. Es bündelt Farbe, Typografie, Logo,
Bildsprache, Stimme und Design-Tokens an einem Ort. Die Detail-Dokumente bleiben als
Tiefen-Quellen bestehen — diese Seite ist der Einstieg und zeigt auf sie.

| Bereich | Tiefen-Quelle |
|---------|---------------|
| Markenentscheidungen (Herleitung, Verworfenes) | [`brand-identity.md`](brand-identity.md) |
| Vollständige Icon-Liste + Status | [`icon-dictionary.md`](icon-dictionary.md) |
| **Logo seit 24.09.2026** (Bildmarke, Varianten, Herkunft) | [`markenpaket-2026-09/`](markenpaket-2026-09/README.md) · Code: [`MarkenLogo.jsx`](../../src/components/MarkenLogo.jsx) |
| *Abgelöst:* Signet-Konzept, Gipfel-«M» | [`logo-brief.md`](logo-brief.md) · [`wordmark.svg`](wordmark.svg) · [`app-icon.svg`](app-icon.svg) |
| Implementierte Tokens (Code) | [`../../src/config/tokens.js`](../../src/config/tokens.js) · [`tokens.css`](../../src/tokens.css) |
| Stimme / Schreib-Philosophie | `maloja-writing-language` (Sprach-Doku) |

---

## 1. Markenkern

Maloja Plana ist ein **ruhiger Ort** für Menschen, die in der Schweiz ankommen oder leben —
oft gestresst, aus verschiedensten Kulturen. Die Marke **beruhigt, orientiert und übersetzt
würdevoll**. Sie verkauft nicht, motiviert nicht, gamifiziert nicht. Jede gestalterische
Entscheidung wird an einer Frage gemessen:

> **«Erzeugt das Ruhe und Orientierung — oder Aktivierung und Druck?»**

---

## 2. Farbe — Palette «Granit»

Kulturell neutral, warm-neutraler Unterton, beruhigend, zeitlos. Funktioniert in Light + Dark
gleich gut.

*Abgeglichen am 24.09.2026 mit dem Code (`DARK_PALETTE` / `LIGHT_PALETTE` in
[`constants.js`](../../src/config/constants.js)). Bis dahin stand hier «Dark `#24262A`» und nur
ein Sage-Wert — das war der **Text** im Hellmodus bzw. nur der Hellmodus.*

| Rolle | Hell | Dunkel | Einsatz |
|-------|------|--------|---------|
| Hintergrund | `#F2F2F0` | `#22211F` | Seite (warmer Stein / Anthrazit) |
| Surface | `#FAFAF8` | `#2B2A26` | Cards, erhöhte Flächen |
| Text | `#24262A` | `#E6E3DC` | Fliesstext (dunkel: Warmweiss) |
| **Gold / Sand** | `#C4A06A` | `#C4A06A` | **Handeln** — Hauptknopf (gefüllt, Schrift `onSand`), Nebenknopf und Links (Rand/Schrift `sandDeep`), gewählte Option, Fokusring; Berg in der Bildmarke |
| **Sage** | `#5A7868` | `#7E9F8C` | **Gut, erledigt** — gespeichert, im Rahmen, Anspruch möglich, «sicher» |
| Salbei der Marke | — | `#8FB0A0` | Bildmarke (Weg/Haus), im Code `sageDeep` |
| Sky | `#6E90B0` | `#6E90B0` | **Informieren** — Hinweise und Fristen (Text: `skyDeep`) |
| Rose | `#B87070` | `#B87070` | **Warnen** — überfällig, Fehler, Gefahr-Knopf mit rotem Rand (Text: `roseDeep`) |

> **Farbrollen seit Fassung 9** (Stebler Studios, 05.11.2026, Variante B «Ja, so», nach
> Vergleich in Hell und Dunkel). Bis dahin stand hier Sage als Farbe für Buttons und Links,
> Gold als Akzent; der Code folgte dem nie ganz (`PrimaryButton` war seit 07.07. Sand).
> Gemessen: Sand hebt sich im Dunkeln stark ab (5.9:1 zur Fläche), im Hellen schwach
> (2.2:1), die Schrift darauf trägt 6.15:1. Knopfarten: Hauptknopf gefüllt (einer je Seite),
> Nebenknopf leer mit Rand, Gefahr mit rotem Rand, Link unterstrichen.
> In Diagrammen bleibt Gold «die finanziell engere Seite» (`farb-und-daten-system.md`).

Die Lese-Varianten für Text (`…Deep`) und die Farbenblind-Palette stehen mit Kontrastwerten
in `constants.js` — dort ist die Quelle, hier nur die Übersicht.

**Prinzip:** Grün (Sage) ist universell positiv + reduziert Stress; Gold = Wert/Qualität in
jeder Kultur; der warme Unterton verhindert «kalte Behörde». Kein Farbton schliesst eine Kultur
aus. Kontrast-Paare müssen WCAG AA erfüllen (Light **und** Dark). Herleitung + verworfene
Paletten: [`brand-identity.md` §1](brand-identity.md).

**Links im Text sind unterstrichen, nie nur farbig** (WCAG 1.4.1, 05.11.2026). Eine Linkfarbe
bräuchte 3:1 gegen den umgebenden Text; `skyDeep` hat gegen Fliesstext nur 2.68:1 (hell) und
1.94:1 (dunkel). Darum: dünne Unterstreichung (1px, Abstand 2px) im Ruhezustand, beim Überfahren
2px, die Farbe wechselt nicht. Ohne Unterstreichung nur, wo die Form den Link trägt: Knopf,
Wortmarke, Listen und Inhaltsverzeichnisse, in denen jeder Eintrag ein Link ist. Wächter:
`src/__tests__/seitenStilA11y.test.js` (Erlaubnisliste).

---

## 3. Typografie

Drei Schriften, je ein klarer Job. Alle frei lizenziert + lokal als WOFF2 gehostet (keine
externen Requests → passt zur Privacy-/Local-First-Architektur).

| Rolle | Schrift | Warum |
|-------|---------|-------|
| **Body, Navigation, Formulare, alles Funktionale** | **Lexend** | Auf Leseflüssigkeit getuned; ermüdet am wenigsten — wichtig, weil viele in einer Fremdsprache unter Stress lesen. |
| **Editoriale Headlines** | **Hanken Grotesk** | Schweizer Grotesk-Tradition, zeitlos, neutral. Headline-Kontrast kommt aus Rolle + Gewicht (Hanken 600/700), nicht aus Serif-vs-Sans. |
| **Accessibility-Toggle** (anklickbar) | **Atkinson Hyperlegible** | Braille Institute; maximale Buchstaben-Eindeutigkeit (b/d/p/q, I/l/1) für Sehbehinderte + Legastheniker. |

**Logo-Schrift:** Der Schriftzug im Logo ist **Ubuntu (laut Markenbuch Regular/Medium), in Pfade umgewandelt** —
ein Bild, keine Web-Schrift. Die App lädt Ubuntu nicht (Entscheid 24.09.2026: Lexend bleibt
die Leseschrift, das Logo kommt fertig aus dem Markenpaket).

**Type-Scale** (`tokens.js`, px): `xs 13 · sm 15 · body 16 · lg 19 · xl 23 · 2xl 28 · 3xl 36`.
**Gewichte:** `normal 400 · medium 500 · semi 600 · bold 700`.
**Zeilenhöhen:** `tight 1.2 · normal 1.5 · relaxed 1.7`.

> Verworfen: Inter/Jakarta/Instrument (zu «Startup») · Playfair (zu theatralisch) · Lora
> (packte nie ganz) · OpenDyslexic (kaum belegte Wirkung, zerstört die ruhige Ästhetik —
> echte Hebel sind Sans-serif, mehr Abstand, Off-White-BG, Grössen-Toggle).

---

## 4. Logo

**Seit 24.09.2026: Markenpaket 1.0 — «Ein Weg durch die Berge».** Bildmarke aus Haus/M
(Salbei), Berg (Sand) und dem Weg dazwischen, darunter das P; dazu der Schriftzug «Maloja
Plana». Vektor-Adaption des bestätigten Konzepts V3, keine pixelgenaue Nachzeichnung.
Herkunft, Dateien und Prüfung: [`markenpaket-2026-09/README.md`](markenpaket-2026-09/README.md).

| Fassung | Einsatz | Wo |
|---|---|---|
| **Horizontal** (Standard) | Kopfzeile, Sperrbildschirm, Beta-Tor, Onboarding | `MarkenLogo.jsx` — **die eine Quelle in der App** |
| Zentriert | Titel, Deckblätter | Paket `logo/logo-zentriert-*` |
| Bildmarke allein | App-Icon, Profilbild | `public/app-icon.svg`, `icon-*.png` |
| Favicon (vereinfacht) | Browser-Tab 16/32 px | `public/favicon.svg` |

**Farbe nach Fläche:** auf **dunkler** Fläche Salbei `#8FB0A0` + Sand `#C4A870`, Schrift
Warmweiss `#E6E3DC`; auf **heller** Fläche **einfarbig Anthrazit** `#22211F` (Salbei hätte auf
`#F2F2F0` nur rund 2:1). Entscheidend ist die Fläche, nicht der eingestellte Modus — das
Beta-Tor ist immer hell.

**Regeln (Markenbuch):** Schutzraum = ¼ der sichtbaren Symbolhöhe · horizontales Logo nicht
unter **180 px** (Druck 40 mm), Symbol nicht unter 32 px (9 mm) · keine Verzerrung, keine
Effekte, keine Umfärbung ausserhalb der Varianten · Bildmarke und Schriftzug **nicht neu
anordnen**, nur die gelieferten Fassungen · Titelcase «Maloja Plana», nie Versalien, nie kursiv.

> **Abgelöst am 24.09.2026, als Beleg stehengelassen:** Wortmarke in Hanken Grotesk mit einem
> gezeichneten Gipfel-«M» (Polyline, Goldpunkt am rechten Gipfel), «Plana» in Gold; App-Icon
> und Favicon = das Gipfel-«M» allein. Auch das Signet-Konzept «Ordner + Berg + Pass» aus
> [`logo-brief.md`](logo-brief.md) ist damit abgelöst. Dateien: [`wordmark.svg`](wordmark.svg), [`app-icon.svg`](app-icon.svg).

**Claim:** «Ihr Leben. Ihre Übersicht.» (Du-Fassung: «Dein Leben. Deine Übersicht.») ·
optional «by Stebler Studios». Funktionale Unterzeile (Marketing): «Verstehen, was zusteht.
Ordnen, was ansteht.»

> **Offen (24.09.2026):** Das Markenpaket führt «Verstehen, was zusteht. Ordnen, was ansteht.»
> als *den* Claim (Link-Vorschau, Social-Vorlagen) und schlägt «Ein Schritt. Mehr Überblick.»
> als Leitidee vor. Welcher Satz der Claim ist, ist noch nicht entschieden.

---

## 5. Bildsprache / Icons

**Prinzip:** Jedes Icon ist eine bewusste **Schweizer Metapher** für *eine* Funktion. Eine
Funktion = ein Icon (keine Doppelungen), Stil = detaillierte Piktogramme, Farben aus Granit.

Beispiele (Stand 08.11.2026, Bauplan B1–B5c): Übersicht = **Feldstecher** · Menü = **Sackmesser** ·
«Was steht mir zu?» = **Wegweiser** · Erinnerungen = **Kuhglocke** · Frist = **Kalender mit Sanduhr** ·
Finanzen = **Fünfliber** · Versicherungen = **Schild mit Edelweiss-Stern** · Behörden = **Helvetia** ·
Gesundheit = **Arztkoffer**, Notfall = **Herz mit Puls** (kein Kreuz, nie Rega-Logo).
⟨bis 06./07.11.2026: Übersicht = Sackmesser, Frist = Mondaine-Bahnhofsuhr, Behörden = Bundeshaus,
Notfall = Rettungskreuz⟩

**Seit November 2026 mit System:** jede Seite trägt **Leitform + Abzeichen** — Leitform = das Kapitel,
Zeichen im Abzeichen = was passiert, Farbe = wer mitspielt (anderer Lebensbereich, Geld = Gold, sonst
leer). Unter 20 px das einfache Zeichen. Helle Details sind ausgestanzt, nie weiss gemalt. Das kleine
Kalender-Zeichen (Sanduhr blau, ! rot) und das grosse **Kalenderblatt** unten in §7 sprechen dieselbe
Farbsprache: Sky = Frist, Rose = vorbei/überfällig. **Auf getönten Kacheln** steht das Zeichen im selben
Farbton, nur so viel tiefer, dass es gegen die Kachel 3:1 erreicht (09.11.2026); die Kachel selbst bleibt.
Regeln und Quellen: [`ICON_KONVENTION.md`](../ICON_KONVENTION.md).

Vollständige Tabelle inkl. Status (✓/🔄/➕/⚠️) und Code-Keys:
[`icon-dictionary.md`](icon-dictionary.md). Offen u.a.: Export-Metapher, Vorsorge-Metapher,
Organspende-vs-Notfall-Abgrenzung. *(08.11.2026: Export, Vorsorge und Organspende sind entschieden — siehe Wörterbuch, Nachtrag 08.11.)*

---

## 6. Stimme & Tonalität

**Haltung:** Maloja spricht wie ein ruhiger Ort — **beruhigen, orientieren, würdevoll erklären,
menschlich übersetzen.** NICHT verkaufen, motivieren, gamifizieren, optimieren, dramatisieren.
Kein Startup-/SaaS-/Behördenton.

### Anrede — selbst wählbar, Standard «Sie» · **umgesetzt**

Die Nutzer:in entscheidet selbst, ob sie geduzt oder gesiezt wird (= «der Mensch hat die
Kontrolle», wie beim Lesbarkeits-Toggle). Texte werden grundsätzlich in der formellen Form
geschrieben; die informelle ist die **gespiegelte** Fassung. Nur Strings mit *direkter Anrede*
brauchen zwei Varianten (`{ sie, du }`) — Labels/Substantive/Buttons bleiben gleich. Technik:
`createT(translations, lang, anrede)`, Setting `or5_anrede: 'sie' | 'du'` (Default `'sie'`).

| Sprache | Formell (Default) | Informell | Toggle aktiv |
|---------|-------------------|-----------|:---:|
| **DE** | Sie | du (klein, seit Fassung 9) | ✅ |
| **IT** | Lei | tu | ✅ |
| **RM** | Vus | ti | ✅ ⚠️ |
| **FR** | vous | — | nur vous |
| **EN** | you | — (keine T-V-Distinktion) | — |

> ⚠️ **RM** ist inhaltlich vollständig auf `{ sie: Vus, du: ti }` (inkl. Klitiken At/Ta/T' →
> As), braucht aber **muttersprachliche Review vor Deploy** (2.-Pers.-Plural-Verbformen).
> **FR** ist konsistent vous (Mix-Bug behoben); ein voller tu-Toggle ist bewusst offen, weil
> der Marken-Default ohnehin formell ist. Details: Memory `anrede-feature`.

**Standard «Sie», weil:** (1) **Würde** — die Zielgruppe wird im Behördenalltag oft
bevormundend geduzt; «Sie» behandelt sie als kompetente Erwachsene. (2) **Interkulturell
sicher** — Formalität = Respekt in vielen Kulturen. (3) passt zur bestehenden Stimme.
«Sie» ist nicht kalt — Wärme kommt aus den Wörtern, nicht aus dem Duzen.

### Statt … lieber … (laut → ruhig)

| Situation | Statt | Lieber |
|-----------|-------|--------|
| Fehler | «Ungültig! Pflichtfeld fehlt» | «kann später ergänzt werden» |
| Fortschritt | «Erst 40% — weiter so!» | «nimmt langsam Form an» |
| Budget | «Zu hohe Ausgaben!» | «ein möglicher Richtwert» |
| Vorsorge | «Jetzt dringend absichern!» | «ruhig für später hinterlegt» |
| Amtsdeutsch | «gemäss Art. 3 KVG…» | «Was das für Sie heisst:» |

### Begriffe

**Immer Schweizer Begriffe:** AHV · BVG · Krankenkasse · Franchise · Prämienverbilligung ·
Aufenthaltsbewilligung · Betreibungsregisterauszug · Ergänzungsleistungen (EL). Nie deutsche/
US-Begriffe oder falsche Amtsübersetzungen.

**Sprachreihenfolge:** DE (Leitsprache, definiert den Ton) → EN (grösste Reichweite) → FR → IT
→ RM. Strategisch geplant für den Asyl-Fokus: Tigrinya, Albanisch, Arabisch (RTL) — native
Namen bereits in `main.jsx` erfasst, Aktivierung erst mit verifizierter Übersetzung.

---

## 7. Design-Tokens (Referenz)

Quelle der Wahrheit: [`src/config/tokens.js`](../../src/config/tokens.js) (JS-Spiegel von
`tokens.css`). React nutzt Inline-Styles, daher importieren Komponenten diese Konstanten.

- **Spacing** (4px-Grid): `2xs 2 · xs 4 · sm 8 · ms 12 · md 16 · lg 24 · xl 32 · 2xl 48 · 3xl 64`
  *(`ms 12` seit 06.11.2026 — war der häufigste Festwert und fehlte in der Skala.)*
- **Radius:** `hair 2 · xs 4 · sm 6 · md 12 · lg 20 · xl 28 · full 9999` *(seit 21.12.2026 «Ecken B», vorher md 10 · lg 16 · xl 24; dazu die kontinuierliche Ecke, siehe §9 «Farbe, Ecken, Bewegung»)*, **nach Rolle** (Regel C
  unten): `hair` feine Balken · `xs` Knöpfe in dichten Tabellen · `sm` kleine Elemente ohne
  Bedienhöhe · `md` Felder, Knöpfe (`KNOPF_RADIUS`), Symbolkacheln · `lg` Karten · `xl` Blätter · `full` Marken,
  Pillen, Kreise. *(Bis 06.11.2026 war `sm` der Normalfall für alles — überholt.)*
- **Shadow** (subtil): `sm` bis `xl` mit `rgba(0,0,0,0.06…0.12)`
- **Motion:** Easing `cubic-bezier(0.4,0,0.2,1)` · Feder `feder` (seit 21.12.2026, Erscheinen und Nachgeben der
  Kacheln) · Dauer `fast 150 · normal 250 · slow 400 · cinematic 600` (ms) · Staffel 60 ms
- **Font-Stack:** Body `'Lexend', sans-serif` · Display `'Hanken Grotesk', sans-serif`

### 7a. Verhältnisse — woher die Werte kommen

Die Werte oben sind nicht Geschmack und nicht von anderen Produkten abgeschaut, sondern folgen
sechs Regeln. Ein neuer Wert, der keiner Regel folgt, kommt nicht in den Code. *(06.11.2026)*

| | Regel | Für Maloja heisst das |
|---|---|---|
| **A** | **Nähe** — was zusammengehört, steht enger; innen immer weniger Luft als aussen | Beschriftung → Feld `sm 8` · Zeile → Zeile `ms 12` · Baustein → Baustein `md 16` · Karte → Karte `md 16` · Abschnitt → Abschnitt `2xl 48` |
| **B** | **Skala mit festem Verhältnis** (~1.5) — nur so unterscheidet das Auge die Stufen | `4 · 8 · 12 · 16 · 24 · 32 · 48 · 64`. 10, 14, 20 liegen zu nah an einer Nachbarstufe und fallen weg |
| **C** | **Ecke wächst mit der Grösse** — bei Bedienelementen etwa ¼ der Höhe | Marke rund · Knopf/Feld (44 hoch) `md 12` (= `KNOPF_RADIUS`) · Symbolkachel (36) `md 12` · Karte `lg 20` · Blatt `xl 28` *(bis 21.12.2026: 10 · 10 · 16 · 24)* |
| **D** | **Verschachtelte Ecken** — liegt etwas eng in einer Fläche: aussen = innen + Abstand | Bild mit 8 Rand in einer Karte: Karte 16, Bild 8. Nie gleiche Ecke innen und aussen bei engem Rand |
| **E** | **Bewegung nach Weg** — kurzer Weg, kurze Zeit; Erscheinen bremst ab, Verschwinden geht schneller (~⅔) | Druck/Haken `fast 150` · Aufklappen `normal 250` · Erscheinen `slow 400` · nur Berglandschaft `cinematic 600` · Bildwechsel der Reise `buehne 900` (= 600 × 1,5, seit 10.11.2026; vorher 1,1 s ohne Regel) |
| **F** | **Takt aus der Schrift** — Grundschrift × Zeilenhöhe ergibt den Grundtakt | 16 × 1.5 = **24** = `lg`. Fliesstext höchstens etwa 65 Zeichen breit |

Dazu unverändert: Tippflächen mindestens 44 × 44 px (WCAG 2.5.5).

### 7b. Instrumente — ein Zuhause, feste Spiegel *(09.11.2026)*

Instrumente sind Bilder, die einen Stand zeigen: Netz-Schild, Reserve-Tank, Steuer-Säule, Franchise-Kreuz.
Befund vor der Regel (Landkarte 09.11.): Jedes stand dort, wo es gebaut wurde, in Grössen von 36 bis 480 px, und
das Schild fehlte im eigenen Kapitel. Quelle der Grössen: `INSTRUMENT_GROESSE` in `src/config/tokens.js`.

| Auftritt | Grösse | Was dazugehört |
|---|---|---|
| **Zuhause** — das eigene Kapitel | **gross 256 px**, oben, ohne Aufklappen | Satz, Liste, Hinweise |
| **Spiegel Werkzeug** — Seiten, deren Daten es füllen | **mittel 128 px** | Satz + Weg ins Kapitel |
| **Spiegel Startseite** — Kapitel-Zeile | **klein 64 px**, alle gleich breit | nur das Bild, **keine Wörter darin**, Zahl daneben |

- Verhältnis **1 : 2 : 4** (Regel B): drei Stufen, die das Auge unterscheidet.
- **Ein Bild, eine Bedeutung.** Das **Netz-Schild** ist *das* Schild (F7-K3-6). Das alte Schild «Pflicht /
  Empfohlen» ist seit 09.11. von Startseite und Prämien-Übersicht entfernt.
- Spiegel rechnen **dieselbe Zahl** wie das Zuhause (Startseite: «5/5 eingetragen» aus `netzSchildTeile`).
  - *Behörden · Leistungen (11.11.2026):* Die Kompass-Nadel zählt in Übersicht und Schnellcheck mit **einer**
    Funktion, `leistungsKompass` in `src/data/anspruchWege.js` (Matrix B-R2). Der Sozialhilfe-Strich der Übersicht
    liest Bedarf und Einkommen aus dem Glas (`sozialhilfePegelState`, B-R6). Wächter:
    `src/__tests__/leistungenEineRechnung.test.js`.
- Wächter: `src/__tests__/instrumenteZuhauseSpiegel.test.js`.
- **Reserve-Tank seit 10.11.2026 wie das Schild:** ein Bauteil mit `groesse` (`klein` 64 ohne Wörter,
  `gross` 256 mit Ablesesatz); die eigene Kleinzeichnung `miniGauge` ist aufgelöst.
- Noch nicht nachgezogen: Steuer-Säule im Kapitel Finanzen (fehlt), Netz-Schild auf
- **Gesundheitsbelege: eine Rechnung, zwei Namen** *(11.11.2026, Instrumente-Matrix B-R3)*. `belegeImJahr` in
  `src/data/franchiseTacho.js` zählt die KK-Belege eines Jahres für alle Orte. **An die Franchise** (Betrag,
  bezahlt und offen): Kachel Franchise-Stand, Kreuz, KVG-Reiter, Prämien-Übersicht. **Bezahlte Gesundheitskosten**
  (mit nicht gedecktem Anteil, offene Forderungen nicht doppelt): Finanzen-Karte, ohne «(KVG)» im Titel, weil sie
  auch Nicht-Gedecktes zählt. Wächter: `src/__tests__/gesundheitsbelegeEineRechnung.test.js`. Bild für den
  Franchise-Stand: **Fieberthermometer** (entschieden, Bau folgt).
- Noch nicht nachgezogen: Steuer-Säule im Kapitel Finanzen (fehlt), Reserve-Tank 280 → 256, Netz-Schild auf
  Franchise-Stand: **Fieberthermometer** (Stebler Studios 11.11.2026, «Ja, Thermometer + Rechnung A»;
  «A · Franchise»: das Thermometer trägt nur diese Bedeutung, das geplante Fieber-Fach im Arztkoffer heisst später
  «Fiebertagebuch»). Ein Bauteil `components/FranchiseThermometer.jsx`: **klein 64** liegend (Kachel), **mittel 128**
  liegend mit Selbstbehalt als gestrichelter zweiter Strecke (KVG-Reiter, ersetzt die zwei 8-px-Balken), **gross 256**
  stehend mit Ablesewörtern (Zuhause noch nicht entschieden, darum noch nirgends eingesetzt). Eine Farbe, keine Ampel.
  Regel «Zahl»: darunter gross die verbrauchte Franchise. Wächter: `src/__tests__/franchiseThermometer.test.js`.
- Noch nicht nachgezogen: Steuer-Säule im Kapitel Finanzen (fehlt), Netz-Schild auf
  KVG/Unfall/IV (mittel); Franchise-Kreuz ist ein Diagramm, keine Bildgrösse — eigener Entscheid.
- **Wohnen: Drittel-Haus + Häuserzeile** *(11.11.2026, Stebler Studios nach Skizze A–C: «ja a und b kombiniert»)*.
  Ein Bild aus dem Lebensbereich, wo die Frage typisch für den Bereich ist (wie das Netz-Schild):
  **A Drittel-Haus** für «Wie viel vom Einkommen geht ans Wohnen?» — das Haus ist das Einkommen, drei gleiche
  Stockwerke, die feste Linie über dem Erdgeschoss ist **ein Drittel**; die Wohnkosten füllen es von unten (Birne,
  über einem Drittel Sand; mit Partner/in siehe «Partner-Haus» unten). **B Häuserzeile** für «Wo steht meine Miete?» —
  dieselben Marken wie das Barometer als Häuser: Ihr Haus gefüllt (= Füllung), Region mit Dach in der Farbe des
  Punkts (= Ihre Lage), Schweiz gestrichelt (= Strich), das Drittel als Linie quer über die Strasse mit «!» (= Schwelle,
  nur wo A fehlt: Mietzins, Budget). Kapitel Wohnen: A + B gross 256; Mietzins und Budget: B mittel 128; Übersicht:
  beide klein 64. Lohn und Prämie bleiben Balken. Eine Rechnung: `bereiche/wohnen/rechnung.js`. Bauteile:
  `DrittelHaus` (`WohnkostenInstrument.jsx`), `RegionalBarometer` mit `form: 'haeuser'`. Wächter: `wohnenHaus.test.js`.
  **Budget** (11.11.2026): Gruppe «Wohnen» aufgeklappt mit Drittel-Haus mittel (nur ohne Partner/in, dann gleich der
  Gruppen-Prozentzahl) und dem BFS-Richtwert als zwei Häuser klein (`HaeuserVergleich`: Sie gefüllt, vergleichbarer
  Haushalt mit Dach in der Farbe Ihrer Lage); der Wohn-Hinweis folgt dem Drittel. Wächter: `budgetWohnenHaus.test.js`.
  **Partner-Haus** (11.11.2026, Stebler Studios «Partner-Haus», Fachprüfung swiss-precision-pruefer): Ist der Nettolohn
  der zweiten Person erfasst, sind es genau zwei Erwachsene und ist kein Lohn brutto erfasst, ist das Haus das
  **Netto-Einkommen des Haushalts** (`haushaltsEinnahmen`, dieselbe Summe wie im Budget). Das Drittel-Urteil gilt dann
  wie allein. Ohne Urteil (Birne) bleibt es bei weiteren Erwachsenen, bei Bruttolohn und, neu, bei leerem Feld der
  zweiten Person. Bis dahin stand dort die Haushaltsmiete gegen das eigene Einkommen. «0» heisst: kein Einkommen der
  zweiten Person. Wächter: `wohnenPartnerHaus.test.js`.
  **Ausgebaut nach Grösse** (11.11.2026, Stebler Studios nach Skizze A–E: «Ja, so bauen»):
  - Das **«!» an der Drittel-Linie** (A) ist graphit und wird Rosé (`roseDeep`), sobald die Füllung über einem
    Drittel liegt. **Die Füllung bleibt immer grün** (Birne): Stebler Studios 11.11.2026, «darf grün gefüllt werden und
    nicht golden». Die Warnung tragen Linie und «!», nicht die Fläche. Linie und Legenden-Strich färben mit. Ohne Urteil gibt es kein «!». Damit hat auch das
    Kapitel sein «!» wieder.
  - Die **Füllung steigt** (B) beim Erscheinen in `duration.slow` (`mp-steigen`, abbremsend) und folgt dem
    Regler (`scaleY`). «Weniger Bewegung» stellt beides still, mit beiden Schaltern.
  - Der **Viertel-Strich** (C) ist eine feine Punktlinie: Budgetberatung Schweiz, «nicht mehr als ein Viertel der
    Nettoeinnahmen», geprüft 11.11.2026. Er steht nur netto und mit Urteil, und im Kapitel mit Legende und Quelle.
  - **«alles andere»** (D) steht im obersten Stock.
  - Das **Partner-Haus ist geteilt** (E): ein feiner Strich nach den Netto-Einnahmen, darunter «Sie | Partner/in».
  - Nach Grösse: **gross** A–E, **mittel** A + B + C, **klein** A + B. Schrift im Bild nur gross, bei 256 px genau
    13 px (Regel H). Wächter: `drittelHausAusbau.test.js`.
  **Mietbeiträge als Szene** (11.11.2026, Stebler Studios: «im Haus weiter füllen, gestrichelt, Behörden-Farbe» und
  «Ja, so bauen»):
  - Im Drittel-Haus steht der mögliche Beitrag **oben in der Füllung, schraffiert und gestrichelt in Zwetschge**
    (Behörden). Er gilt immer als «bis zu», gross und mittel. Gerechnet wird eine Obergrenze **für diesen Haushalt**,
    nicht der kantonale Deckel. Heute gibt es sie nur für BS (Merkblatt 01.2026, Ziff. 7/11/13); eine Person mit
    2 Zimmern kommt auf 929, nicht auf 1'060. GE (Jahreswert, keine Grenze), ZG und BL: keine Zahl im Haus.
  - Daneben das **Glas der IPV** (`Pegel`, `nurGlas`) für Einkommen gegen Grenze, nur wo die Grenze eine Zahl ist.
    Dieselbe Frage bekommt dieselbe Form, also kein neues Haus.
  - Die **Tonne ist grau gefüllt** (Behörden-Zwetschge, `Pegel` mit `fuellFarbe`). Stebler Studios: «grau gefüllt».
  - **«möglich» ist ein Wegweiser, der ganz der Knopf ist**: Pfosten und Pfeil-Schild in `skyDeep` (Blau =
    informieren), darauf das Zeichen des Werkzeugs «Mietzins» und «möglich: Mietbeiträge prüfen». Stebler Studios
    11.11.2026: «die Kombo von dem jetzt und dem vorher». Das Schild ist ein Bild hinter einem rechteckigen Knopf,
    damit der Fokusring sichtbar bleibt. Er steht **rechts neben der Tonne** auf demselben Boden, der Text bricht im Schild um. Im Kapitel führt er ins
    Werkzeug, im Werkzeug zur kantonalen Stelle. Er steht nur, wenn das Einkommen unter der Grenze liegt, und sagt nie
    «Anspruch».
  - Darunter die **Kachelkarte** der 26 Kantone, **jeder Kanton ein kleines Haus** (Matrix §5, C3; Stebler Studios:
    «einzelne kleine Häuser»). Gefüllt heisst Programm erfasst, leer heisst unklar, nie «gibt es nicht».
  - Eine Rechnung: `mietzinsEinschaetzung`. Kapitel Wohnen gross, Werkzeug «Mietzins» mittel. Wächter:
    `wohnenMietzinsSzene.test.js`.
  **Ihr Haus in der Strasse** (11.11.2026, Stebler Studios «dieses Haus in die Stadt … das was heute Ihre Miete ist
  ersetzen», «ja genau»): In der Häuserzeile ist Ihr Haus das **Drittel-Haus klein**. Die Höhe ist Ihre Miete gegen
  Region und Schweiz, darin die Füllung (Anteil am Einkommen) und die Drittel-Linie, Rosé darüber, ohne «!». Die
  Drittel-Linie quer über die Strasse entfällt; Satz und aria-Label bleiben. Ohne Einkommen bleibt Ihr Haus gefüllt
  wie bisher. Gilt in Kapitel, Mietzins, Budget und Kachel (`drittel` = `wohnkostenRechnung`). Wächter:
  `wohnenStrasse.test.js`.
  **Die Nachbarn** (11.11.2026, Skizze B «A + Beträge»): Gross (Kapitel, 256) ist das Regionshaus das Haus Ihres
  Kantons von der Mietbeiträge-Karte, hellgrün mit Kürzel. Das Dach behält die Lage-Farbe. Das Schweizer Haus trägt
  gestrichelt «CH». Die Beträge stehen direkt unter den Häusern («erst sehen, dann lesen»), die Legenden-Zeilen
  entfallen dort. Mittel (Mietzins, Budget) bleibt bei den Legenden-Zeilen, weil Kürzel und Beträge dort unter 13 px
  bzw. zu eng wären.
  **Das Vergleichshaus, gross** (11.11.2026, Stebler Studios: «Kantonshaus, Schweizer Haus und das internationale zu
  einem vereinen, mit Farben und Linien, Fahnen in jeden Stock, die Tür darf die Tonne selbst sein»; Abnahme «ja»).
  Es ersetzt das Kantonshaus mit Fahne/Tür (ebenfalls 11.11.) und das Schweizer Haus:
  - **Ein Haus neben Ihrem.** Jeder Vergleich ist ein Stock auf derselben Franken-Skala: Kanton durchgezogen in der
    Lage-Farbe, Schweiz gestrichelt grau. Die Fahne steht am Stock («ZG 1'875», «CH Ø 1'446»).
  - **Die Tür ist die Tonne:** eine Tür mit Rundbogen, grau (Behörden) gefüllt nach Einkommen gegen Grenze, die Grenze
    als blaue Strichlinie. Ohne Programm ist es eine schlichte Tür. Im Kapitel gibt es danach keine eigene Tonne mehr.
  - **Der Wegweiser «möglich»** steht unter der Tür, der Pfosten zeigt hinauf.
  - **Unter den Häusern** steht nur noch Ihr Betrag.
  - **EU als Stock** (gepunktet blau, Fahne «EU −53 %»): abgeleitet aus dem Schweizer Schnitt und dem Eurostat-
    Preisniveau für Wohnen und Energie (prc_ppp_ind_1, A0104, 2025; `data/wohnenInternational.js`). Die Fahne zeigt
    Prozent, nie Franken. Der Satz unter der Strasse sagt «abgeleitet, keine gemessenen Wohnungspreise» und nennt die
    Nachbarländer.
  - **Fahne am Kanton-Stock** («Sie −20 %», aus `lageZurRegion`, Rand in der Lage-Farbe), aussen rechts. Läge sie im
    Weg des Wegweisers, rückt sie ins Haus.
  - **Der Wegweiser «möglich ›» steht in der Strasse** rechts vom Vergleichshaus, Pfosten auf dem Boden, auch auf dem
    Handy; der ganze Satz steht im Vorlesetext. Die Tür sitzt rechts im Haus.
  - Die Strasse gross ist 170 Einheiten breit (330 px), die Schrift 7 Einheiten: 13 px auch bei 375 px Bildschirm.
  - Mittel (Mietzins, Budget) bleibt bei drei kleinen Häusern.
  **Übersicht 64** (11.11.2026, Stebler Studios «Kacheln 64 Wohnen»): die zwei Wohnen-Kacheln zeigen dieselben Bilder
  klein — `DrittelHaus` mit `groesse: 'klein'` und `HaeuserzeileKlein` (drei Häuser ohne Drittel-Linie; das Drittel
  trägt die Nachbarkachel). Der Drittel-Balken klein und das Barometer klein fallen weg. Wächter: `instrumenteWohnen.test.js`.

**Bilder in den Arbeit-Rechnern** *(11.11.2026, Skizzen A–H; Stebler Studios «wie lang b stundenlohn b», «noten sind ein
cooler anfang … lohn barometer», «Haselnuss reicht»)*. Bauteile in `components/RechnerForm.jsx`, die alle drei Rechner
schon laden, also kein neuer Baustein. Farbe überall Arbeit/Haselnuss (`bereichFillColor('arbeit')`). Wächter:
`src/__tests__/arbeitRechnerBilder.test.js`.

| Frage | Bild | Rechnung | Ort |
|---|---|---|---|
| Wie viel vom Lohn? | **Ersatz-Balken** im Stil des Lohn-Barometers: der Ersatz füllt bis zu seiner Stelle, der Rest «fällt weg» hell, gestrichelter Strich = bisheriger Lohn | `alvErsatzAnteil`, `eoErsatzAnteil` (über dem Höchstbetrag unter dem Satz) | ALV, EO (Mutterschaft) |
| Wie lange? | **Kalenderblätter**, eines je Monat, das letzte teilweise; höchstens 24 | `alvBezugMonate` (Taggelder ÷ 21,7, AVIV Art. 40a); ohne Alter nur die Spanne, **kein Bild** | ALV |
| Reicht mein Stundenlohn? | **Münzstapel** Stundenlohn gegen Mindestlohn, stetig hoch (nicht auf ganze Münzen gerundet), Strich auf Höhe des Mindestlohns | `stundenlohnRechnen` (`befunde[…].mindestStunde`) | Stundenlohn, nur mit belegtem Mindestlohn |

Der Ersatz-Balken zeigt bewusst **keinen Median**: Der Lohn im Rechner ist nicht auf Vollzeit umgerechnet und wäre
dort nicht vergleichbar. Die Uhr ist für den Stundenlohn **nicht** frei, sie steht fürs Pensum (ein Bild, eine Bedeutung).
- **Versicherungen, 11.11.2026 — erst die Rechnung:** die KK-Last (Prämie ÷ Monatseinkommen) rechnet nur
  `kkLastAnteil` (`src/KKLastCard.jsx`); Karte, Spiegel in Finanzen und Kapitel rufen sie (B-R4, Wächter
  `kkLastAnteil.test.js`). Der Weg ins Kapitel folgt `CHAPTER_KEYS`, nie einer festen Zahl. Das alte Schild liegt
  in `components/_archiv/` mit `_WAS-IST-DAS.md`; `data/schutzschild.js` rechnet weiter.
- **Franchise-Kreuz klein, 11.11.2026 (B-F5):** die Kachel zeichnet das Kreuz aus `kreuzState` — dieselben zwei
  Linien wie das Werkzeug, Strich «bisher» bei den eigenen Kosten (`KreuzKlein`). Ohne geladene Prämien kein Bild,
  nur Name und Satz. Das Kreuz bleibt Diagramm; die Kachel ist sein Spiegel mit echter Zahl (Franchise in CHF).
- **Wechselfrist Krankenkasse, 11.11.2026:** gemeinsame Form «Termin» = Kalenderblatt, an Kachel, Kapitel und
  Werkzeug KVG-Wechsel (Schritt 4). Eine Rechnung `kvgWechselfrist` (30.11., Werktag davor, KVG Art. 7 Abs. 2).
  **Nur in der Wechselzeit** (ab BAG-Publikation der neuen Prämien bis und mit Frist), sonst fehlt die Kachel ganz.
  Hauptzahl: die Tage bis zur Frist, gross unter dem Blatt.

**Drei weitere Regeln, seit 09.11.2026** (Querschnitt 1, Gesamtbefund; Stebler Studios: «c finde ich gut»,
«Ja, A und B»). Wächter: `src/__tests__/querschnittGestaltung.test.js`.

| | Regel | Für Maloja heisst das |
|---|---|---|
| **G** | **Material statt Effekt** — eine Fläche ist Papier (deckend) oder Granit (Grund); getrennt wird mit einer Haarlinie | Kopfzeile, Leiste unten und Pfad-Pille: `surface` mit `border`, **kein Milchglas** (`backdropFilter`), kein Schatten. Das Landschaftsband ist ein Bauteil: `components/Landschaftsband.jsx` |
| **H** | **Nichts kleiner als die Skala** — der kleinste Schritt ist `text.xs` = 13 px | Keine Rohschrift unter 13 px, kein `text.xs - 1`. Ausnahmen nur Deko-Zeichen (Aufklapp-Pfeil) und Grafik-Beschriftungen; diese stehen als Bestand mit Sperrklinke und werden einzeln bei 375 px gemessen |
| **I** | **Was man bedient, sieht man** — Rand eines Bedienelements mindestens 3:1 (WCAG 1.4.11) | Eingabefelder, Auswahlfelder, Textfelder: Rand `palette.feldrand` (hell `#808286` 3,25:1, dunkel `#80838A` 3,33:1). `border` bleibt Schmuck-Haarlinie zwischen Karten und Zeilen |

### 7c. Kantonskarten — eine Frucht, vier Stufen *(09.11.2026)*

Gilt für `/kantonsatlas/` und die Karten im App-Teil («Ihr Kanton auf der Karte»). Herleitung und
Werte: [`farb-und-daten-system.md` § Karten](../design/farb-und-daten-system.md#karten--kantonsatlas).
Stebler Studios, 09.11.2026: «Ja, so bauen». Bis dahin trugen alle Karten Heidelbeere.

- **Farbe = Thema, nie Wertung.** Jede Karte trägt die Frucht ihres Lebensbereichs (Regel 3 im
  Daten-System). Dunkler (im dunklen Modus heller) heisst «höhere Zahl», nicht besser oder schlechter.
- **Gold und Rosé bleiben frei.** Aprikose (≈ Gold, «finanziell enger») und Kirsche (≈ Rosé, harte
  Schwelle) sind keine Kartenfarben. Steuern und Familie nehmen darum Zwetschge (Behörden): Regel 1 vor Regel 3.
- **Vier Stufen, gleichmässig** (Regel B): je Nachbarpaar etwa 1,7:1 hell, 2,2:1 dunkel, nie unter 1,6:1.
  3:1 je Paar ist mit vier Stufen nicht erreichbar (27:1 > 21:1); die Werte stehen in Titel, Legende und Tabelle.
- **Viertel statt fester Skala.** Die Stufen teilen die 26 Kantone je Karte in Viertel. Das widerspricht «Skala
  fest» nicht: Sie springen nicht zwischen Sitzungen, nur einmal im Jahr mit neuen Daten.
- Quelle: `KARTEN_FRUCHT` und `FRUCHT_STUFEN` in `scripts/seiten/kantonsatlas.mjs`. Wächter:
  `src/__tests__/atlasStufenAbstand.test.js`.

**Der Atlas als Brückenstück** *(09.11.2026, Stebler Studios «Ja, A bis C bauen»)*: Website → Atlas → App, und
aus der App zurück zur Karte. Drei Regeln:

- **Brillen sind Filter, ohne Skript.** Person · Firma · Kanton oder Gemeinde · Stiftung oder Verein, dazu «Alle
  Karten» als Start. Jede Brille hat eine Adresse (`/kantonsatlas/#fuer-firma`), man kann sie verlinken. Nicht
  passende Karten klappen auf eine Zeile mit «Karte zeigen» zu, **keine verschwindet**. Gewählt heisst Fläche
  Heidelbeere + fett + «(gewählt)» für Screenreader. Kann ein Browser nicht filtern (`:has()`), gibt es keine
  Knöpfe — kein Knopf, der nichts tut.
- **Jede Karte mit Werkzeug führt in die App**: «Mit Ihren Angaben rechnen: ‹Werkzeug›», Ziel `/?beispiel#/…`
  (ohne Code das Beispiel, mit Code die eigene App). Das Werkzeug wird beim Namen genannt; «Ihre eigene Lage»
  verspricht zu viel, wo die Karte eine Quote zeigt. Karten ohne Werkzeug versprechen nichts.
- **Die Website zeigt den Atlas als eigenen Abschnitt** mit den vier Brillen als Wege hinein. In der App bleibt
  es beim Entscheid 24.10.2026: keine Atlas-Seite, die Karte steht im Werkzeug.
- **Auf der Website eine Karte als eigenes Bild** *(10.11.2026, Stebler Studios, Skizze A–C → «C: als eigenes
  Bild»)*: die Prämienkarte als Datei `/kantonsatlas/karte-praemie.svg` (gepackt etwa 13 kB, die Seite selbst
  etwa 11,5 kB), mit `loading="lazy"`, Breite und Höhe am Bild. Tippen führt zur Karte im Atlas. Ein Bild erbt
  kein CSS, darum stehen Frucht, Rand und dunkler Modus fest in der Datei, erzeugt aus derselben Quelle
  (`karteBild` in `scripts/seiten/kantonsatlas.mjs`). Nicht in die Seite einbetten. Wächter:
  `src/__tests__/vorstellungAtlas.test.js`.
- Wächter: `src/__tests__/atlasBruecke.test.js`. Adressen in die App: eine Quelle, `scripts/seiten-ziele.mjs`.


### Knöpfe (seit Fassung 9, 05.11.2026)

Eine Quelle: [`src/components/PrimaryButton.jsx`](../../src/components/PrimaryButton.jsx)
(`knopfStil`, `linkStil`, `auswahlStil`, `PrimaryButton`, `SecondaryButton`, `DangerButton`).
Wächter: `src/__tests__/knopfarten.test.js`.

| Art | Aussehen | Wann |
|---|---|---|
| **Hauptknopf** | gefüllt Sand, Schrift `onSand` | der eine nächste Schritt — **einer je Seite oder Dialog** |
| **Nebenknopf** | leer, Rand + Schrift `sandDeep` | zurück, abbrechen, später, zweite Wahl |
| **Gefahr** | leer, Rand + Schrift `roseDeep`; gefüllt nur im letzten Bestätigungsschritt | nur wenn etwas verloren geht |
| **Leise** | goldener Text ohne Rand | Aufklapper («Mehr zeigen ›», «ändern ›») |
| **Link** | goldener Text, immer unterstrichen | führt woanders hin, löst nichts aus |
| **Auswahl** | gewählt Sand gefüllt, sonst Rand `border`. **Ausnahme Kapitel-Reiter «Angaben / Dokumente»** (seit 21.12.2026): Linie — gewählt Strich 3 px in `sandDeep` unter dem Wort, Textfarbe halbfett; sonst leise | Reiter, Segmente, Chips, Schalter |

- **Rundung:** alle Knöpfe und Auswahlen **12 px** (`KNOPF_RADIUS` = `radius.md`, Regel C in §7a; 10 px bis 21.12.2026, davor 6 px bis 06.11.2026). Kreise nur für
  reine Symbolknöpfe ohne Text (Plus in der Leiste, runde Icon-Knöpfe). Keine Pillen an Textknöpfen.
- **Mindesthöhe** 44 px.
- **Ausnahme:** der rot gefüllte Ernstfall-Knopf im Kapitel Notfall (Notruf).
- Karten und Listenzeilen, die woanders hinführen, bleiben Karten (kein Gold als Fläche).
- **Gold erst beim Festhalten** (E2, Stebler Studios 06.11.2026, «Ja, so übernehmen»): Ein Knopf,
  der nur ein Formular oder einen Bereich öffnet («+ Erinnerung hinzufügen»), ist **Nebenknopf**.
  Hauptknopf ist erst der Schritt, der wirklich speichert oder sendet. Knöpfe, die nur in einer
  Ansicht springen («Heute» im Kalender), sind **Auswahl**. Wächter: `knopfarten.test.js`
  («Öffner sind nie Hauptknopf»). Herleitung: `docs/design/gesamtbild-2026-11/GESAMTBILD.md` §3b.
- Kleine × zum Löschen in Listen bleiben graue Symbole mit Ansage (`aria-label`).
  Ihre Tippfläche ist trotzdem 44 × 44 (Polster um das Zeichen, nicht ein grösseres Zeichen).
- **Löschen fragt nie, es lässt sich zurücknehmen** (10.11.2026): Der Eintrag ist sofort weg,
  darunter steht «Entfernt · ‹Name›» mit dem Nebenknopf «Rückgängig», der ihn an dieselbe Stelle
  zurücklegt. Die Meldung hat keine Zeitgrenze (seit 11.11.2026, WCAG 2.2.1; vorher fünf Sekunden): Sie
  bleibt bis zum nächsten Löschen oder Ansichtswechsel. Nach «Rückgängig» bleibt der Fokus in der Meldung. Kein «Wirklich löschen?», keine Browser-Dialoge. Leere Eingabezeilen
  gehen ohne Meldung. Baustein: `hooks/useRueckgaengig.js` + `components/RueckgaengigMeldung.jsx`;
  Wächter: `rueckgaengig.test.js` (Liste aller Lösch-Listen — eine neue gehört dort hinein).
  Ausgenommen sind ganze Bestände (Daten löschen, Sicherung zurückspielen): die haben ihren eigenen,
  ausdrücklichen Weg.

Entschieden von Stebler Studios am 05.11.2026 (Knopf-Inventur, 20 Entscheide, «setze alle
Empfehlungen um und beachte die Rundungen der Knöpfe»).

### Kalenderblatt: das Zeichen für Fristen (seit Fassung 9, 06.11.2026)

Eine Quelle: [`src/components/Kalenderblatt.jsx`](../../src/components/Kalenderblatt.jsx).
Wächter: `src/__tests__/kalenderblatt.test.js`, `src/__tests__/fristenBlau.test.js`.

- **Nur für Fristen mit Handlung.** Kapitel Behörden (Steuerfrist), Frist-Karte in den Abläufen
  (`art: 'frist'`), Kalender-Liste (Fristen, nicht Termine). Kein Blatt für Geburtsdatum,
  «Stand vom …», Export- oder Importdatum und Erinnerungen.
- **Gestalt (Variante E):** Monat · Tag · Jahr. Band mit dem Monat in Sky mit etwa einem Drittel
  Deckkraft (Schrift `text`, im Browser gemessen 6.9:1 dunkel, 10:1 hell), oben eine volle Kante
  von 3 px, Rahmen in Sky. **Vorbei:** dasselbe in Rose. In Listen klein und ohne Jahr.
- **Die Farbe trägt das Blatt.** Die Frist-Karte drumherum hat einen neutralen Rand.
- **Das Blatt nie in der Farbe des Lebensbereichs:** Finanzen ist Gold (= handeln), Familie und
  Notfall liegen nahe an Rose (= vorbei), Versicherungen ist Sky.
- **Das Thema zeigt der Frucht-Stempel** unten rechts auf der Ecke des Blatts: die Frucht des
  Lebensbereichs in seiner Farbe, das Symbol als Aussparung (`FruchtMitIcon`, Obstgarten-Motiv),
  **ohne runde Unterlage**. In den Abläufen (Bereich und Symbol aus dem Register) und im Kapitel
  Behörden. In der Kalender-Liste nicht: Dort zeigt schon die Themen-Kachel daneben das Thema.
  (Stebler Studios 06.11.2026, «ja super», nach Skizzen F–J und Probe in der App.)
- **Fürs Vorlesen stumm** (`aria-hidden`): Das Datum steht immer im Satz daneben.

Entschieden von Stebler Studios am 06.11.2026 («Ja, E so», nach Skizzen A–E).

---

### 7e. Die Reise auf der Startseite — Kehren, Wanderstock, Stocknägel *(Entwurf 10.11.2026, näher an Fuji: A–E, dann A–F)*

Der Abschnitt «Ein Weg, Kehre für Kehre» auf malojaplana.ch/ (`scripts/seiten/vorstellung.mjs`, `website/reise.js`).
Richtung «Stationen sammeln» (Vorbild «Collecting Stamps on Mt. Fuji»): nur Prinzipien, keine fremden Bilder oder Code.

| Regel | Wie |
|---|---|
| **Anfang = Hero (A/B)** | Kopfzeile und Hero liegen auf dem Passbild, und dieses Bild ist zugleich Bild 0 der Reise-Bühne: dunkle Schrift auf heller Schicht, darunter folgen ohne Umweg die sieben Kehren. Am Handy liegt der Text ebenso auf dem Bild. Der Übergang heisst «Sieben Kapitel, Kehre für Kehre» (Nebenknopf). Die Situationen kommen nach der Reise. *(Bis 10.11. mittags: eigener Nacht-Bildschirm mit Ring «Losgehen» — abgelöst.)* |
| **Geräte (C)** | im Hero ein Laptop mit der App am Computer und davor rechts ein Telefon mit der Bildfolge; beide «im Beispiel mit erfundenen Daten». Laptop-Bild neu aufgenommen 10.11.2026 abends aus dem Beispiel (1280 × 800, dunkel, Deutsch, ohne Tour), mit «Gesundheit» statt «Notfall» |
| **Bühne** | je Kehre ein eigenes gemaltes Bild, vom Talboden im Bergell über die Serpentinen bis zum Silsersee oben am Pass; randlos, klebt beim Scrollen. Zurzeit KI-gezeichnet **im Stil des Passbilds** (seit 10.11.2026 abends, Stebler Studios: «unser Stil» = das Maloja-Passbild): flache Farbflächen ohne Pinsel und Verlauf, Salbei `#3E5448`–`#C9D0BE`, Himmel und Strasse Creme `#FCF0E4`/`#ECE7D8`, Tannen als zweitönige Silhouetten, hintere Ketten heller; Lärchengold nur als sparsamer Akzent `#C4A870` (Kehre 3). Figma «Maloja Reise · Bilder» Knoten 5:2 und 6:2–6:7, gpt-image-2.5-flare; Quellen und WebP in `stebler-studios/analysen/maloja-reise-bilder/passbild-stil/`. *(Bis 10.11. abends: lockerer Aquarell-Gouache-Stil — wirkte zu sehr nach Fuji.)* und so beschriftet; später echte Malerei. Das Passbild lädt sofort, die Kehren-Bilder erst kurz vor ihrer Kehre |
| **Bildwechsel (E)** | das neue Bild kommt als **Pinselstrich**, der von links nach rechts quer übers Bild wischt (Maske mit ausgefranster Kante, eigene Form, **0,9 s** = Stufe `buehne` §7a E, Kurve `cubic-bezier(.4,0,.2,1)`; bis 10.11. 1,1 s); darüber ziehen leise Wolken. Kein Wachsen aus der Mitte (wirkte wie Zoomen) |
| **Kehre = Kapitel** | sieben Kehren in der Reihenfolge der App (`CHAPTER_KEYS`), Kapitelfarben aus `lebensbereiche.js`; an jeder Kehre das **Kapitel-Zeichen der App** (Leitform aus `seitenZeichen.js`, erzeugt aus `IconAbzeichen.jsx` nach `scripts/seiten/kapitel-zeichen.mjs`, nie nachgezeichnet) |
| **Sammelobjekt (B/D)** | Wanderstock in der Mitte, **flach im Passbild-Stil** (seit 10.11.2026 abends): Holz `#C9B48E` mit einer Schattenkante `#A8936E`, Riemen `#486054`, Spitze `#546C60`, keine Maserung, kein Glanz. **86 % der Bildhöhe, mittig** (Desktop wie Handy; vorher bildhoch, wirkte wie ein Balken). Je erreichter Kehre ein **Aufkleber**: alle rund und gerade, Grund Creme `#FCF0E4`, Rand in der Kapitelfarbe, ohne Schatten und Wölbung; darauf das **Kapitel-Zeichen der App**. Die Aufkleber sitzen **rundum** (je 1/7 Drehung). *(Bis 10.11. abends: wechselnde Formen, schräg, mit Schatten und Wölbung — «zu komisch».)* Nach der letzten Kehre gehen Stock, Weglinie, Bildhinweis und dunkle Schicht mit dem Bild weg (Ausklang) |
| **Text (C)** | weiss **direkt auf dem Bild**, rechts neben dem Stock; darunter eine dunkle Schicht **in der Farbe der Kehre** (P, 10.11.2026 abends: 30 % Kapitelfarbe im Dunkeln `#121210`), die unter dem Text **mindestens 74 %** deckt (vorher 62 % in Schwarz). Gerechnet für den schlimmsten Fall, einen weissen Bildteil dahinter: weisser Text mindestens 4,69:1 in allen sieben Kapiteln (am knappsten Finanzen). Die Farbe gleitet beim Wechsel mit (`@property --ton`, 0,9 s, nicht bei «weniger Bewegung»). **Gemischt in Oklab** (seit 10.11.2026 spät, Vorbilder 5a): dunkler als sRGB, weisser Text mindestens **4,97:1** (vorher 4,69:1), Handy **6,29:1**; ohne `color-mix` bleibt die schwarze Schicht. Text und Kehren-Zeile reines Weiss #FBFBFA. Am Handy eigene Fläche 82 % in derselben Tönung (mind. 5,88:1), **ohne Milchglas**, rechts frei bis zum Stock (Abstand 84 px, der Stock ragt 30 px über den Rand). **Keine Papier-Knöpfe in der Reise** (C, Vorbilder 10.11.2026 spät, Stebler Studios «A, B, C, D so»; vorher zwei Nebenknöpfe auf Papier je Kehre, 14 gleich starke Knöpfe): «… im Beispiel ansehen» als **Link** und «Weiter ↓» **leise** (fett, mit Pfeil), beide weiss und unterstrichen, 44 px hoch, zuletzt «Weiter: App holen». Papier-Knöpfe erst nach der Reise |
| **Telefon an der Kehre (A)** *(10.11.2026 spät, aus «Ein Blick hinein»; Grösse neu nach den Vorbildern A2/A3)* | Eine Kehre kann den **Bildschirm ihres Kapitels** zeigen. **Ab 1100 px** ein grosses Telefon in der **freien linken Bildhälfte** auf **27 %** der Breite, `clamp(260px, 28vw, 380px)` breit, **unten vom Rand der Kehre angeschnitten** (70 % der Höhe sichtbar, wie aus der Tasche gezogen), damit die Hauptzeilen der App lesbar sind (Regel aus Apples Marketing-Richtlinien: mindestens 200 px, lesbar). **Darunter** (auch am Handy und bei kurzen Bildschirmen) kein Telefon, sondern ein **Ausschnitt** oben in der Textfläche: nur die Notfallkarte, Bild auf 360 px (0,75 ×), Karte 16 px mit Haarlinie, 140 px hoch. *(Bis 10.11. spät: `clamp(136px, 16vw, 220px)` und am Handy 96 px — dort war nichts lesbar.)* Zurzeit nur **Kehre 7 · Gesundheit** (`app-5.webp`); ein Telefon an jeder Kehre braucht je eine Aufnahme des Kapitels. Eine Zuordnung `KEHRE_BILDSCHIRM` (Kapitel → Aufnahme) |
| **Situationen mit Telefon (C/D)** *(10.11.2026 spät)* | Der Abschnitt «Ein Blick hinein» ist **aufgelöst**: «Was steht mir zu?» (`app-3.webp`) steht **rechts neben Auswahl und Tafel** (220 px, unter 960 px 180 px), am Handy mittig unter der Tafel. Darunter der Satz, dass die Wahl **auf dem Gerät bleibt — kein Profil, keine Bewertung** (D). Der Gesundheits-Text fiel weg, weil Kehre 7 dasselbe sagt |
| **Grosses Zeichen (D)** | statt einer grossen Zahl steht gross das **Kapitel-Zeichen** über dem Text: **weiss wie der Text, ohne Kachel und ohne Rand**; Details, die im Zeichen weiss gezeichnet sind (Fünfliber, Haus), werden dunkel `#2E3A33` umgekehrt, sonst bliebe eine leere Scheibe; `aria-hidden`. *(Bis 10.11. abends: helle Plakette, Ecke 16 px.)* die Information steht als Text «Kehre n von 7». *(Bis 10.11. mittags: grosse Zahl 01–07 — doppelte sich mit «Kehre n von 7».)* **Keine Höhenangaben ohne Quelle** |
| **Weglinie (D)** | links im Bild, gepunktet, der gegangene Teil durchgezogen; an jedem Halt das **Kapitel-Zeichen** auf heller Scheibe mit Rand in der Kapitelfarbe, die aktuelle Kehre mit Ring in Sand und dem Kapitelnamen. Sie ist während der Reise die einzige Ortsangabe (keine Leiste oben) |
| **Ausweg (B)** *(Vorbilder 10.11.2026 spät)* | Wer nicht durch alle sieben Kehren will, kommt heraus: **«Reise überspringen ↓»** klebt während der Reise unter der Weglinie (am Handy oben links), leise weiss unterstrichen auf dunkler Unterlage wie «KI-gemalt», 44 px, Ziel Situationen. Die **Halte der Weglinie** führen zu ihrer Kehre (Maus und Finger; nicht fokussierbar, die Linie bleibt fürs Vorlesen stumm). Vorbild: NN/g zu Scrolljacking — immer ein Ausweg |
| **Einblenden nach der Reise (D)** *(Vorbilder 10.11.2026 spät)* | Etikett, Titel und erster Satz jedes Abschnitts nach der Reise kommen **an den Scroll gebunden** herein (`animation-timeline: view()`, Bereich `entry 0%` bis `cover 25%`): Deckkraft 0 → 1, 16 px nach oben. Nur CSS, nur hinter `@supports` mit `animation-range` und ohne «weniger Bewegung»; sonst steht alles da. Nie Knöpfe oder Formulare |
| **Bewegung** | Pinselstrich, Nagel «schlägt an» (0,6 s) und Wolken nur ohne «weniger Bewegung». **Die Kamera kreist um den Stock** (wie bei Fuji die Perspektive, nicht der Stock allein): zwischen zwei Aufklebern wandert das Bild seitlich mit (bis 6 %) und das Licht gleitet übers Holz; steht ein Aufkleber vorn, ruht beides. Mit «weniger Bewegung» wechseln Bild, Aufkleber und Ort genauso, ohne Kamerafahrt. Ohne Skript: helle Hero-Fläche, alle Aufkleber vorn, Passbild bleibt stehen. Keine Vergrösserung über §8 hinaus |
| **Motion: «Stardust» und Fuji-Prinzipien (A–D, Hero)** *(11.11.2026, Stebler Studios «Alle vier, A–D»; Analyse `stebler-studios/analysen/maloja-startseite-motion-2026-11-11.md`)* | Fuji nur aus dem Quelltext gelesen, Prinzipien übernommen, Zeiten und Kurve unsere (§7a E, `ease` aus `tokens.js`). **A · Aufkleber setzt sich («Stardust»):** kommt ein Aufkleber an den Stock, lösen sich sechs Körner in Creme `#FCF0E4` vom seitlichen Rand und fallen **neben** dem Stock vor dem Bild (600 ms, Fallweg 20–36 px, fest gesetzt; auf dem Holz sah man Sand auf Sand nicht) und ein Lichtring in Creme scheint auf und vergeht (400 ms), beides 250 ms nach dem Anschlagen; keine Vergrösserung. **B · Luft:** wenige Teilchen schweben über dem Bild (56 insgesamt, 1,5–4,5 px): Kehre 1–3 Lärchengold `#E3CB8E`, 4–6 helle Pollen `#FCF0E4`, Kehre 7 Schnee `#FBFBFA` (schneller). Die Schichten blenden in 900 ms (Bühne) über, vor Kehre 1 und mit dem Ausklang keine. Lage und Tempo aus festem Startwert erzeugt (die Seite bleibt bei jedem Bauen gleich). Das Schweben ist wie die Wolken eine langsame Schleife (14–50 s) — Luft, kein Effekt. **C · Schrift setzt sich:** der Titel jeder Kehre erscheint Buchstabe für Buchstabe in leicht gemischter Reihenfolge (je 400 ms, Streuung höchstens 250 ms), einmal je Ankunft; Wörter brechen nie mitten durch; vorgelesen wird eine unsichtbare Kopie des ganzen Titels. **D · Oben angekommen:** an Kehre 7 leuchtet die Weglinie einmal von unten nach oben auf, je Halt ein Sandring (400 ms, 150 ms versetzt). Am Handy gibt es keine Weglinie und darum kein D; dort tragen A und der Schnee die Ankunft. **Hero gestaffelt:** Titel, zweite Zeile, Satz und Geräte, Knöpfe, zuletzt Fakten und «Sieben Kapitel» (je 400 ms, 150 ms versetzt, 8 px nach oben) — Fuji: die Aufforderung kommt zuletzt. **Weniger Bewegung:** kein Staub, kein Ring, keine Teilchen, Titel nicht aufgeteilt, Hero steht sofort da. **Nicht übernommen:** Fujis 60 000 Teilchen und three.js (bei uns reines CSS), roter Punkt in der Leiste (die Leiste zeigt den Ort schon), Menü-Unterlage mit Milchglas. **Ausklang erst nach dem Text** (Befund 11.11.): Stock, Weglinie, Luft und dunkle Schicht gehen erst weg, wenn der Text von Kehre 7 oben hinaus ist (vorher: Abschnitt-Ende bei 85 % — weisser Text stand kurz ohne Schicht auf dem hellen See). Wächter `vorstellungSeite.test.js` («Motion») |
| **Seite sonst (F)** | genau **ein Hauptknopf** (im Hero), alle übrigen Nebenknöpfe; Auswahl-Chips gewählt Sand gefüllt, 10 px; Links Gold (sandDeep) unterstrichen, auch im Fuss; Bildmarke in der Kopfzeile einfarbig Anthrazit (§4) |
| **Kopf (A)** | liegt auf dem Passbild und scrollt mit weg. Am Handy wird die Navigation zur **wischbaren Zeile** (Knöpfe 44 px, 10 px, leiser Verlauf am rechten Rand), sie verschwindet nie. Erster Link: «Zum Inhalt springen». Browserleiste je Farbschema (`#FCF0E4` / `#22211F`). Unter 960 px steht der Hero **in einer Spalte**, die Geräte unter dem Text (daneben brach der Titel am Tablet in vier Zeilen). In der Zeile «Kostenlos · Ohne Konto …» hängt der Trennpunkt am vorderen Wort, eine neue Zeile beginnt nie mit «·» (ebenso im Fuss) |
| **Leiste (C)** | erscheint erst **nach der Reise**: Papier `#FFF8F0` mit Haarlinie `#E6DACB`, 56 px, **kein Milchglas**, Seiten-Links Kapitel · Situationen · **Kantone** (seit 10.11. abends, sonst blieb im Atlas der falsche Reiter markiert) · App holen · Öffnen, mit dem aktuellen Abschnitt (unterstrichen, am Handy Sand gefüllt; am Handy rückt der gewählte Reiter von selbst in den klaren Teil der Zeile). Erscheinen 250 ms, Verschwinden 150 ms (§7a E); ohne Skript gibt es sie nicht. *(Bis 10.11. nachmittags auch während der Reise mit «Kehre n von 7» und Punkten — abgelöst, die Weglinie zeigt den Ort.)* |
| **Fuss (D/E)** | heller Grund mit Haarlinie (kein dunkles Band), drei Spalten: **Marke** (Bildmarke Anthrazit, führt nach oben, ein Satz, Mail) · **Entdecken** (Beispiel, Kapitel, App holen, Erklärseiten) · **Rechtliches** (Impressum/Datenschutz/Haftung, AGPL, Quellcode, Problem melden). Darunter die Vertrauenszeile «Ohne Konto · Ohne Werbung · Ihre Angaben bleiben auf dem Gerät», die Sprachen der App und der Vorbehalt. Vorbild: Fuss von Healing & Balance und der Erklärseiten. *(Die Erklärseiten haben noch ihren eigenen Fuss aus `build-seiten.mjs`; eine gemeinsame Quelle ist ein späterer Schritt.)* |
| **Pass von oben (Karte, A1 «Salbei»)** | nach der letzten Kehre derselbe Weg **von oben**: echte Höhenlinien alle 20 m (jede 100-m-Linie kräftiger) aus swissALTI3D 2023 und die **echte Passstrasse** mit ihren Kehren (Hauptstrasse 3, OpenStreetMap), Ausschnitt 2,8 × 1,3 km. Farben aus dem Bild: Grund Salbei `#7E8F7B`, Linien Papier `#F6F2E8` 55 %, Strasse hell `#ECE7D8` mit Rand Tannengrün `#55685A`. Beschriftet nur «Passhöhe 1815 m» (= höchster Strassenpunkt in den Höhendaten, deckt sich mit der amtlichen Passhöhe) und die Quelle «Höhen © swisstopo · Strasse © OpenStreetMap» — Pflicht, auch bei jedem Neuzeichnen. Ausgeliefert als **fertige SVG** (`public/vorstellung/pass-karte.svg`, `loading="lazy"`), kein Rechnen im Browser; Erzeuger und Herkunft in `docs/design/pass-karte/`. Am Handy 4:3 statt 280:130, das Etikett sitzt dann bei 62,5 % statt 57,7 % (object-fit:cover um die Mitte). **Warum:** gemalte Kehren und wirkliche Kehren finden zusammen; Linien *über* dem gemalten Bild (Probe K) passten nicht, weil Karte (von oben) und Bild (schräg, gemalt) nicht deckungsgleich sind |
| **Vier Höhenlinien-Bilder** *(10.11.2026 abends, «beide behalten» + «unsere Ansicht»)* | zwei Blickwinkel × zwei Farben, jede Variante **genau einmal**: **C** Blick von der Seite in Salbei (Himmel Creme `#FCF0E4`, Gelände `#7E8F7B`, Linien Papier, Gratlinie kräftiger) direkt nach Kehre 7, dann **A** die Karte von oben in Salbei — zusammen ein Band «oben angekommen». **D** Blick von der Seite auf Papier (Tinte) vor «App holen». **B** Karte von oben auf Papier (Tinte, Strasse Tannengrün) vor dem Fuss. Der Blick hat **die Perspektive des Kopfbilds** (Stebler Studios 10.11. abends: «die Höhenlinien sollen übers Kopfbild passen, nur separat»). Das Kopfbild stammt aus eigenen Fotos vom Malojapass (`src/assets/berge/_QUELLE.md`); der Standort wurde am Foto gesucht (`suche.mjs`: Kehren Mitte-links unten, ganz sichtbar, Strasse danach rechts unten) und von Hand nachgestellt: Kamera LV95 2773650/1140950 auf 1967 m (gleich östlich über den obersten Kehren), Blick nach Westsüdwest Richtung 2769450/1138700, 72°. Nähe aus dem 10-m-Raster (Kehren), Ferne aus dem 25-m-Raster; verdeckte Linien weggelassen, Passstrasse wie auf der Karte (`docs/design/pass-karte/schraeg.mjs`). Am Blick nie Höhenzahlen |
| **App holen (O)** | Der Blick **in Salbei** (`pass-blick.svg`; seit 10.11. abends getauscht mit dem Papier-Blick, der jetzt nach Kehre 7 steht — beide haben dieselbe Kamera und Strasse) steht **im** Abschnitt «App holen»: drei Punkte auf der echten Passstrasse, je ein Auswahl-Knopf mit eigenem Zeichen (Telefon, Telefon, Laptop; **keine Apple- oder Android-Logos**): «iPhone und iPad» · «Android» · «Computer». Gewählt = Sand gefüllt, der Punkt bekommt einen Sandring; darunter stehen **nur die Schritte des gewählten Geräts**. Ohne Skript (Auswahlfelder wie bei den Situationen), Pfeiltasten wechseln. Am Handy (≤ 760 px) bleiben die Punkte im Bild, die Wahl steht als Zeile darunter (Stebler Studios 10.11.2026, «Ja, N bis P so»). Der **Kopf des Abschnitts** (Etikett, Titel, Satz) liegt **auf dem Blick**: das Bild läuft oben in die Seitenfarbe aus (Maske bis 46 %), der Text steht auf dem Auslauf, die Punkte liegen alle tiefer; am Handy steht der Kopf darüber und das Bild läuft oben weich aus («verschmelzen», 10.11. abends) |
| **Zwei Höhenbilder mit Aufgabe (D/E)** *(10.11.2026 spät, Stebler Studios «ja D und E», dann «wie beim iPhone-Android-Computer-Ding», «zu jedem Thema gibt es sicher was zu lesen — antippen, dann ploppen die Berichte auf» und «der Text darf aufs Bild»)* | Beide **gebaut wie «App holen» (O)**: Kopf (Etikett, Titel, Satz) auf dem Auslauf des Bildes in die Seitenfarbe, die Wahl als **Auswahl-Knöpfe auf echten Punkten der Passstrasse** (gewählt Sand gefüllt, Punkt mit Sandring, 10 px, 44 px hoch). Ohne Skript (Auswahlfelder; sie liegen in der Bildmitte, sonst zog der Fokus die Seite hoch), Pfeiltasten wechseln. Bis 900 px stehen Wahl und Text unter dem Bild. **D · heller Blick = «Zum Nachlesen»:** drei **Themen = Kapitel der App** (Behörden, Versicherungen, Finanzen; Einordnung wie `werkzeugRegister.js`), Knopf mit Kapitel-Zeichen (65 % Kapitelfarbe in Anthrazit). Tippen öffnet **im Bild oben rechts** eine Papier-Karte mit allen Erklärseiten des Themas (Titel als Link, ein Satz aus der Seite selbst); über dem Thema deckte sie den Titel zu. Alle sieben Erklärseiten der Website, jede genau einmal. **E · Salbei-Karte = «Was Sie eingeben, bleibt bei Ihnen»:** die Fläche trägt das Salbei und läuft per Maske in die Creme aus; die Karte beginnt 96 px unter dem Kopf (Satz auf Creme; Salbei trägt keinen Fliesstext: Weiss 3,4:1, Anthrazit 4,4:1). Fünf Versprechen, neu **«Grün gehostet»** als Angabe des Anbieters mit Link zur Quelle; der Text des gewählten steht **im Bild** rechts auf der freien Seite der Karte (Papier). **Zeichen der Versprechen typisch, ohne Strich** (Stebler Studios 11.11.2026): Person mit Häkchen, Telefon mit Schloss, Auge geschlossen, spitze Klammern, Blatt wie in der App — Linienstil, Farbe aus dem Knopf; Herleitung im Icon-Wörterbuch (Nachtrag 11.11.). Reihenfolge danach: Situationen, Kantone, App holen, Häufige Fragen, Schluss |
| **Zum Nachlesen** *(bis 10.11. spät als Liste neben den Fragen)* | Jede Erklärseite trägt links das **Kapitel-Zeichen ihres Kapitels** (32 px, Kapitelfarbe, `aria-hidden`), so wie die App sie einordnet: Steuern und Sozialhilfe Finanzen, Prämienverbilligung und Krankenkasse Versicherungen, «Was steht mir zu?» Behörden (Bund, Kantone, Gemeinden). Die **häufigen Fragen bekommen keine Zeichen**: keine Frage ist ein Kapitel, ein Bild hat eine Bedeutung (§7b) |
| **Schluss (N)** | «Beginnen Sie mit einem kleinen Schritt» steht **auf der Karte von oben** (Papier): Text oben links auf einer ruhigen Fläche (die Linien laufen dort aus), **«Beispiel ansehen» am Fuss der Kehren** (der Weg beginnt), **«App holen» an der Passhöhe** (angekommen). Beide Nebenknöpfe deckend auf Papier, ein kurzer Strich in sandDeep zum Punkt. Die Punkte sind echt (Passhöhe 1815 m, tiefster Bogen der Kehren). Der Text steht **auf allen Breiten auf den Linien** (Stebler Studios 10.11. abends): unter 960 px ist die Karte 4:3 mittig beschnitten, am Handy hochkant 3:5 (Text links oben auf 62 % Breite, «App holen» über seinem Punkt, weil rechts kein Platz ist); die Knöpfe bleiben an ihren Punkten |
| **Seitenfarbe** | **eine** Farbe für die ganze Startseite: die Creme des Passbilds `#FCF0E4` (Design-Durchgang 10.11.2026, A). Flächen darauf (Karten, Leiste, Knöpfe auf dem Bild, «Zum Inhalt springen») warmes Papier `#FFF8F0`, Haarlinie `#E6DACB`. Gemessen auf Creme: Text `#24262A` 13,5:1, leise `#575B61` 6,1:1, Gold `#7A5F30` 5,3:1. Der Hero-Schleier ist dieselbe Creme. *(Bis 10.11. abends vier Töne: `#F2F2F0` Seite, `#FCF0E4` Ausklang, `#F4F0E6` Schleier, `#FBFBFA` Leiste — man sah die Naht nach der Reise.)* Die App bleibt Granit (21.12.2026 am Abend kurz auf das Papier der Startseite gestellt und am selben Abend zurückgenommen, Stebler Studios: «das Papier gefällt mir nicht»). Dunkler Modus unverändert `#22211F`; die Papier-Höhenlinien werden dort hell umgekehrt |
| **Ausklang und Abstände** | nach der letzten Kehre verläuft das Bild auf 45 % der Bildhöhe ins **Creme des Himmels von C** (= Seitenfarbe), nach der Karte in 16 % der Bildhöhe in die Seitenfarbe (kein harter Schnitt). Übergänge zwischen Creme und Salbei **in Oklab** gemischt (`linear-gradient(in oklab, …)`, sRGB-Verlauf als Rückfall davor): keine graue Mitte. Die Karte von oben steht auf **Inhaltsbreite** (höchstens 1040 px, Linien laufen seitlich weich aus; das Salbei bleibt randlos), «Passhöhe 1815 m» 16 px. Nach Kehre 7 folgt der **Blick auf Papier** (Tinte auf Creme), dann verläuft die Creme in 16 % der Bildhöhe ins Salbei der Karte von oben. Die Karte auf Papier trägt den Schluss (N), der Blick in Salbei steht in «App holen» (O) — keine Höhenlinien mehr als blosse Zwischenbilder. Bildhinweis «KI-gemalt» links unten. Abschnitte der Startseite 96 px (= 64 × 1.5, Kapitelstufe nach §7a B), am Handy 64; Spalten 64 |
| **Schrift (Startseite)** | wie §3: **Titel in Hanken Grotesk** (h2/h3 700/600), alles andere Lexend; Grössen nur aus der Skala 13 · 15 · 16 · 19 · 23 · 28 · 36, einzige Ausnahme der h1 im Hero (48, Tablet 38, Handy 32). Keine Versalien-Etiketten (wirken wie SaaS-«Eyebrows»), Etiketten 15 px normal. Kleintext mindestens 15, Fliesstext 16; Zweitfarbe hell `#575B61`. KI-Bilder am Bild nur «KI-gemalt», der ganze Satz im Fuss. Wächter `vorstellungSeite.test.js` («Schrift») |
| **Kein Zwang** | Nägel sind Zeichen, keine Punkte; nichts wird gespeichert |

Entschieden von Stebler Studios am 10.11.2026 («näher an Fuji», alle fünf Punkte A–E nach Skizze; danach «Ja, alles so» zu A–F: Hero und Reise vereint, Laptop + Telefon, Drehen statt Zoom, Pinselstrich quer, Brand Book auf der ganzen Seite; dann «Alle, A bis E» zu Kopf, Leiste und Fuss nach der Durchsicht der eigenen Projekte, `stebler-studios/analysen/maloja-startseite-abschauen-2026-11-10.md`; zuletzt «Ja, alle so» zum Design-Durchgang A–M: eine Seitenfarbe, Stock im Passbild-Stil und 86 % hoch, Ausklang ohne Stock, Handy-Fläche frei, Karte auf Inhaltsbreite, Reiter «Kantone», Tablet-Hero einspaltig, neues Laptop-Bild; danach «Ja, N bis P so»: Schluss auf der Karte, Geräte-Wahl auf dem Blick, Schicht in der Kapitelfarbe, `stebler-studios/analysen/maloja-startseite-design-durchgang-2026-11-10.md`).

### 7f. Der Rahmen — Erklärseiten, Rechtliches, 404, Wartung *(12.11.2026, Gruppe E Gestaltung A–D)*

Eine Quelle für alles, was nicht App und nicht Startseite ist: der Stil-Block in `scripts/build-seiten.mjs`.
Dieselben Werte wie die Startseite, damit niemand zwei Produkte sieht.

| Was | Regel |
|---|---|
| **Kopf (C)** | Bildmarke 28 px (`scripts/seiten/marke.mjs`, dieselbe Zeichnung wie die Startseite) und «Maloja Plana» 16 px, darunter die Brotkrume 13 px |
| **Farbe (C)** | ein Gold: `--sand #C4A06A` (Fläche, Knopf), `--sand-tief #7A5F30` hell / `#C4A06A` dunkel (Links); ein Leise-Ton `--leise #575B61` hell / `#A8A5A0` dunkel. Das zweite Gold `#C4A870` und `#6A6E74` sind im Rahmen abgelöst |
| **Schrift (B)** | Titel h1–h3 in **Hanken Grotesk 600**, alles andere Lexend. Grössen nur von der Skala 13 · 15 · 16 · 19 · 23 · 28 · 36: h1 36 (Handy 28), Vorspann 19 (Handy 16), h2 23 (Handy 19), h3 19, Text 16, Zweitzeilen 15, Kleinstes 13. Die Figuren- und Hintergrundseiten tragen eigene Zusatzstile mit Grössen ausserhalb der Skala (12/14/18/20/21/24/44) — noch offen |
| **Ecken und Luft (D)** | Knopf 10 px, 44 px hoch · Karte 12 px, innen 32 (Handy 24), Abstand 32 · Abschnitt (h2) 48 oben (Handy 32) · Hinweisstreifen 6 px (kleinste Rolle) |
| **404 und Wartung (A)** | aus dem Generator (`RAHMEN_SEITEN`), nicht mehr von Hand: Kopf mit Marke, Text frei auf dem Papier statt in der Karte, ein Knopf im Gold («Zur Startseite» / «Seite neu laden»), darunter fr/it/en je mit `lang`, Fuss mit Rechtlichem. Dunkelmodus wie alle Seiten. 🛑 `wartung.html` nach dem Deploy ins Infomaniak-Panel kopieren (RELEASE.md) |
| **Wächter** | `gruppeERahmen.test.js` (A–D) · `seitenStilA11y.test.js` prüft seither auch 404 und Wartung (Hover-Kontrast, Unterstreichung) |

### 7f. Formenlehre — die Frage wählt die Form *(11.11.2026)*

Stebler Studios 11.11.2026 («und die instrumenten logik»), aus der Matrix vom 10.11.
(`stebler-studios/analysen/2026-11-10-instrumente-matrix-konzept.md` §6). Gilt für alle Instrumente.

1. **Zwei Familien.** Ein **Instrument** zeigt einen Stand: eine Zahl und ihre Lage. Es gibt es in drei Grössen
   (64 / 128 / 256, §7b). Ein **Diagramm** zeigt einen Zusammenhang. Es steht in voller Breite, und sein Spiegel
   ist ein Instrument aus derselben Rechnung.
2. **Die Frage wählt die Form, der Ort nur die Grösse.**

   | Frage-Art | Form |
   |---|---|
   | Teile | Teile-Bild |
   | Anteil | Ring |
   | Vorrat | Gefäss |
   | Verbrauch bis Grenze | Balken mit Endstrich |
   | Lage | Barometer |
   | Termin | Kalenderblatt |
   | Dauer | Weg mit Marke |
   | Zusammensetzung | gestapelter Balken |
   | Entscheid | Kreuz |
   | Richtung | Kompass |
   | Ort | Karte |

3. **Ein Bild aus dem Lebensbereich**, wo die Frage typisch für den Bereich ist; **die gemeinsame Form**, wo die
   Frage überall gleich ist. Beispiele für Bereichsbilder: Netz-Schild (Teile), Drittel-Haus (Anteil),
   Häuserzeile (Lage, mit denselben Marken wie das Barometer), Tank (Vorrat), und für Arbeit (11.11.) Jahresringe
   (Dauer), Sonne (Verbrauch), Uhr (Anteil). Ein Bereichsbild muss die Zahl **tragen**, nicht nur zeigen: die Ringe
   zählen die Jahre und machen die Fristwechsel sichtbar, die Strahlen zählen den Bezug, die Uhr füllt die Stunden.
4. **Ein Bild, eine Bedeutung.** Eine Form trägt nie zwei Frage-Arten.
5. **Eine Rechnung je Wahrheit.** Jedes Instrument nennt eine Rechenfunktion, und Kachel, Kapitel und Werkzeug
   rufen sie auf.
6. **Jedes Instrument hat ein Zuhause:** das eigene Kapitel, gross.
7. **Ruhig.** Keine Ampel. Die Farbe ist die des Lebensbereichs, Rosé gibt es nur für das «!» an einer harten
   Schwelle.

**Register und Wächter.** `docs/brand/instrumente-register.json` nennt für jedes Instrument der Kapitelzeile:
Frage-Art, Form, Rechnung und Zuhause. Der Wächter `src/__tests__/instrumenteFormenlehre.test.js` liest
`INSTRUMENTE_JE_KAPITEL` aus dem Code. Er wird rot,
- wenn ein Instrument keinen Eintrag hat,
- wenn eine Form nicht zur Frage passt,
- wenn eine Form zwei Frage-Arten trägt,
- wenn eine genannte Rechnung fehlt oder die Kachel sie nicht aufruft.

Bekannte Abweichungen stehen im Register unter `offen`, mit einer **Sperrklinke**: Die Listen dürfen nur kürzer
werden. Stand 11.11.:
- ~~5~~ 2 Formen weichen ab: Steuer-Säule (B-F4), Mini-Kreuz (B-F5). Dienstjahre, Ferien, Pensum seit 11.11. als
  Bereichsbilder, die messen.
- ~~2 Instrumente rechnen noch inline: Ferien, Pensum.~~ Seit 11.11. keines mehr: `ferienLage` und `pensumLage`
  in `src/utils/arbeitsverhaeltnis.js`, mit Test (Sperrklinke `ohneRechnung` auf 0).
- 1 Zuhause zeigt ein anderes Bild als die Kachel: Bereit (B-F1).
- ~~9~~ 6 Instrumente haben kein Zuhause (Arbeit seit 11.11. gross im Kapitel).

## 8. Calm-UX-Prinzipien

- **Entschlacken via Disclosure/Dropdown — nie löschen.** Die Bergketten-Landkarte ist Identität;
  Inhalte werden eingeklappt, nicht entfernt.
- **Ruhige Listen statt KPI-Kacheln** (Muster: ChapterView-Versicherungsübersicht).
- **Zurückhaltende Bewegung:** Vergrösserung max. ~1.04 — beim Darüberfahren **und** in
  Rückmelde-Animationen (Haken, Stempel, Aufspringen); kein `1.12`. Zeiten und Kurve nur aus
  `duration`/`ease`, keine festen `ms`/`s` (hartcodierte px/Farben ebenso vermeiden). Einzige
  bewusste Ausnahme: das Atmen des Ladezeichens (`mp-breathe`, 2.6 s Schleife).
- **Weniger Bewegung gilt für beide Schalter:** die Systemeinstellung *und* den App-Schalter
  (`data-reduce-motion`). Animationen aus JavaScript (`el.animate`) erreicht die CSS-Regel nicht —
  sie prüfen beides selbst. *(Nachgeführt 06.11.2026.)*
- **Bedingte Sektionen** statt leerer Zahlen-Rechner (z.B. Alimente klappt ohne Kinder ein,
  bleibt aber erkundbar) — ehrliche Orientierung vor Schein-Präzision.
- **Wert vor der Hürde zeigen:** Trust/Nutzen vor dem Gate (BetaGate-Intro, Demo-Modus).
- **Die Monate gross beim Reserve-Tank** *(10.11.2026, Idee aus dem Abgleich mit Nessie; Stebler Studios:
  «gleiches System wie das Netz-Schild» und «soll lieber runter zur Tankanzeige»)*. In der Kapitelzeile
  Finanzen steht unter dem kleinen Tank die Zahl gross (`2xl`): so viele Monate deckt der liquide
  Notgroschen die Ausgaben. **Keine eigene Karte zuoberst** — ein Zwischenstand mit Karte über «Was ist
  jetzt dran?» ist wieder entfernt; die Zahl gehört zu ihrem Instrument. Keine Ampelfarbe; bei leerem
  Notgroschen keine grosse «0». Dieselbe Rechnung wie die Tankanzeige (`data/reserveTank.js`).
- **Alle Instrumente: Bild · grosse Zahl · ein Satz** *(10.11.2026, Skizze; Stebler Studios «ja super genau so»)*.
  In der Kapitelzeile zeigt jedes Instrument unter dem Bild seine Zahl gross (`2xl`) und darunter einen Satz,
  was sie bedeutet. Der Name tritt dann zurück (bleibt im `title` und im `aria-label`). Steuer-Säule
  «≈ CHF 8’431» · «So viel Einkommenssteuer im Jahr, grob geschätzt», ihre Hinweise (Bund, Annahmen, Frist)
  bleiben klein darunter; Reserve-Tank «4.7 Monate» · «So lange reicht Ihr Notgroschen»; Netz-Schild
  «8/8» · «So viel Ihrer Absicherung ist eingetragen»; Franchise-Kreuz «CHF 2’500» · «Eher diese Franchise».
  Beträge laufen über `betrag()`, damit der Sichtschutz greift. Ohne Zahl (nicht eingerichtet, Quellensteuer,
  leerer Notgroschen) bleibt die Kachel wie bisher: Name und kleiner Satz.
- **Zwei Instrumente je Lebensbereich** *(10.11.2026, Stebler Studios; Landkarte in
  `stebler-studios/_handoffs/2026-11-10-konkurrenz-faula-ahead-nessie.md`)*. Begonnen mit **Wohnen**:
  Wohnkosten-Anteil (kleiner Drittel-Balken · «30 %» · wessen Einkommen gemeint ist · «Strich: ein Drittel —
  eine Faustregel») und Miete im Vergleich (kleines Barometer · «−5 %» · «… Schnitt Ihrer Region (BFS 2024)»
  · Zimmerzahl und Unsicherheiten wie im Kapitel). Dieselben Rechnungen wie gross im Kapitel Wohnen
  (`wohnkostenRechnung`, `lageZurRegion`, `mietVorbehalte`). Bei Wohneigentum kein Mietvergleich.
  **Behörden:** Steuerfrist (Kalenderblatt, das feste Zeichen für Fristen, schon 64 px · «5 Monate» ·
  «So lange bis zur Steuerfrist»; verpasst und noch offen: rotes Blatt, «… vorbei»; eingereicht und vorbei:
  keine Zahl) und Behördengänge (ein Kästchen je Gang · «1/5» · «So viele Behördengänge sind erledigt»).
  Dieselben Regeln wie im Kapitel (`fristAbstand`, `steuerfristVorbei`, `gangErledigt`).
  **Gesundheit:** Bereit für den Ernstfall (Ring in der Notfall-Farbe · «19/20» · «So viele Notfall-Angaben sind
  bereit», Rechnung `bereitschaft` wie im Kapitel) und Franchise-Stand (Fieberthermometer klein, seit 11.11. statt Balken · «CHF 420» «von
  CHF 1’500» · «So viel der Franchise ist 2026 erreicht, nach erfassten Belegen», Rechnung `berechneFranchise` wie
  der Franchise-Tracker; Klick öffnet dessen Reiter). Ohne erfasste Franchise keine Zahl.
  **Arbeit** (vier statt zwei, Stebler Studios «brauchen wir ja eh alles»): Lohn (kleines Lohn-Barometer · «−8 %» ·
  «… im Vergleich zum Schweizer Median (BFS, Vollzeit, brutto)», Zahl nur, wenn auch der grosse Balken eine Lage
  zeigt: `lohnLage`), Dienstjahre (Jahresringe: ein Ring je volles Dienstjahr, höchstens 10, dick nach dem 1. und 9.
  Dienstjahr, wo die Frist wechselt; noch nicht erreicht gestrichelt · «7 Jahre» · gesetzliche Kündigungsfrist nach OR 335c, Probezeit 335b,
  Lehrvertrag 344a/346 — am Fedlex-Volltext geprüft), Ferien (Sonne mit 12 Strahlen, bezogene grau; ohne erfassten Bezug keiner grau · «12 Tage» offen · Mindestanspruch OR 329a; neue
  Felder `ferienTageJahr`, `ferienTageBezogen`) und Pensum (Uhr mit vier Stundenstrichen · «42 Std.» · gemessen an 40 Std., der Rechenbasis
  des Lohnvergleichs, ab 40 «Vollzeit»). Rechnungen: `dienstLage`, `ferienLage`, `pensumLage`
  (`src/utils/arbeitsverhaeltnis.js`), nie inline in der Anzeige. Im **Kapitel Arbeit** stehen Dienstjahre, Ferien und Pensum direkt unter dem
  Lohn-Barometer, als **Zuhause gross 256**, je eine Zeile (`zuhause: true`). Ringe, Sonne und Uhr tragen wie das
  Lohn-Barometer die Farbe des Lebensbereichs Arbeit (Haselnuss, `bereichFillColor('arbeit')`), nicht Sand; ein Klick dort springt zum Formular statt ins eigene Kapitel.
  **Basis** (drei, Stebler Studios «alle drei»): Ausweis (Kalenderblatt des frühesten Ablaufdatums der Ausweis-
  Dokumente im Lebensordner · «4 Jahre» · «So lange ist Ihr Ausweis noch gültig»; abgelaufen rot), Referenzalter
  (Lebensweg · «30 Jahre» · «So lange bis zum AHV-Referenzalter (65)», Regel `referenzalterMonate`, AHV 21; ohne
  Geschlecht Hinweis auf 65) und Grundordnung (Grundmauer · «15/15», dieselbe Zahl wie die Fortschritts-Karte).
  **Damit haben alle sieben Lebensbereiche ihre Instrumente.**
  Wächter: `src/components/__tests__/reserveTankGroessen.test.js`.
- **Sichtschutz: Beträge verbergen** *(10.11.2026, Idee aus dem Abgleich mit Nessie)*. Das Auge
  (`auge`, Gruppe Z) blendet am Bildschirm jeden Betrag als «CHF ···» aus, wenn jemand mitliest.
  Eingabefelder für Beträge werden nur unscharf und beim Antippen wieder lesbar. **Nur die Anzeige:**
  gerechnet, gespeichert und exportiert wird mit dem wahren Wert (Exporte nehmen `betragEcht`).
  Monate, Prozente, Jahre und Anzahlen bleiben sichtbar, denn sie verraten keinen Betrag. Am
  Computer steht das Auge in der Kopfzeile, am Handy in «Ansicht & Sprache». Quelle:
  `src/utils/geld.js`, `src/i18n/index.js` (Platzhalter hinter «CHF»), `public/theme-init.js`.
  Wächter: `src/utils/__tests__/betraegeVerbergen.test.js`.

### Drei Schichten: erst sehen, dann lesen (seit 09.11.2026)

Maloja erklärt zuerst mit Bild, Zahl und Weg, erst danach mit Text. Jeder Abschnitt einer
erklärenden Seite hat diese Reihenfolge:

| | Schicht | Regel |
|---|---|---|
| **A** | **Bild zuerst** | Abbildung, Balken, Kernzahl oder Zeitleiste. Wer nur das sieht, hat das Wichtigste. Jede Zahl darin trägt ihren Beleg |
| **B** | **Ein Satz** | Höchstens zwei Sätze (auf den Erklärseiten ein kurzer Absatz, der nach vorne wandert), **aus dem geprüften Text** übernommen — keine neue Fachaussage. Fällt die Einschränkung aus dem Zusammenhang weg, kommt sie mit in den Satz |
| **C** | **Ausführlich lesen, mit Ausnahmen und Quellen** | Der ganze Text bleibt, aufklappbar (`<details>`). Nichts wird gestrichen (siehe «Entschlacken … nie löschen» oben) |
| **D** | **Wege** | Weg-Knöpfe zu verwandten Fragen auf der Seite und zu anderen Seiten statt Verweisen im Fliesstext. Rand, Fläche, Pfeil, 44 hoch, Ecke 10 (Regel C) |

Gebaut: `/krankenkasse/`, `/politsystem/`, `/kantone-im-vergleich/` (Schalter `schichten`,
Felder `bild`/`kurz`/`wege` in `scripts/seiten/*.mjs`; Zahlen als Punktstreifen) und
`/praemienverbilligung/` (Feld `kurzAbsatz` in `scripts/seiten-inhalt.mjs`).
**A entfällt nie stillschweigend, aber auch nie als Schmuck:** Zeigt kein Bild etwas, beginnt der
Abschnitt mit B. **Mehrsprachige Seiten zuerst nur auf Deutsch;** die Übersetzungen folgen erst nach
ihrer menschlichen Lektüre, damit keine ungeprüften Sätze dazukommen. Vor dem Merge laufen rechts- und swiss-precision-pruefer über A und B:
ein wörtlich übernommener Satz kann allein zu absolut werden. *(Stebler Studios 09.11.2026,
«Ja, Probe bauen» und «Gut, weiter so».)*

---

## 9. Offene Brand-Themen

- [x] Export-Icon — Pfeil nach unten, Sicherung eigenes Zeichen (vorläufig, 08.11.2026; Tester-Feedback kann es ändern)
- [x] ~~Signet-Farben an Granit angleichen~~ — gegenstandslos, Signet durch Markenpaket 1.0 abgelöst (24.09.2026)
- [x] `og-image` mit der neuen Bildmarke (24.09.2026, Paket `social-preview-1200x630`)
- [ ] Claim-Entscheid: «Ihr Leben. Ihre Übersicht.» oder «Verstehen, was zusteht. Ordnen, was ansteht.» (siehe §4)
- [x] Vorsorge-/Organspende-Icon-Metaphern — Vorsorge = Ast im Edelweiss-Schild (Traube-Farbe), Organspende = Herz im Arztkoffer, Ast Notfall (08.11.2026)
- [ ] OFL-Lizenztexte zu den WOFF2 legen *(Logo-Schriftzug ist seit 24.09. als Pfade geliefert — Outlinen erledigt)*
- [ ] FR: Entscheid voller tu-Toggle vs. vous-only
- [ ] RM: muttersprachliche Review vor Deploy

*Erledigt:* Granit-Palette · Wortmarke (Gipfel-M, **abgelöst 24.09.2026**) · **Markenpaket 1.0 in App, Icons und Link-Vorschau** · Typo-Entscheid (Lexend/Hanken/Atkinson) ·
Voice-Entscheid + **Anrede-Toggle DE/IT/RM umgesetzt** · Kapitel-Icons · Bergketten-Karte ·
**Brand Guidelines gebündelt (dieses Dokument)**.

### Feedback-Durchgang 21.12.2026 *(Vorschlag eines Kollegen, «Vorschlag Gestaltung Maloja Plana.pdf»)*

| Was | Entscheid |
|---|---|
| **Kapitelkopf** | Landschaftsband 160 px (vorher 112), Bergbild in der Kapitelfarbe getönt (`Landschaftsband` mit `ton`, Mischmodus «color») |
| **Abschnitte im Kapitel** | je eine Karte: `surface`, Haarlinie `border`, **Oberkante 3 px in der Kapitelfarbe** (`bereichsTon`), **kein Schatten**. Löst «eine Liste, keine Karte je Abschnitt» (27.09.2026) ab. Wächter `kapitelMuster.test.js` |
| **Reiter Angaben / Dokumente** | Linie statt Sand-Fläche (siehe Knopfarten, Auswahl) |
| **Kopfzeile** | Lupe, Zahnrad, Menü, Dunkel/Hell und Auge ohne Kästchen, Tippfläche 44 px; das Auge behält Sand, solange die Beträge verborgen sind |
| **Reduzierte Bewegung** | Blatt der Übersicht deckend (wie bei reduzierter Transparenz) — sonst lief «Frühe Version» über den Hero-Titel |
| **Abgelehnt** | Papier im Hellmodus (gefiel nicht, die App bleibt Granit) · Schieferblau im Dunkelmodus · Buchschrift Source Serif (§3 bleibt: Hanken Grotesk) |

Entschieden von Stebler Studios am 21.12.2026 («Ja, so umsetzen»; Papier zurück). Reiter und Abschnitte: «B und D vielleicht» — eingebaut zum Ansehen in der App, noch nicht endgültig.

### Farbe, Ecken, Bewegung 21.12.2026 *(Skizze `docs/design/farbe-ecken-motion-2026-12-21.html`)*

| Was | Entscheid |
|---|---|
| **Kacheln der Übersicht** | **Hauch** (Variante A): deckend, in die Kapitelfarbe getaucht — Fläche hell 8 % / dunkel 12 % (beim Überfahren 14 % / 18 %), **Rand als Hauch** 35 % / 40 % der Kapitelfarbe statt grauer Haarlinie. Gemischt mit `color-mix` auf `surface`. Kapitel je Kachel: `KACHEL_KAPITEL` in `InstrumentePanel.jsx` (= Kapitelzeile). Kleine Zusatzzeilen dunkel in `mid` statt `soft` (soft hätte 4.05:1). Kontraste: Text hell ≥ 13.0:1, dunkel ≥ 8.7:1; leise ≥ 5.3:1 / ≥ 4.6:1 |
| **Regel G, Ausnahme** | Kacheln trennen sich über ihren Ton und einen farbigen Hauch-Rand, nicht über die graue Haarlinie. Bleibt Material (deckend), kein Glas, kein Schatten |
| **Bewegung** | **Ruhige Feder** (Variante B): neue Kurve `feder` / `--mp-ease-feder` (kritisch gedämpft, `linear()`), Kacheln erscheinen nacheinander (`--mp-staffel` 60 ms = fast × 0,4), beim Drücken geben sie nach (0.98, unter der Grenze 1.04). Bei weniger Bewegung: nichts davon (Gerät und App-Schalter). Browser ohne `linear()` zeigen die Kachel ohne Bewegung |
| **Verworfen** | Voll gefüllte Kacheln mit weisser Schrift (brauchten abgedunkelte Kapitelfarben, bricht §8) · Stardust-Körner in der App (grenzt an «gamifiziert nicht») |
| **Ecken** | **B · weicher, kontinuierlich**: Knopf/Feld 12 · Karte 20 · Blatt 28 (vorher 10 · 16 · 24), Regel C bleibt (44 × ¼ ≈ 11 → 12). Dazu `corner-shape: squircle` — die Apple-Ecke, die sanft ansetzt — **nur** auf diesen drei Radien, nie auf Kreisen und Pillen, hinter `@supports`. Stand 21.12.2026 zeichnen das nur Chromium-Browser; Safari und damit die iPhone-App zeigen die normale Rundung (nicht im Simulator geprüft). Die Erklärseiten (§7f D, Karte 12) sind nicht nachgezogen. Wächter `eckenKontinuierlich.test.js`, angepasst `knopfarten`, `kapitelMuster`, `f5KapitelFinanzen` (Stebler Studios: «ja zeig mal bitte») |
| **Abschnitte im Kapitel** | ebenfalls Hauch und Rand als Hauch (Stebler Studios: «Ja, auch dort»), die Oberkante 3 px bleibt. **Schwächer als die Kacheln:** hell 8 %, **dunkel 6 %** (Rand 35 % / 40 %). Grund: in den Abschnitten stehen Eingabefelder und kleine graue Schrift — bei 12 % fiele der Feldrand (`feldrand`) auf 2.94:1 (Regel I, 1.4.11 will 3:1) und `soft` auf 4.05:1. Bei 6 % / 8 %: Feldrand ≥ 3.2:1, `soft` ≥ 4.6:1 |
| **Offen** | Erklärseiten-Ecken angleichen? |

Wächter: `src/components/__tests__/kachelFarbeBewegung.test.js`. Entschieden von Stebler Studios am 21.12.2026 (Füllung «A · Hauch», Rand «vlt der rand als hauch?», Bewegung «B · Ruhige Feder») — eingebaut zum Ansehen in der App.
