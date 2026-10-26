# Haus & Wohnung nach Abläufen — Konzept

*Entwurf 26.10.2026 · Auftrag Stebler Studios: «Man soll sein Haus oder seine Wohnung nach
SOP und nach Automation aufbauen.» Entscheide vom 26.10.: Räume **und** Abläufe kombiniert ·
Automation in drei Stufen, Smart Home zuletzt · Konzept, Kern und Bau in Phasen.*

> Status: **GEPARKT (26.10.2026, Sophie).** Phase 1 ist auf diesem Zweig gebaut, gehört aber in die
> **Haushalts-App** (Kompass-Familie), nicht in Maloja — Abgrenzung vom 23.10. in
> `stebler-studios/ZUORDNUNG-my-life-2026-10-23.md`. Konzept und `haus.js` liegen als Startmaterial in
> `stebler-studios/bauplaene/haushaltsapp/`. Zweig nicht mergen; nicht löschen (möglicher kleiner
> Verwaltungsteil für Maloja später, kein Entscheid).

---

## 1 · Der Gedanke in einem Satz

Die Wohnung wird **Raum für Raum** erfasst. Jeder Raum trägt seine **Dinge** (Geräte,
Verträge, Unterlagen) und seine **Hausabläufe** — feste, wiederkehrende Schritte, die man
einmal festlegt und dann nicht mehr im Kopf tragen muss.

«SOP» heisst in Maloja **Hausablauf**: kein Firmenwort, sondern eine ruhige Anleitung, die der
Haushalt sich selbst schreibt (oder aus einer Vorlage übernimmt).

Das knüpft an zwei bestehende Fäden an:
- `IDEEN.md` · «Wohnen = kleines Haus (Zimmer = Themen)» und das Haus-Mapping (`grundstueck-und-modi.md`).
- `ABLAEUFE.md` · Nordstern «alles ist ein Ablauf» — bisher nur für **Lebensereignisse**
  (einmalig). Hausabläufe sind die **wiederkehrende** Schwester.

---

## 2 · Modell

```
Wohnung
 └─ Raum            Küche · Bad · Wohnen · Schlafen · Kinderzimmer · Keller/Estrich ·
 │                  Aussen/Balkon · Technik (Heizung, Boiler, Sicherungen) · «Ganze Wohnung»
 ├─ Ding            Name · Kaufdatum? · Garantie bis? · Verknüpfung zum Tresor-Dokument?
 └─ Hausablauf      Titel · Schritte (Checkliste) · Rhythmus · Zuständig? · Verknüpfung?
```

Ein **Hausablauf** hat:

| Feld | Inhalt | Pflicht |
|---|---|---|
| `titel` | «Kühlschrank abtauen», «Nebenkostenabrechnung prüfen» | ja |
| `raum` | ein Raum oder «Ganze Wohnung» | ja |
| `schritte` | 1–n kurze Sätze, abhakbar | nein |
| `rhythmus` | einmalig · wöchentlich · monatlich · vierteljährlich · halbjährlich · jährlich | ja |
| `naechsterTag` | ISO-Datum der nächsten Fälligkeit | ja (Vorschlag: heute + Rhythmus) |
| `zustaendig` | Haushaltsmitglied aus dem Profil (Partner/in, Kind, WG) | nein |
| `link` | bestehende Maloja-Ansicht (`tresor`, `budget`, `briefe`, …) | nein |
| `automatisch` | Stufe der Automation (§3) | ja, Standard `vorschlag` |

**Haushaltslogik** (Skill `maloja-household-logic`): `zustaendig` ist freiwillig und nie eine
Rolle («Mutter putzt»). WG, Konkubinat, Patchwork, Alleinerziehend — die Zuteilung folgt dem
bestehenden Haushaltsprofil, ohne neue Abfrage.

---

## 3 · Automation in drei Stufen

`CLAUDE.md` verbietet **versteckte Automation**. Darum ist jede Stufe sichtbar, einzeln
abschaltbar und auf einer Seite «Was läuft von selbst» vollständig aufgelistet.

### Stufe 1 · Ruhige Vorschläge (Standard)
Maloja **schlägt vor**, die Person bestätigt. Ein Hausablauf legt auf Knopfdruck einen Punkt in
Merkliste/«Was ansteht» (`aufgabeAnlegen`) oder eine Kalender-Erinnerung (`erinnerungSichern`).

- **Baustein existiert schon:** `utils/merkliste.js` (`aufgabeAnlegen`, Tag + Wiederholung) und
  `utils/reminders.js` (`addReminder`, idempotent). Beispiel-Modus bleibt geschützt
  (`vorlaeufig`).
- Kein neuer Speicherweg für Fristen — Hausabläufe nutzen dieselben zwei Listen.

### Stufe 2 · Selbstlaufend
Beim Abhaken entsteht der nächste Termin von selbst — wie heute schon bei `jaehrlich`
(`merkpunktUmschalten`, `folgeId`).

- **Lücke:** die Merkliste kennt nur `wiederholung: 'jaehrlich'`. Nötig: wöchentlich,
  monatlich, vierteljährlich, halbjährlich. Erweiterung in `merkliste.js` analog zu
  `einJahrSpaeter` (Monatsende-Regel: 31. → letzter Tag des Monats, wie beim 29. Februar).
