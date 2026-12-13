# EE Guide

Ein Nachschlagewerk zur Elektrotechnik:

- **Theorie** zu Elektronik, Digitaltechnik und Netzwerktechnik, nach Wissensstufen geordnet
- **Formelsammlung** mit Suche, Einheiten und Umformungen
- **Bauteile**: Schaltzeichen, per Klick als SVG kopierbar

Die Seite ist mit [Hugo](https://gohugo.io) und dem Theme [Hextra](https://github.com/imfing/hextra) gebaut.

## Starten

Du brauchst Python 3 und Docker. Hugo läuft im Container, auf deinem Rechner wird es nicht installiert.

```sh
python3 build-and-view.py
```

Die Seite läuft dann unter <http://localhost:1313> und lädt bei Änderungen neu. Neue Ordner unter `static/`, `data/` oder `content/` erfordern einen Neustart. Beim ersten Start wird das Theme nach `.hugo_cache/` geladen.

| Option | Wirkung |
|---|---|
| `--port 8080` | anderer Port |
| `--no-open` | Browser nicht öffnen |
| `--drafts` | Entwürfe mit `draft: true` anzeigen |
| `--build-only` | statische Seite nach `public/` bauen |

## Inhalte schreiben

### Theorieseite

Eine Seite liegt in einem Themenordner, z. B. `content/electronics-theory/01_basics/04_ohms-law.md`:

```yaml
---
title: Das ohmsche Gesetz
description: Wie Strom, Spannung und Widerstand zusammenhängen
weight: 4          # Reihenfolge innerhalb des Themas
slug: ohms-law     # Adresse ohne Nummer
math: true
requires:          # Seiten, die man vorher kennen sollte
  - electronics-theory/current-and-voltage
  - electronics-theory/resistance
---
```

Seiten ohne Thema, etwa die Einführung eines Bereichs, liegen direkt im Bereichsordner. Ein Themenordner heißt `NN_name` und braucht eine `_index.md`; `weight` (gleich der Nummer) bestimmt die Reihenfolge und damit die Farbe, `slug` ist die Adresse ohne Nummer:

```yaml
---
title: Grundlagen
weight: 1
slug: basics
sidebar:
  open: true
---

{{< categories >}}
```

Bausteine im Text:

| Schreibweise | Wirkung |
|---|---|
| `[Text]({{< electronics-theory "ohms-law" >}})` | Link auf eine Seite; der Name des Bausteins ist der Bereichsordner |
| `{{< diagram "electronics-theory/dc-networks/series" >}}` | Zeichnung aus `assets/diagrams/electronics-theory/dc-networks/series.svg` |
| `$$ … $$`, `$ … $` | Formel (LaTeX) |

### Formel

Die Formeln stehen in `data/formulas/<Thema>/<Unterthema>.yml`, die Einheiten in `data/units.yml`. Variablen werden als `«name»` geschrieben, damit beim Darüberfahren die Einheit erscheint. Alle Felder sind am Anfang von `layouts/shortcodes/formulas.html` beschrieben.

### Bauteil

Lege das Schaltzeichen als SVG in `assets/symbols/` und trage es in `data/components.yml` ein.

## Lizenz

[GPLv3](LICENSE). Die verwendeten Fremdkomponenten und ihre Lizenzen stehen in [third-party-licenses](third-party-licenses/README.md).
