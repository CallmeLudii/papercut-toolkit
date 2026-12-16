# Papercut-Generator

Öffne [papercut-generator.html](papercut-generator.html) im Browser. Wähle ein Format und eine Farbwelt. **Neu würfeln** variiert die Landschaft. Derselbe Seed mit denselben Einstellungen liefert dieselbe Bildkomposition. **PNG speichern** lädt die Grafik herunter.

## Export aus der Kommandozeile

Die Befehle brauchen Node.js und Chrome, Edge oder Chromium. Bei einem abweichenden Browserpfad setze `PAPERCUT_BROWSER`.

```sh
node papercut-generator/erstellen.js grafiken/folie.png format=folie seed=5 theme=morgen
node papercut-generator/erstellen.js grafiken/vergleich.png format=folie sheet=1,2,3,4
```

Verfügbare Formate sind `folie`, `banner`, `linkedin`, `quadrat` und `hochkant`. Für ein Vorschau-Blatt verwende `sheet` mit zwei bis zwölf Seeds.

## Grafik reproduzieren

Notiere neben dem Seed auch das Format, die Farbwelt und angepasste Regler. Der Seed bestimmt nur die Zufallsverteilung innerhalb der gewählten Einstellungen. Für Varianten mit denselben Grundparametern eignen sich zwei bis zwölf Seeds auf einem Vorschau-Blatt.

| Format | Auflösung des CLI-PNG |
| --- | --- |
| `folie` | 1920 × 1080 |
| `banner` | 1800 × 600 |
| `linkedin` | 1584 × 396 |
| `quadrat` | 1080 × 1080 |
| `hochkant` | 1080 × 1920 |
