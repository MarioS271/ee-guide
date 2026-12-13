---
title: Netze berechnen
description: Eine gemischte Schaltung Schritt für Schritt lösen
weight: 7
slug: network-analysis
math: true
requires:
  - electronics-theory/kirchhoff
  - electronics-theory/voltage-sources
---

Drei Widerstände an 12 V, weder alle hintereinander noch alle nebeneinander. Wie viel Strom fließt durch jeden? Keine einzelne Formel liefert das, aber mehrere kleine Schritte.

## Die Idee: falten und aufklappen

Du kennst schon alles Nötige: [Serie und Parallel]({{< electronics-theory "series-and-parallel" >}}) und das [ohmsche Gesetz]({{< electronics-theory "ohms-law" >}}). Du fasst Widerstände **zusammen**, bis nur noch einer übrig ist. Dessen Strom kannst du sofort ausrechnen. Dann machst du die Schritte **rückwärts** und bekommst nach und nach alle Spannungen und Ströme.

{{< diagram "electronics-theory/dc-networks/network" >}}

Gegeben sind $U_q = 12\,\mathrm{V}$, $R_1 = 4{,}7\,\mathrm{k\Omega}$, $R_2 = 10\,\mathrm{k\Omega}$ und $R_3 = 2{,}2\,\mathrm{k\Omega}$.

## Schritt 1: zusammenfalten

Fang dort an, wo du am weitesten von der Quelle weg bist. $R_2$ und $R_3$ sind parallel:

$$
R_{23} = \frac{10 \cdot 2{,}2}{10 + 2{,}2}\,\mathrm{k\Omega} \approx 1{,}8\,\mathrm{k\Omega}
$$

Jetzt liegen nur noch $R_1$ und $R_{23}$ in Serie:

$$
R_{ges} = R_1 + R_{23} \approx 6{,}5\,\mathrm{k\Omega}
$$

## Schritt 2: den Gesamtstrom berechnen

$$
I = \frac{U_q}{R_{ges}} = \frac{12\,\mathrm{V}}{6{,}5\,\mathrm{k\Omega}} \approx 1{,}85\,\mathrm{mA}
$$

## Schritt 3: wieder aufklappen

Der Gesamtstrom fließt durch $R_1$:

$$
U_1 = R_1 \cdot I \approx 8{,}67\,\mathrm{V}
$$

Was dort nicht abfällt, liegt an der Parallelschaltung, und zwar an $R_2$ und $R_3$ gleich:

$$
U_2 = U_q - U_1 \approx 3{,}33\,\mathrm{V}
$$

Damit bekommst du die beiden Zweigströme:

$$
I_2 = \frac{U_2}{R_2} \approx 0{,}33\,\mathrm{mA}
$$

$$
I_3 = \frac{U_2}{R_3} \approx 1{,}51\,\mathrm{mA}
$$

**Probe:** $I_2 + I_3$ ergibt wieder ungefähr $I$. Das ist die [Knotenregel]({{< electronics-theory "kirchhoff" >}}).

## Wenn Falten nicht reicht

Bei mehreren Quellen gibt es oft nichts zusammenzufassen. Dann hilft das [Überlagerungsprinzip]({{< electronics-theory "superposition-principle" >}}), oder du stellst für die unbekannten Ströme so viele Gleichungen auf, wie es Unbekannte sind: je eine pro [Knoten und Masche]({{< electronics-theory "kirchhoff" >}}), und löst das Gleichungssystem.

## Jetzt du

**Aufgabe:** $R_1 = 1\,\mathrm{k\Omega}$ liegt in Serie zu zwei parallelen Widerständen mit je 2 kΩ, alles an 10 V. Wie groß ist der Gesamtstrom?

{{% details title="Lösung" closed="true" %}}
$$
R_{ges} = 1\,\mathrm{k\Omega} + 1\,\mathrm{k\Omega} = 2\,\mathrm{k\Omega}
$$
$$
I = \frac{10\,\mathrm{V}}{2\,\mathrm{k\Omega}} = 5\,\mathrm{mA}
$$
{{% /details %}}
