---
name: werkbank-stil
description: Gemeinsamer Stil von Kontor und den Werkbank-Werkzeugen. Vor jeder Arbeit an der Oberfläche lesen, also bei neuen Seiten oder Werkzeugen und bei Änderungen an Farben, Knöpfen, Karten, Layout oder Animationen.
---

# Werkbank-Stil

## Richtung

Sachlich und hell, aber nicht schlicht. Tiefe entsteht durch Ebenen: weiße Karten liegen auf dem Grund, Umschalter liegen als Mulde darin, Knöpfe haben einen Körper.

- **Kompakt.** Kopf einzeilig, Karten nur so hoch wie ihr Inhalt, keine großen Werbetitel.
- **Volle Breite.** Werkzeuge laufen randlos über den ganzen Bildschirm, ohne Rahmen.
- **Überall gleich.** Ein Baustein sieht in jedem Werkzeug gleich aus.
- **Hell ist Standard**, dunkel muss ebenso funktionieren.
- Große Zahlen und Titel in Archivo, leicht (300). Keine Etiketten in Großbuchstaben.
- Nicht „spacig“: keine Leuchtkugeln, Raster oder Neonfarben.

Ausgenommen sind Familienplaner, `Kontor/familienplan/` und die Startseite WerkbankUnverricht. Sie haben bewusst einen eigenen Stil.

## Einbinden

Drei gemeinsame Dateien liegen in `Kontor/himmel/`. Jede Seite lädt alle drei vor `</head>`, nach dem eigenen Stylesheet:

```html
<script src="../Kontor/himmel/himmel.js" defer></script>
<link rel="stylesheet" href="../Kontor/himmel/form.css">
<script src="../Kontor/himmel/bewegung.js" defer></script>
```

Unterseiten im Kontor-Repo verwenden `../himmel/` statt `../Kontor/himmel/`.

| Datei | Aufgabe |
|---|---|
| `himmel.js` | Himmelsfoto im Kopf nach Tageszeit, Durchsichtigkeit im Kontor, Hell/Dunkel vom Kontor übernehmen |
| `form.css` | Knöpfe, Umschalter und Leisten mit Körper |
| `bewegung.js` | Halten zum Löschen, Fortschritt im Knopf, gleitende Auswahl, Menüs aus dem Knopf |

Dazu kommt am Ende des Stylesheets der CSS-Block „Werkbank-Leitstand · gemeinsamer Stil“. Für ein neues Werkzeug aus `Auftragsbuch/index.html` kopieren und unverändert lassen. Eigenes gehört in den Abschnitt „Anpassung für dieses Werkzeug“ darunter. Eine Änderung am gemeinsamen Block in allen Werkzeugen nachziehen. ImmoOS hat stattdessen einen eigenen Block, ebenso das Dashboard selbst (`Kontor/index.html`) und `Kontor/personal/`.

## Farben und Flächen

Immer die Variablen verwenden, nie feste Farbwerte. Die Werte stehen im Leitstand-Block (`--k-…`) und in `form.css` (`--f-…`), jeweils für hell und dunkel.

| Zweck | Variable |
|---|---|
| Seitengrund, Karte | `--k-grund`, `--k-karte` |
| Mulde für Umschalter und Listen | `--k-mulde`, `--k-mulde-tief`, Schatten `--k-innen` |
| Schrift, von stark bis schwach | `--k-tinte`, `--k-tinte-2`, `--k-tinte-3` |
| Schatten, von flach bis hoch | `--k-s1`, `--k-s2`, `--k-s3` |
| Rundung groß, klein | `--k-r`, `--k-r-s` |

## Bausteine

