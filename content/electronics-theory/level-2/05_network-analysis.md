---
title: Netze berechnen
description: Eine gemischte Schaltung Schritt für Schritt lösen
weight: 5
slug: network-analysis
math: true
---

Echte Schaltungen sind selten nur Serie oder nur parallel. Du löst sie, indem du sie **zusammenfaltest** und danach wieder **aufklappst**.

{{< circuit "network" >}}

Gegeben sind $U_q = 12\,\mathrm{V}$, $R_1 = 4{,}7\,\mathrm{k\Omega}$, $R_2 = 10\,\mathrm{k\Omega}$ und $R_3 = 2{,}2\,\mathrm{k\Omega}$.

## Schritt 1: zusammenfalten

Fang innen an. $R_2$ und $R_3$ sind parallel:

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

Der Gesamtstrom fließt durch $R_1$. Was dort nicht abfällt, liegt an der Parallelschaltung:

$$
U_1 = R_1 \cdot I \approx 8{,}67\,\mathrm{V}
$$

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

**Probe:** $I_2 + I_3 \approx I$. Das ist die [Knotenregel]({{< electronics-theory "kirchhoff" >}}).

## Wenn Falten nicht reicht

Bei mehreren Quellen gibt es oft nichts zusammenzufassen. Dann stellst du für die unbekannten Ströme so viele Gleichungen auf, wie es Unbekannte sind: je eine pro [Knoten und Masche]({{< electronics-theory "kirchhoff" >}}), und löst das Gleichungssystem.
