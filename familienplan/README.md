# Familienplan

Interaktiver Familienplaner für zwei Erwachsene und zwei Kinder: eine einzige HTML-Datei, keine Installation. Gedacht für ein iPad als Wanddisplay, nutzbar auch auf iPhone und Desktop.

Live: <https://maikunverricht.github.io/Kontor/familienplan/>

## Bereiche

| Bereich | Inhalt |
|---|---|
| ⏱️ **Heute** | Einstiegsbildschirm: Termine, Aufgaben, Essen und die offenen Routinen des Tages auf einen Blick |
| 📅 **Woche** | Wochenkalender mit Terminen, Personen-Zuordnung und Fahrdienst (hin/zurück); im Querformat lassen sich Termine per Ziehen und Ablegen verschieben |
| 🍽️ **Küche** | Einkauf, Essen und Vorrat hinter einem Umschalter — Einkaufszettel mit Artikelstamm, Wochen-Essensplan, Vorratsbestand |
| 👨‍👩‍👧‍👦 **Kinder** | Tagesroutinen (früh, mittags, abends), Kindmodus, Punkte und Belohnungen sowie der Schulbereich mit Stundenplan, Ferien, Elternbriefen und Packliste |
| ⚙️ **Mehr** | Familie (Namen, Farben, Fotos), Töne, PIN, Anzeige, Budget und die Datensicherung |

## Kindmodus

Vollbildansicht für die Kinder, bedienbar ohne Lesen: große Symbolkacheln, Rückmeldung beim Abhaken, Punkte für erledigte Routinen. Verlassen nur über die PIN, die unter **Mehr → Einstellungen** gesetzt wird.

Punkte lassen sich gegen Belohnungen einlösen. Belohnungen und ihre Preise werden im Bereich Kinder gepflegt; voreingestellt sind unter anderem Kinoabend (50), Kuchen backen und eine extra Vorlesegeschichte (10).

## Budget

Unter **Mehr → Budget**, nur mit PIN erreichbar (dieselbe PIN wie für den Kindmodus; ist noch keine gesetzt, wird sie beim ersten Öffnen festgelegt). Nach fünf Minuten ohne Bedienung oder beim Verlassen sperrt sich der Bereich wieder. Kein Betrag erscheint in Heute, Woche, Küche oder im Kindmodus.

- **Feste Einnahmen und Ausgaben** — Gehalt, Miete, Versicherungen, Abos; monatlich, viertel-, halbjährlich oder jährlich. Eine Betragsänderung gilt ab dem angezeigten Monat, frühere Monate bleiben unverändert.
- **Einzelne Ausgaben** — Betrag eintippen, Kategorie antippen, eintragen. Antippen ändert, gedrückt halten löscht; „Rückgängig“ nimmt die letzten Schritte zurück.
- **Kategorien** mit optionalem Monatsbudget; eine Überschreitung wird mit ⚠ und Betrag angezeigt.
- **Monatsübersicht** mit Saldo und Vormonat; für nicht monatliche Posten wird die nötige monatliche Rücklage ausgewiesen.
- **Küche → Einkauf:** „Bezahlten Einkauf ins Budget“ trägt den Betrag ohne PIN als Lebensmittel ein, zeigt dort aber keinen Budgetstand.

Beträge werden als ganze Cent gespeichert. Einen Abruf von Kontoumsätzen bei der Bank gibt es nicht — ohne Server nicht möglich.

## Daten und Sicherung

Alle Daten bleiben lokal im Browser (`localStorage`) — sie sind an das jeweilige Gerät gebunden.

Für den Abgleich zwischen iPad, iPhone und Mac dient **Mehr → In iCloud Drive sichern**: Beim Sichern öffnet sich das Teilen-Menü, dort „In Dateien sichern" und einen Ordner in iCloud Drive wählen. Auf dem anderen Gerät dieselbe Datei über **Aus iCloud Drive laden** einlesen — das ersetzt den dortigen Stand vollständig. Der Bereich zeigt an, wann zuletzt gesichert wurde und ob es seitdem Änderungen gab.

**Termine** lassen sich als ICS-Datei importieren und exportieren, etwa aus einem geteilten iCloud-Kalender. Ein laufender Zweiwege-Abgleich mit dem Apple-Kalender ist ohne Server nicht möglich.

**Einkaufszettel → Apple Erinnerungen:** Die Übergabe läuft über einen Kurzbefehl, der genau `Einkauf übernehmen` heißen muss. In der Kurzbefehle-App anlegen: Eingabe als Text zulassen, „Text teilen" am Anfang. Die Rückrichtung — aus Erinnerungen zurück in den Planer — gibt es nicht.

**Mehrere Fenster:** Ist der Planer im selben Browser mehrfach offen, werden die Änderungen zusammengeführt.

**Hinweis:** Erinnerungen klingeln nur, solange die Seite im Browser geöffnet ist. Ohne geöffnete Seite gibt es keine Benachrichtigung.

Beim ersten Start sind Demodaten hinterlegt, damit die Bereiche nicht leer wirken.