- **Hauptknopf:** `.pill.primary`, blau auf gestapelten Lagen, höchstens einer je Ansicht. Ältere Kommentare nennen eine dunkle Pille; seit dem 23.12.2026 gilt Blau aus `form.css`.
- **Weitere Knöpfe:** `.pill`, klein `.pill.sm`.
- **Kopfzeile im Kontor:** nur Logo, Umschalter Firma/Privat (`#bereichWahl`), Uhrzeit und der Menüknopf (`#km`). Der Umschalter ersetzt die Überschrift; gibt es nur einen Bereich, steht dort dessen Name. Neue Funktionen kommen als `.km-z` in sein Menü, nicht als weiterer Knopf in den Kopf. Der Ring am Knopf zeigt das Sichern, der Punkt eine Sicherung, die älter als sieben Tage ist.
- **Kopf beim Scrollen:** kein deckender Balken. Der Himmel bleibt hinter dem Kopf stehen und läuft unten weich aus (`.nav::before`).
- **Reiterleiste im Kontor:** bis 900 px unten, gewölbte Bahn mit blauer Kugel für den aktiven Reiter, Name darunter; alle Reiter passen ohne Rollen nebeneinander. Darüber liegt die Bahn im Kopf. Maße stehen in `DOCK`.
- **Übersicht „Meine Firma“:** beantwortet nur drei Fragen: was läuft, was ist heute zu tun, wo wartet Geld. Dort steht nie ein Geldbetrag, nur Anzahl und Stunden. Neue Hinweise kommen als Posten in „Heute wichtig“ (`faPosten`), nicht als eigene Karte.
- **Zugangskarte (`#ueUhr`):** Die Uhr der Übersicht ist eine Karte am Band mit Kartenleser. Auf den Leser ziehen stempelt ein, zurückziehen stempelt aus; jeder Weg geht auch mit einem Tipp auf das Ziel. Jeder Auftraggeber hat Farbe (`faFarbe`) und Muster. Der Leser zeigt den Zustand über die Leuchte: blau bereit, grün läuft, gelb Pause oder offene Zeit. Karte und Leser gibt es nur hier.
- **Gold** nur für Zeit (Stempeluhr) und Lizenz.
- **Umschalter:** `.seg` oder `.tb-seg`; die aktive Wahl trägt `aria-pressed="true"` oder `aria-selected="true"`.
- **Schrift auf dem Himmel:** Bei `html[data-himmel-dunkel]` muss sie hell sein.
- **Tippflächen** auf Touch-Geräten mindestens 40 px hoch, auch kleine Pillen (`form.css`).
- **Eingabefelder** auf Touch-Geräten mit 16 px Schrift, sonst vergrößert das iPhone beim Antippen die Seite.
- **Beispielband** am Handy im Seitenfluss unter der Einleitung, nicht schwebend über dem Inhalt.

## Bewegung

- **Löschen ohne Rückweg:** Knopf gedrückt halten. Neue Löschknöpfe in `bewegung.js` in der Liste `HALTEN` eintragen.
- **Löschen mit „Rückgängig“:** ein einfacher Tipp genügt.
- **Rückfrage** nur, wenn sie Folgen nennt, zum Beispiel „samt 3 Aufträgen“.
- **Esc bei angefangener Eingabe** fragt „Eingaben verwerfen?“ (`bewegung.js`). Ein unberührter Dialog schließt sofort.
- **Datei ersetzt den Bestand:** vorher fragen und beide Umfänge nennen. Dateien eines anderen Werkzeugs abweisen.
- **Längere Vorgänge:** `WBBewegung.fortschritt(knopf)` mit `setze(0…100)`, `fertig()` und `abbruch()`.
- „Bewegung reduzieren“ immer beachten.

## Im Kontor eingebettet

Ein eingebettetes Werkzeug setzt die Klasse `eingebettet` an `<html>` und blendet dann eigenen Hintergrund und Markenzeile aus (ImmoOS und `Kontor/personal/` haben das nicht). Jede Seite einzeln **und** im Kontor prüfen.

## Prüfen

1. Rechner und iPhone-Breite, jeweils hell und dunkel, ohne Fehler in der Konsole.
2. Einzeln geöffnet und im Kontor eingebettet.
3. Kein seitliches Scrollen; Schrift auf Himmel und Karten gut lesbar.
4. Die geänderte Funktion wirklich bedienen, nicht nur ansehen.
5. Neben einem anderen Werkzeug vergleichen: Kopf, Knöpfe und Karten müssen übereinstimmen.
