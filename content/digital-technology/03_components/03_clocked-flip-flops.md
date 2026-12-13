---
title: Getaktete Flip-Flops
description: Takt, Pegel- und Flankensteuerung, D-, JK- und E-Flip-Flop
weight: 3
slug: clocked-flip-flops
math: true
requires:
  - digital-technology/flip-flops
  - digital-technology/ic-characteristics
---

In einem Rechner sollen Tausende Speicher gleichzeitig neue Werte übernehmen, und zwar erst, wenn alle [Glitches]({{< digital-technology "ic-characteristics" >}}) abgeklungen sind. Dafür gibt es ein gemeinsames Startsignal: den **Takt**.

## Der Takt

Der Takt (*clock*, CLK) ist ein Rechtecksignal, das gleichmäßig zwischen 0 und 1 wechselt. Ein getaktetes [Flip-Flop]({{< digital-technology "flip-flops" >}}) beachtet seine Eingänge nur dann, wenn der Takt es erlaubt. Es gibt zwei Arten:

| Art | übernimmt | Symbol am CLK-Eingang |
|---|---|---|
| zustandsgesteuert | solange der Takt 1 (oder 0) ist | ohne Zeichen |
| flankengesteuert | nur im Moment des Wechsels | Dreieck |

Eine **steigende Flanke** ist der Wechsel von 0 auf 1, eine **fallende** der von 1 auf 0. Ein Kreis vor dem Eingang bedeutet: low-aktiv beziehungsweise fallende Flanke. Einflankengesteuerte FFs reagieren auf eine der beiden, zweiflankengesteuerte auf beide.

Zustandsgesteuert ist wie eine offene Tür: Solange sie offen ist, kommt jede Änderung durch. Flankengesteuert ist wie ein Foto: Festgehalten wird nur der Augenblick des Auslösens.

## D-Flip-Flop

Es hat einen Dateneingang $D$. Beim Takt wird $Q$ gleich $D$, sonst bleibt $Q$ stehen.

{{< diagram "digital-technology/components/d-timing" >}}

Beim zustandsgesteuerten FF folgt $Q$ dem Eingang, solange CLK 1 ist. Beim flankengesteuerten ändert sich $Q$ nur an den steigenden Flanken. Ein verbotener Zustand kann nicht auftreten, weil es nur einen Eingang gibt.

## JK-Flip-Flop

Es ist ein RS-Flip-Flop, bei dem auch die Kombination 1 1 etwas Sinnvolles tut ($J$ = *jump*, setzen; $K$ = *kill*, löschen):

| $J$ | $K$ | $Q$ nach der Flanke |
|---|---|---|
| 0 | 0 | wie vorher |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | **umgekehrt** (*toggle*) |

Mit $J = K = 1$ wechselt $Q$ bei jeder Flanke. Am Ausgang entsteht so die **halbe Frequenz** des Takts. Hängt man mehrere hintereinander, zählen sie binär.

## E-Flip-Flop

Ein seltener Typ mit zwei Eingängen $E_1 E_2$, verwendet in asynchronen Zählern:

| $E_1$ | $E_2$ | $Q$ |
|---|---|---|
| 0 | 0 | wie vorher |
| 0 | 1 | 0 |
| 1 | 0 | 1 |
| 1 | 1 | wie vorher |

## Jetzt du

**Aufgabe 1:** Ein JK-FF mit $J = K = 1$ bekommt 8 MHz Takt. Welche Frequenz hat $Q$? Und welche der Ausgang eines zweiten, gleichen FFs dahinter?

{{% details title="Lösung" closed="true" %}}
$$
f_1 = \frac{8\,\mathrm{MHz}}{2} = 4\,\mathrm{MHz}
$$
$$
f_2 = \frac{4\,\mathrm{MHz}}{2} = 2\,\mathrm{MHz}
$$
{{% /details %}}

**Aufgabe 2:** $D$ wird kurz 1 und wieder 0, während der Takt 0 ist. Was macht ein flankengesteuertes D-FF?

{{% details title="Lösung" closed="true" %}}
Nichts. Es sieht nur den Wert im Moment der Flanke.
{{% /details %}}
