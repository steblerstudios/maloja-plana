# Ein Knopf je Teil: von der Erklärseite in die App

*06.12.2026 · Grundlage: Entscheid Stebler Studios im Konzept «Krank oder verunfallt»
(`docs/entscheide/erklaerseite-krank-unfall-2026-12.md`, Zweig `claude/erklaer-krank-unfall-743847`,
Abschnitt (d) und «Entscheide»: «drei Knöpfe, als eigene Aufgabe für alle Erklärseiten»).*

## Was jetzt geht

Jeder Teil (`abschnitte`) einer Erklärseite mit Schichten kann einen eigenen Weg in die App tragen:

```js
{
  id: 'unfall',
  titel: 'Wer zahlt beim Unfall',
  app: { ansicht: 'unfallkrankheit', text: 'Was tun, und wer zahlt' },
  wege: ['krankenkasse'],
  …
}
```

- Er steht **zuerst** in der Wegleiste des Teils, vor den Wegen zum Weiterlesen.
- Beschriftung: «→ *In der App* Was tun, und wer zahlt». «In der App» ist leise (13 px, Farbe `--leise`) und sagt,
  dass man die Seite verlässt. Der Rand ist Sand wie beim Knopf «Beispiel ansehen»; Schrift und Fläche bleiben
  wie bei den übrigen Wegen. 44 px hoch, im Dunkeln geprüft (Kontrast «In der App»: hell #575B61 auf #FBFBFA,
  dunkel #A8A5A0 auf #2A2927, beide über 4.5 : 1).
- Adresse: `/app/?beispiel#/<ansicht>` aus `scripts/seiten-ziele.mjs` (`appWeg`), also wie «Beispiel ansehen»:
  ohne Zugangscode direkt im Beispiel, das Beta-Tor nimmt `?beispiel` weg und lässt den Anker stehen
  (im Browser geprüft 06.12.2026: `/app/?beispiel#/alv` → `/app/#/alv`, Ansicht «Arbeitslosenentschädigung»).
- Gilt für die Erklärseiten in `scripts/seiten-inhalt.mjs` und die Hintergrundseiten (`scripts/seiten/hintergrund.mjs`).
  Nur auf Seiten mit `schichten: true` — ohne Schichten gibt es keine Wegleiste, der Bau bricht dann ab statt den
  Knopf still wegzulassen. Schichten gibt es heute nur auf Deutsch, also auch die Knöpfe.
- Der eine Knopf «Beispiel ansehen» der Seite bleibt, wie er ist (`WERKZEUG_IN_DER_APP`).

**Wächter:** `src/__tests__/erklaerseiteAppKnoepfe.test.js`. Er führt die Liste `ERWARTET`
(Seite → Teil → Ansicht). Wer einen Knopf dazugibt, trägt ihn dort ein; sonst wird der Test rot. Er prüft, dass
jedes Ziel in `VALID_VIEWS` steht und keine Umleitung ist (`UMLEITUNGEN`), und dass der Knopf in der gebauten
Seite im richtigen Teil steht. Im Bau selbst kann `hashRouter.js` nicht geladen werden, darum prüft das der Test.

## Erster Nutzer: `/krank-oder-verunfallt/`

Die Seite ist noch nicht gebaut. Beim Bau:

| Teil | `app.ansicht` | Vorschlag `app.text` |
|---|---|---|
| 2 (Unfall) | `unfallkrankheit` | «Was tun, und wer zahlt» |
| 3 (Krankheit) | `kvg` | «Franchise und Selbstbehalt im Blick» |
| 5 (IV) | `iv` | «Lohn, IV, Existenz, Entlastung» |

und dieselben drei Einträge in `ERWARTET` des Wächters. Alle drei Ansichten stehen in `VALID_VIEWS` und sind
keine Umleitung (geprüft 06.12.2026).

## Eingebaut (06.12.2026, Stebler Studios «Ja, die zwei klaren»)

- `/arbeitslosigkeit/` · 2 → `stelleverloren`, Text «Stelle verloren: RAV, Versicherungen, Vorsorge»
- `/krankenkasse/` · 6 → `kvgwechsel`, Text «Krankenkasse vergleichen und wechseln»

Im Durchgang der übrigen drei Vorschläge (06.12.2026) ebenfalls Ja, auch bei den beiden, die hier als «unsicher»
standen und gegen die Claude abgeraten hatte (EL Teil 1 handelt von den nötigen Renten, nicht von der IV;
AHV Teil 5 von EL, Hilflosenentschädigung und Pensionskasse, nicht von der Pflege durch Angehörige):

- `/krankenkasse/` · 3 → `kvg`, Text «Leistungen und Franchise»
- `/ergaenzungsleistungen/` · 1 → `iv`, Text «Krankheit und IV»
- `/ahv-pensionierung/` · 5 → `pflege`, Text «Angehörige pflegen»

## Die Vorschlagsliste, wie sie Stebler Studios vorlag (alle fünf eingebaut)

Nur Teile, deren Werkzeug **ein anderes** ist als das des Knopfs «Beispiel ansehen» der Seite. Wo es dasselbe wäre
(z. B. `/steuern/` Teil 3 → `tax`, `/sozialhilfe/` Teil 3 → `sozialhilfe`), bringt ein zweiter Knopf nichts.

| Seite · Teil | Ansicht | Warum | Sicherheit |
|---|---|---|---|
| `/arbeitslosigkeit/` · 2 «Beim RAV anmelden, und zwar früh» | `stelleverloren` | Der Ablauf «Stelle verloren» führt durch RAV, Versicherungen, Vorsorge — genau die Schritte des Teils | klar |
| `/krankenkasse/` · 6 «Warum zahlen andere weniger?» | `kvgwechsel` | «Vergleichen, wechseln, Frist sichern» ist die Handlung zum Teil | klar |
| `/krankenkasse/` · 3 «Warum gibt es Franchise und Selbstbehalt?» | `kvg` | Die Franchise-Übersicht der App; der Seiten-Knopf führt schon in die Versicherungs-Übersicht `praemien` | eher klar |
| `/ergaenzungsleistungen/` · 1 «Ohne Leistung der AHV oder IV gibt es keine EL» | `iv` | Wer noch keine IV-Rente hat, findet dort den Weg dahin | unsicher, Bezug nur indirekt |
| `/ahv-pensionierung/` · 5 «Was im Alter sonst noch zusteht» | `pflege` | Betreuungsgutschrift und Entlastung | unsicher, je nach Inhalt des Teils |

Nicht möglich: `/arbeitslosigkeit/` · 5 «Wenn die Taggelder aufgebraucht sind» → `aussteuerung`. Das ist in der
App eine **Umleitung** auf eine Sprungmarke in `stelleverloren`, keine eigene Ansicht. Ginge nur mit einer
Erweiterung um Sprungmarken (offen).

## Offen

- Sprungmarken (`#/kvg` mit Anker `franchise`) kann der Knopf noch nicht; die App kennt sie
  (`onNavigate('kvg', undefined, 'franchise')`), die Adresse dafür ist nicht geklärt.
- Übersetzungen: kommen mit den Schichten, wenn fr/it/en/rm gegengelesen sind.
