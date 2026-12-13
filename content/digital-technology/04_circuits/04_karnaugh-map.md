---
title: KV-Diagramm
description: Schaltfunktionen grafisch vereinfachen
weight: 4
slug: karnaugh-map
math: true
requires:
  - digital-technology/circuit-synthesis
---

Drei Sensoren, eine Lampe, und die [Schaltungssynthese]({{< digital-technology "circuit-synthesis" >}}) liefert dir fünf lange Terme, also eine Handvoll Gatter. Oft geht dasselbe mit zwei. Die DNF ist immer richtig, aber selten die kürzeste.

## Die Idee

Zwei Terme, die sich nur in **einer** Variablen unterscheiden, lassen sich zusammenfassen:

$$
A \cdot B + A \cdot \overline{B} = A \cdot (B + \overline{B}) = A
$$

Ob $B$ 0 oder 1 ist, spielt keine Rolle, also fällt $B$ weg. Solche Paare mit der [Schaltalgebra]({{< digital-technology "boolean-algebra" >}}) zu suchen ist mühsam. Das **KV-Diagramm** (Karnaugh-Veitch) ordnet die Wahrheitstabelle so an, dass Paare **nebeneinander** liegen und man sie sieht. Es eignet sich bis etwa 6 Eingänge. Für mehr gibt es Rechenverfahren wie Quine-McCluskey oder Espresso.

## Aufbau

Ein Diagramm für $n$ Eingänge hat $2^n$ Felder, eines je Zeile der Wahrheitstabelle. Am Rand stehen die Werte in der Reihenfolge **00, 01, 11, 10** (Gray-Code). So ändert sich von Feld zu Feld immer nur ein Bit, auch vom letzten zurück zum ersten.

## Beispiel

$X$ ist 1 für die Eingänge $ABC$ = 000, 001, 100, 101 und 111.

{{< diagram "digital-technology/circuits/kv-three" >}}

{{< callout type="info" >}}
**Die Regeln für Blöcke**

1. Alle Einsen müssen in mindestens einem Block liegen, Nullen in keinem.
2. Ein Block ist ein Rechteck mit 1, 2, 4, 8, … Feldern.
3. Jeden Block **so groß wie möglich** machen und so wenige Blöcke wie möglich verwenden.
4. Blöcke dürfen sich überlappen und über den Rand hinaus auf der anderen Seite weitergehen.
5. Diagonal gibt es nicht.
{{< /callout >}}

Aus jedem Block liest du einen Term ab: Nur die Variablen, die **im ganzen Block gleich** bleiben, kommen vor, verneint, wenn sie dort 0 sind.

- Der Viererblock (rot) hat überall $B = 0$: Term $\overline{B}$.
- Der Zweierblock (grün) hat $A = 1$ und $C = 1$: Term $A \cdot C$.

$$
X = \overline{B} + A \cdot C
$$

Aus fünf Termen mit je drei Variablen sind zwei kurze geworden.

## Warum groß

Jede Verdopplung eines Blocks streicht eine Variable. Zwei Felder nebeneinander, die man einzeln lässt, kosten unnötige Gatter. Bei $X = A + \overline{A} \cdot B$ wurde der zweite Block zu klein gewählt: Er darf mit einem schon verwendeten Feld überlappen, dann lautet er nur $B$, und es ist $X = A + B$.

## Jetzt du

**Aufgabe 1:** Eine Rakete hat drei Sensoren für einen Fehler. Damit ein defekter Sensor nicht allein den Start abbricht, soll $X = 1$ werden, wenn **mindestens zwei** melden. Finde die kürzeste Funktion.

{{% details title="Lösung" closed="true" %}}
Einsen stehen bei 011, 101, 110 und 111. Drei Zweierblöcke, die sich alle im Feld 111 überlappen:
$$
X = A \cdot B + A \cdot C + B \cdot C
$$
{{% /details %}}

**Aufgabe 2:** Vier Eingänge, $X = 1$ genau in den vier Eckfeldern des Diagramms. Wie lautet die Funktion, wenn die Zeilen $AB$ und die Spalten $CD$ sind?

{{% details title="Lösung" closed="true" %}}
Über die Ränder hinweg bilden die vier Ecken **einen** Block. In ihm sind $B$ und $D$ immer 0:
$$
X = \overline{B} \cdot \overline{D}
$$
{{% /details %}}
