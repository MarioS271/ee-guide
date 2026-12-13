---
title: Schaltungen entwerfen
description: Von der Aufgabe über die Wahrheitstabelle zur Schaltung
weight: 3
slug: circuit-synthesis
math: true
requires:
  - digital-technology/boolean-algebra
  - digital-technology/circuit-analysis
---

Ein Aufzug darf nur fahren, wenn die Tür zu ist, er nicht überladen ist und jemand den Knopf drückt. Wie wird aus diesem Satz eine Schaltung? Dieser Weg heißt **Schaltungssynthese**.

## Die Schritte

1. Die Aufgabe **vollständig und widerspruchsfrei** formulieren.
2. Festlegen, was 0 und 1 bei jedem Ein- und Ausgang bedeuten.
3. Die Wahrheitstabelle aufstellen.
4. Daraus die Gleichung ablesen und die Schaltung zeichnen.

Beim Aufzug: Tür zu = 1, Überlast = 1, Knopf gedrückt = 1, Fahren = 1.

| Tür zu | Überlast | Knopf | Fahren |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | **1** |
| 1 | 1 | 0 | 0 |
| 1 | 1 | 1 | 0 |

Nur eine Zeile erlaubt das Fahren:

$$
\text{Fahren} = \text{Tür zu} \cdot \overline{\text{Überlast}} \cdot \text{Knopf}
$$

{{< diagram "digital-technology/circuits/logic-lift" >}}

## Disjunktive Normalform (DNF)

Gibt es mehrere Zeilen mit einer 1, gehst du so vor:

- Nimm jede Zeile mit **Ausgang 1**.
- Verknüpfe ihre Eingänge mit **UND**. Steht dort eine 0, wird der Eingang invertiert.
- Verknüpfe die Zeilen mit **ODER**.

Jeder UND-Term trifft genau seine eine Zeile, und das ODER sammelt alle Treffer ein.

## Konjunktive Normalform (KNF)

Umgekehrt geht es auch:

- Nimm jede Zeile mit **Ausgang 0**.
- Verknüpfe ihre Eingänge mit **ODER**. Steht dort eine 1, wird der Eingang invertiert.
- Verknüpfe die Zeilen mit **UND**.

Jeder ODER-Term ist nur in seiner einen Zeile 0 und verbietet damit genau diese. Nimm die Form, die weniger Zeilen braucht: die DNF bei wenigen Einsen, die KNF bei wenigen Nullen.

## Beispiel: der Halbaddierer

Zwei Bits addieren ergibt eine **Summe** $S$ und einen **Übertrag** $\ddot{U}$ in die nächste Stelle:

| $A$ | $B$ | $\ddot{U}$ | $S$ |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

Die DNF für die Summe:

$$
S = \overline{A} \cdot B + A \cdot \overline{B}
$$

Das ist ein XOR. Der Übertrag hat nur eine Zeile mit 1:

$$
\ddot{U} = A \cdot B
$$

{{< diagram "digital-technology/circuits/half-adder" >}}

Mit diesen zwei Gattern beginnt jedes Rechenwerk.

## Jetzt du

**Aufgabe:** Bestimme DNF und KNF zu dieser Tabelle und vereinfache.

| $A$ | $B$ | $X$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

{{% details title="Lösung" closed="true" %}}
DNF:
$$
X = A \cdot \overline{B} + A \cdot B
$$
KNF:
$$
X = (A + B) \cdot (A + \overline{B})
$$
Beides ergibt vereinfacht:
$$
X = A
$$
Das siehst du auch direkt in der Tabelle.
{{% /details %}}
