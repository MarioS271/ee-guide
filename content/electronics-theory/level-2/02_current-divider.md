---
title: Stromteiler
description: Wie sich ein Strom auf zwei Wege aufteilt
weight: 2
slug: current-divider
math: true
---

Ein Strom kommt an eine Gabelung mit zwei Widerständen. Wie viel nimmt welchen Weg?

{{< circuit "current-divider" >}}

## Der leichtere Weg bekommt mehr

Beide Widerstände sind [parallel]({{< electronics-theory "series-and-parallel" >}}), an beiden liegt dieselbe Spannung. Durch den **kleineren** Widerstand fließt deshalb der **größere** Strom:

| $I$ | $R_1$ | $R_2$ | $I_1$ | $I_2$ |
|---|---|---|---|---|
| 10 mA | 1 kΩ | 1 kΩ | 5 mA | 5 mA |
| 10 mA | 1 kΩ | 4 kΩ | **8 mA** | 2 mA |

Die Ströme verhalten sich genau umgekehrt wie die Widerstände. Weil an beiden dieselbe Spannung $U$ liegt, kürzt sie sich weg:

$$
\frac{I_1}{I_2} = \frac{U / R_1}{U / R_2} = \frac{R_2}{R_1}
$$

## Die Formel

Die Spannung an der Parallelschaltung ist Gesamtstrom mal Gesamtwiderstand:

$$
U = I \cdot \frac{R_1 \cdot R_2}{R_1 + R_2}
$$

Dieselbe Spannung liegt an $R_1$. Teilst du sie durch $R_1$, kürzt sich $R_1$ weg:

$$
I_1 = \frac{U}{R_1} = I \cdot \frac{R_1 \cdot R_2}{(R_1 + R_2) \cdot R_1} = I \cdot \frac{R_2}{R_1 + R_2}
$$

Im Zähler steht der Widerstand des **anderen** Zweigs. Im Nenner steht die einfache Summe, nicht der Parallelwiderstand.

## Jetzt du

**Aufgabe:** 12 mA teilen sich auf $R_1 = 2\,\mathrm{k\Omega}$ und $R_2 = 1\,\mathrm{k\Omega}$ auf. Wie groß ist $I_1$?

{{% details title="Lösung" closed="true" %}}
$$
I_1 = 12\,\mathrm{mA} \cdot \frac{1\,\mathrm{k\Omega}}{2\,\mathrm{k\Omega} + 1\,\mathrm{k\Omega}} = 4\,\mathrm{mA}
$$
{{% /details %}}
