# Papercut-UI

Die Vorlagen zu allen Folientypen und Dashboard-Elementen liegen in [beispiele](../beispiele/).

## Präsentation erstellen

Kopiere `beispiele/praesentation.json` und passe Titel, Folien und Sprechzettel an. Führe im Repo-Stamm aus:

```sh
node papercut-ui/bauen-ui.js inhalt.json ausgabe.html
```

Der Befehl erzeugt die HTML-Datei und `ausgabe-sprechzettel.md`. Öffne die HTML-Datei im Browser. Pfeiltasten wechseln die Folie, **N** öffnet die Notizen und **F** das Vollbild. Bei Quizfolien ist `richtig` der Index ab null. Für fett formatierte Worte kannst du `**so**` schreiben.

Für gerenderte Papercut-Landschaften ergänze `--mit-bildern`. Für PDF ergänze `--pdf`. Ohne diese Optionen ist der Build als Node.js-Befehl ohne Browserinstallation nutzbar und verwendet eine CSS-Landschaft.

## Dashboard erstellen

Kopiere `beispiele/dashboard.json` und passe `tiles`, Kennzahlen und Aufgaben an:

```sh
node papercut-ui/bauen-dash.js dashboard.json ausgabe.html
```

Pfeiltasten oder die Navigation wechseln die Kachel. Die Aufgabenliste lässt sich per Enter öffnen. Erledigt-Markierungen speichert das Dashboard lokal im Browser. Auch das Dashboard akzeptiert `--mit-bildern`.

## Felder im Beispiel finden

| Was du ändern willst | Wo du es in der Vorlage findest |
| --- | --- |
| Titel und Sprechtext | In `praesentation.json` stehen `title` und `notes` direkt an der jeweiligen Folie. |
| Quizantworten | In der Quizfolie stehen `frage`, `antworten`, `richtig` und `erklaerung`. Bei drei Antworten sind die gültigen Indizes 0, 1 und 2. |
| Kennzahl und Trend | In `dashboard.json` stehen die Kennzahlen unter `tiles[].kpis`. Die Werte unter `trend` liefern die Reihe für die kleine Grafik. |
| Checkliste | `tiles[].items` enthält einfache Texte oder Objekte mit `text` und optional `meta`. |

Öffne nach dem Umbau mindestens die veränderte Folie und die veränderte Dashboard-Kachel. Markiere einen Testpunkt ab und lade die Seite erneut, um die Speicherung im Browser zu prüfen.

## Browser für optionale Exporte

Falls Chromium, Chrome oder Edge nicht automatisch gefunden wird, setze `PAPERCUT_BROWSER` auf den Pfad zur ausführbaren Browserdatei.
