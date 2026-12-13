---
title: Schaltungen analysieren
description: Von der Gatterschaltung zur Gleichung und Tabelle
weight: 1
slug: circuit-analysis
math: true
requires:
  - digital-technology/logic-gates
---

Vor dir liegt ein Plan mit mehreren Gattern. Wann ist der Ausgang 1? Das herauszufinden heißt **Schaltungsanalyse**: Du bestimmst die Gleichung und die Wahrheitstabelle.

{{< diagram "digital-technology/circuits/logic-analysis" >}}

## Von links nach rechts

Geh Gatter für Gatter durch und schreib an jeden Ausgang, was dort anliegt:

1. $A$ geht durch ein NICHT: $\overline{A}$
2. Das UND verknüpft es mit $B$: $Y = \overline{A} \cdot B$
3. Das zweite NICHT dreht alles um:

$$
X = \overline{Y} = \overline{\overline{A} \cdot B}
$$

Für die Tabelle rechnest du dieselben Schritte für jede Kombination durch:

| $A$ | $B$ | $\overline{A}$ | $Y$ | $X$ |
|---|---|---|---|---|
| 0 | 0 | 1 | 0 | **1** |
| 0 | 1 | 1 | 1 | **0** |
| 1 | 0 | 0 | 0 | **1** |
| 1 | 1 | 0 | 0 | **1** |

Die Zwischenspalten kosten ein bisschen Platz und ersparen dir die meisten Fehler.

## Was zuerst gerechnet wird

Aus einer Gleichung ohne Klammern muss eindeutig eine Schaltung entstehen. Deshalb gilt eine Reihenfolge:

1. NICHT
2. UND
3. ODER
4. XOR

$X = A + B \cdot C$ bedeutet also: Zuerst $B$ und $C$ mit UND, dann das Ergebnis mit $A$ durch ein ODER. Ein langer Strich über mehreren Zeichen wirkt wie eine Klammer: Erst alles darunter ausrechnen, dann invertieren.

## Jetzt du

**Aufgabe 1:** Erstelle die Tabelle zu $X = A + B \cdot C$.

{{% details title="Lösung" closed="true" %}}
| $A$ | $B$ | $C$ | $B \cdot C$ | $X$ |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 | 1 |
| 1 | 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 | 1 |
{{% /details %}}

**Aufgabe 2:** Für welche Eingänge ist $X = \overline{A + B} \cdot C$ gleich 1?

{{% details title="Lösung" closed="true" %}}
Der linke Teil ist nur 1, wenn beide Eingänge darin 0 sind. Zusätzlich muss der dritte Eingang 1 sein. Es gibt also nur eine Zeile:
$$
A = 0 \qquad B = 0 \qquad C = 1
$$
{{% /details %}}