- Alte Einträge bleiben ohne Migration gültig (Feld optional, wie in Fassung 5).
- Sichtbar: jeder selbstlaufende Punkt trägt ein Zeichen «wiederholt sich · monatlich» und
  erscheint in «Was läuft von selbst».

### Stufe 3 · Smart Home (zuletzt — Entscheid nötig)
Echte Geräte oder Dienste ansteuern bzw. auslesen (Heizung, Boiler, Stromzähler).

**Kollidiert mit drei Grundsätzen:** local-first · CSP «self-only» · «keine MCP/Connectors ohne
ausdrückliche Freigabe». Deshalb hier nur die Wege, nicht der Bau:

| Weg | Was | Grundsatz |
|---|---|---|
| A · Datei-Import | Export aus der eigenen Hausautomation (z. B. CSV/JSON) von Hand laden | bleibt local-first ✅ |
| B · Lokales Netz | App spricht ein Gerät im eigenen WLAN an | CSP-Ausnahme nötig ⚠️ |
| C · Cloud-Dienst | Hersteller-API über das Internet | Backend + Datenabfluss ❌ |

Empfehlung: **nur Weg A**, und erst nach einer eigenen Entscheid-Notiz in `docs/entscheide/`.

---

## 4 · Vorlagen (Startpaket)

Leere Seiten schrecken ab. Beim ersten Öffnen bietet Maloja je Raum **wenige** Vorlagen an,
die man übernimmt, ändert oder weglässt. Zwei Sorten:

**Praxis-Vorlagen** — reine Haushaltspraxis, ohne Fach- oder Rechtsaussage, Rhythmus nur als
Vorschlag, den die Person setzt («Vorschlag, bitte selbst anpassen»):
- Küche: Kühlschrank reinigen · Abzugsfilter wechseln
- Bad: Entkalken · Abflüsse
- Technik: Rauchmelder testen · Sicherungskasten-Plan aktuell?
- Ganze Wohnung: Vorräte & Notvorrat durchsehen · Zählerstände notieren

**Verwaltungs-Vorlagen** — verlinken auf bestehende, belegte Maloja-Abläufe statt eigene
Aussagen zu machen:
- Nebenkostenabrechnung prüfen → `wohnen` / Mietzins-Orientierung
- Hausrat- und Haftpflicht-Police durchsehen → Ablauf A7 (noch Lücke laut `ABLAEUFE.md`)
- Garantien laufen ab → `tresor` (`expiryDate`, s. G4 in `ABLAEUFE.md`)

> **Wahrheits-Disziplin:** Keine Vorlage nennt eine Frist, einen Betrag oder eine Pflicht
> (z. B. Mieterpflichten, Prüfintervalle) ohne Quelle. Solche Aussagen erst nach
> `rechts-pruefer` / `swiss-precision-pruefer` — sonst gar nicht.

---

## 5 · Wo es im Code anschliesst

| Stelle | Was |
|---|---|
| neuer Key `or5_haus` | Räume, Dinge, Hausabläufe (eine Liste, flach mit `raum`-Feld) |
| `utils/haus.js` (neu) | load/save, reine Umformungen, Vorschlag nächster Tag — testbar ohne UI |
| `utils/merkliste.js` | Stufe 2: weitere Wiederholungen |
| `backupCrypto.js` · `autoBackup.js` · `prerestore.js` | `or5_haus` mitsichern / wiederherstellen |
| `secureStore.js` (`TRESOR_STORES`) | `or5_haus` aufnehmen (Test `secureStore.test.js` anpassen) |
| `datenLoeschen.js` · `dataValidation.js` · `ExportVorschau.jsx` | löschen, prüfen, zählen |
| `config/ansichtenRegister.js` · `ABLAEUFE`-Register | neue Ansicht `haus`, auffindbar in Suche/Dashboard |
| `i18n/*.js` | alle Texte in de/fr/it/en/rm (rm = Rückfall mit `TODO(rm)`) |
| Startbündel | Ansicht lazy laden — Grenze 65 kB bleibt |

Kein neues Paket, kein Backend.

---

## 6 · Phasen

| Phase | Inhalt | Bedingung |
|---|---|---|
| **0** | dieses Konzept | jetzt |
| **1** | `utils/haus.js` + Speicher-Anschlüsse + Tests · Ansicht «Mein Zuhause» mit Räumen, Hausabläufen, Vorlagen · Stufe 1 | nach Go zu diesem Konzept |
| **2** | Wiederholungen in `merkliste.js` · Seite «Was läuft von selbst» · Stufe 2 | nach Phase 1 |
| **3** | Entscheid-Notiz Smart Home · ggf. Weg A (Datei-Import) | eigener Entscheid Stebler Studios |

**Zeitplan:** November gehört Werte 2027 (vor 1.1. live). Phase 1/2 können auf einem eigenen
Zweig wachsen; **Deploy erst nach Werte 2027** empfohlen, damit der Nachzug nicht grösser wird.

---

## 7 · Entscheide Stebler Studios (26.10.2026, «Konzept passt, bau Phase 1»)

1. Name der Ansicht: **«Mein Zuhause»**.
2. Ort: **im Kapitel Wohnen**.
3. Dinge mit Garantie: **nur verknüpfen** (Link zum Tresor), nicht dort ablegen.
4. Zuständig-Feld: **erst später** (mit «Haushalt teilen»), nicht in Phase 1.
