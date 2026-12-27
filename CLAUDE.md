# Kontor

Dashboard der Werkbank Unverricht. Bündelt die Werkzeuge in den Bereichen Firma und Privat, zeigt Kennzahlen und sichert die Daten.

Live: <https://maikunverricht.github.io/Kontor/>

## Aufbau

- `index.html` ist das Dashboard. Jede Unterseite ist eine eigene `index.html`: `personal/`, `budgetplaner/`, `familienplan/`, `contribution/`, `prozess/`, `suche/`, `verlauf/`.
- `himmel/` enthält die gemeinsamen Dateien für Stil und Bewegung. **Alle Werkzeuge in den anderen Repos laden sie von hier**, eine Änderung wirkt sofort überall. Danach auch dort prüfen.
- `vendor/` enthält fremde Bibliotheken, nicht bearbeiten.
- Kein Build, kein Paketmanager, kein Server.
- Auftragsbuch, Stempeluhr, Auftragsstatus, Terminbuch, Rechnungsbuch, Belegbuch und ImmoOS haben eigene Repos und werden eingebettet. Neue Werkzeuge in `index.html` bei `APPS` (Firma) oder `PRIVAT` eintragen.
- Ohne Lizenz zeigt das Kontor nur den Bereich Privat. Das ist Absicht, kein Fehler. ImmoOS erscheint dort nur mit einer Lizenz, die `immoos` oder alle Werkzeuge umfasst (`OHNE_LIZENZ`); seine Daten sichert und lädt das Kontor trotzdem immer.
- `familienplan/` ist die einzige gepflegte Fassung des Familienplaners (Schlüssel `familienplan.v1`), das Repo Familienplaner leitet nur hierher weiter. Im Code stehen keine Namen, nur `e1`, `e2`, `k1`, `k2`. Wer dort speichert, geht über `save()`, damit Änderungen aus anderen Fenstern zusammengeführt werden.

## Daten

- Alle Werkzeuge liegen unter derselben Adresse und teilen sich den Browser-Speicher. Jeder Bestand hat genau ein Werkzeug, das ihn schreibt; die anderen lesen nur. Die Liste steht im Kommentar `WERKBANK-BUS` in `index.html`.
- Der Block `WERKBANK-BUS` steht gleichlautend in `index.html`, `personal/index.html`, Auftragsbuch und Stempeluhr; Änderungen überall nachziehen.
- Beträge rechnen immer mit dem Stundensatz aus dem Auftragsbuch (Auftrag vor Auftraggeber). Stunden × Satz muss den angezeigten Betrag ergeben.
- `wb-personal-stand` ist eine Lesekopie ohne Namen und Beträge. Das muss so bleiben.
- Die Verdienstgrenze für Minijobs steht als Tabelle je Jahr in `personal/index.html`; jedes neue Jahr dort nachtragen.

### „Alles sichern“

Ein neues Werkzeug fehlt in der Sicherung, bis es in `index.html` eingetragen ist:

- `SICHERBAR`: Muster der gesicherten `localStorage`-Schlüssel
- `SG_DBS`: gesicherte IndexedDB-Datenbanken
- `FREI_LADEN` (ohne Lizenz nutzbar) oder `kennungVonSchluessel` (mit Lizenz): sonst wird es zwar gesichert, aber nicht wieder geladen

Die Datei ist mit einem Passwort verschlüsselt (`sgVerschluesseln`, `sgEntschluesseln`). Ändert sich das Format, müssen ältere Dateien ladbar bleiben, auch die unverschlüsselten von vor dem 25.12.2026. Passwort und Schlüssel nie in `localStorage` oder in die Sicherung schreiben.

Danach Sichern und Laden einmal komplett durchspielen. Belege sind nicht enthalten, sie liegen im iCloud-Ordner des Belegbuchs.

## Aussehen

- Vor jeder Arbeit an der Oberfläche den Skill `werkbank-stil` lesen (`.claude/skills/werkbank-stil/SKILL.md`). Er ist die einzige Quelle für den gemeinsamen Stil aller Werkzeuge. Ändert sich der Stil, dort nachtragen.

## Arbeitsweise

- Antworten, Oberflächentexte, Kommentare und Commits auf Deutsch.
- Vor jedem Merge Darstellung **und** Funktion im Browser testen: Rechner und iPhone-Breite, hell und dunkel. Das iPhone ist das wichtigste Handy. Wurde nur in Chromium getestet, das dazusagen, denn Safari verhält sich anders.
- `main` ist live: GitHub Pages liefert den Stand nach dem Merge aus, es dauert einige Minuten. Deshalb über Branch und Pull Request arbeiten.
- Das Repo ist öffentlich. Keine echten Kunden-, Personal- oder Lohndaten, Stundensätze, Schlüssel oder Zugänge einchecken, auch nicht als Beispiel.
- Bei größeren Wünschen zuerst die offenen Punkte klären, dann bauen.
