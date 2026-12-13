---
title: Stromteiler
description: Wie sich ein Strom auf zwei Wege aufteilt
weight: 4
slug: current-divider
math: true
requires:
  - electronics-theory/series-and-parallel
  - electronics-theory/kirchhoff
---

Du willst einen Strom von 10 mA messen, dein Anzeigeinstrument verträgt aber nur 2 mA. Die Lösung: Du baust ihm einen zweiten Weg daneben, durch den der Rest fließt.

## Die Schaltung

Ein Strom $I$ kommt an eine Gabelung. Er teilt sich auf zwei Widerstände auf, die nebeneinander ([parallel]({{< electronics-theory "series-and-parallel" >}})) liegen, und fließt danach wieder zusammen:

{{< diagram "electronics-theory/dc-networks/current-divider" >}}

- $I$ ist der Gesamtstrom, der ankommt.
- $I_1$ fließt durch $R_1$, $I_2$ durch $R_2$.
- Nach der [Knotenregel]({{< electronics-theory "kirchhoff" >}}) geht nichts verloren: $I = I_1 + I_2$.

## Der leichtere Weg bekommt mehr

An beiden Widerständen liegt dieselbe Spannung. Durch den **kleineren** fließt deshalb der **größere** Strom:

| $I$ | $R_1$ | $R_2$ | $I_1$ | $I_2$ |
|---|---|---|---|---|
| 10 mA | 1 kΩ | 1 kΩ | 5 mA | 5 mA |
| 10 mA | 1 kΩ | 4 kΩ | **8 mA** | 2 mA |

$R_2$ ist viermal so groß, also fließt durch ihn nur ein Viertel so viel. Die Ströme verhalten sich genau **umgekehrt** wie die Widerstände. Weil an beiden dieselbe Spannung $U$ liegt, kürzt sie sich weg:

$$
\frac{I_1}{I_2} = \frac{U / R_1}{U / R_2} = \frac{R_2}{R_1}
$$

## Die Formel

**1.** Die Spannung an der Parallelschaltung ist Gesamtstrom mal Gesamtwiderstand:

$$
U = I \cdot \frac{R_1 \cdot R_2}{R_1 + R_2}
$$

**2.** Dieselbe Spannung liegt an $R_1$. Teilst du sie durch $R_1$, bekommst du den Strom dort, und $R_1$ kürzt sich weg:

$$
I_1 = \frac{U}{R_1} = I \cdot \frac{R_1 \cdot R_2}{(R_1 + R_2) \cdot R_1} = I \cdot \frac{R_2}{R_1 + R_2}
$$

{{< callout type="info" >}}
Im Zähler steht der Widerstand des **anderen** Zweigs. Im Nenner steht die einfache Summe, nicht der Parallelwiderstand.
{{< /callout >}}

## Zurück zum Anzeigeinstrument

Das Instrument hat 100 Ω und soll von 10 mA nur 2 mA abbekommen. Durch den Widerstand daneben müssen also 8 mA fließen, viermal so viel. Er muss deshalb ein Viertel so groß sein: **25 Ω**.

## Jetzt du

**Aufgabe:** 12 mA teilen sich auf $R_1 = 2\,\mathrm{k\Omega}$ und $R_2 = 1\,\mathrm{k\Omega}$ auf. Wie groß ist $I_1$?

{{% details title="Lösung" closed="true" %}}
$$
I_1 = 12\,\mathrm{mA} \cdot \frac{1\,\mathrm{k\Omega}}{2\,\mathrm{k\Omega} + 1\,\mathrm{k\Omega}} = 4\,\mathrm{mA}
$$
{{% /details %}}
