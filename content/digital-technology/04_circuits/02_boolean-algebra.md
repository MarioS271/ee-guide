---
title: Schaltalgebra
description: Gleichungen vereinfachen und alles aus NAND bauen
weight: 2
slug: boolean-algebra
math: true
requires:
  - digital-technology/logic-gates
---

Jedes Gatter kostet Platz, Strom und Geld. Oft lässt sich eine Schaltung mit weniger Gattern bauen, die sich genau gleich verhält. Die Regeln dafür heißen **Schaltalgebra**.

## Die Grundregeln

Stell dir UND als zwei Schalter hintereinander vor und ODER als zwei Schalter nebeneinander. Dann sind die Regeln fast selbstverständlich:

| UND (hintereinander) | ODER (nebeneinander) |
|---|---|
| $A \cdot 0 = 0$ | $A + 0 = A$ |
| $A \cdot 1 = A$ | $A + 1 = 1$ |
| $A \cdot A = A$ | $A + A = A$ |
| $A \cdot \overline{A} = 0$ | $A + \overline{A} = 1$ |

Zum Beispiel $A \cdot \overline{A}$: Zwei Schalter hintereinander, von denen immer genau einer offen ist. Da fließt nie etwas.

## Rechengesetze

Vertauschen (Kommutativgesetz):

$$
A \cdot B = B \cdot A
$$

Zusammenfassen (Assoziativgesetz):

$$
(A \cdot B) \cdot C = A \cdot (B \cdot C)
$$

Ausmultiplizieren (Distributivgesetz):

$$
A \cdot (B + C) = A \cdot B + A \cdot C
$$

Die ersten beiden gelten genauso für ODER. Das Distributivgesetz gibt es auch **umgekehrt**, und das kennst du aus der gewöhnlichen Algebra nicht:

$$
A + B \cdot C = (A + B) \cdot (A + C)
$$

## De Morgan

„Nicht (beide)“ ist dasselbe wie „mindestens einer nicht“:

$$
\overline{A \cdot B} = \overline{A} + \overline{B}
$$

„Nicht (einer von beiden)“ ist dasselbe wie „beide nicht“:

$$
\overline{A + B} = \overline{A} \cdot \overline{B}
$$

Merksatz: **Strich auftrennen, Zeichen tauschen.** Das gilt auch für mehr Eingänge.

## Alles aus NAND

Mit De Morgan lässt sich jedes UND, ODER und NICHT aus NAND-Gattern bauen (genauso aus NOR). Eine ganze Schaltung kann also aus **einer einzigen Sorte** Bausteine bestehen.

{{< diagram "digital-technology/circuits/logic-nand" >}}

Beim ODER sieht man De Morgan am Werk:

$$
A + B = \overline{\overline{A + B}} = \overline{\overline{A} \cdot \overline{B}}
$$

Zweimal invertieren ändert nichts, und der innere Strich lässt sich auftrennen. Rechts steht ein NAND mit zwei invertierten Eingängen.

## Jetzt du

**Aufgabe 1:** Vereinfache $X = A \cdot B + A \cdot \overline{B}$.

{{% details title="Lösung" closed="true" %}}
$$
X = A \cdot (B + \overline{B}) = A \cdot 1 = A
$$
Aus drei Gattern und einem Inverter wird ein Stück Draht.
{{% /details %}}

**Aufgabe 2:** Schreibe $X = A + \overline{B \cdot C}$ so um, dass nur NAND nötig ist.

{{% details title="Lösung" closed="true" %}}
$$
X = \overline{\overline{A + \overline{B \cdot C}}} = \overline{\overline{A} \cdot (B \cdot C)}
$$
Man braucht ein NAND als Inverter für den ersten Eingang, ein NAND mit nachfolgendem Inverter für das Produkt und am Ende ein NAND.
{{% /details %}}
