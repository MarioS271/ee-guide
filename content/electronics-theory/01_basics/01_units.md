---
title: Einheiten und Vorsätze
description: Was k, m und µ bedeuten und wie man damit rechnet
weight: 1
slug: units
math: true
---

Auf einem Widerstand steht 4,7 kΩ, im Datenblatt 20 mA, auf dem Kondensator 100 nF. Die Buchstaben davor ersparen dir lange Reihen von Nullen.

## Die Vorsätze

| Vorsatz | Zeichen | Faktor |
|---|---|---|
| Tera | T | $10^{12}$ |
| Giga | G | $10^{9}$ |
| Mega | M | $10^{6}$ |
| Kilo | k | $10^{3}$ |
| — | | $1$ |
| Milli | m | $10^{-3}$ |
| Mikro | µ | $10^{-6}$ |
| Nano | n | $10^{-9}$ |
| Piko | p | $10^{-12}$ |
| Femto | f | $10^{-15}$ |

Zwischen zwei Zeilen liegt immer der Faktor 1000. Groß- und Kleinschreibung zählt: **M** ist eine Million, **m** ein Tausendstel.

## Umrechnen

Ersetze den Vorsatz durch seinen Faktor, dann kann nichts schiefgehen:

$$
200\,\mathrm{mA} = 200 \cdot 10^{-3}\,\mathrm{A} = 0{,}2\,\mathrm{A}
$$

Steht die Einheit **im Nenner**, dreht sich die Wirkung des Vorsatzes um:

$$
1\,\frac{\mathrm{V}}{\mathrm{mm}} = \frac{1\,\mathrm{V}}{10^{-3}\,\mathrm{m}} = 1000\,\frac{\mathrm{V}}{\mathrm{m}}
$$

## Zwei praktische Paare

| Rechnung | Ergebnis |
|---|---|
| V geteilt durch kΩ | mA |
| mA mal kΩ | V |

## Jetzt du

**Aufgabe:** An 4,7 kΩ fließen 2 mA. Welche Spannung liegt an?

{{% details title="Lösung" closed="true" %}}
$$
U = R \cdot I = 4{,}7\,\mathrm{k\Omega} \cdot 2\,\mathrm{mA} = 9{,}4\,\mathrm{V}
$$
{{% /details %}}
