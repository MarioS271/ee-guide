---
title: Leistung, Arbeit und Wirkungsgrad
description: Wie viel Energie umgesetzt wird und wie viel davon nützt
weight: 5
slug: power-and-energy
math: true
requires:
  - electronics-theory/ohms-law
---

Ein Wasserkocher und ein Handyladegerät hängen an derselben Steckdose. Der eine zieht sehr viel mehr aus ihr als das andere. Wie viel, sagt die Leistung.

## Leistung

Spannung sagt, wie viel Energie jedes Stück Ladung abgibt. Strom sagt, wie viel Ladung pro Sekunde kommt. Beides zusammen ergibt die **Leistung** $P$ in **Watt** (W):

$$
P = U \cdot I
$$

1 W sind 1 A bei 1 V. Mit dem [ohmschen Gesetz]({{< electronics-theory "ohms-law" >}}) lässt sich bei einem Widerstand eine der beiden Größen ersetzen:

$$
P = I \cdot I \cdot R = I^2 \cdot R
$$

$$
P = U \cdot \frac{U}{R} = \frac{U^2}{R}
$$

Doppelte Spannung an demselben Widerstand bedeutet also die **vierfache** Leistung, weil sich auch der Strom verdoppelt.

## Wenn es raucht

Ein Widerstand macht aus der Leistung Wärme. Jede Bauform verträgt nur eine bestimmte Menge. Ein kleiner Widerstand mit 0,25 W an 12 V:

| Widerstand | Leistung | hält er? |
|---|---|---|
| 1 kΩ | 0,14 W | ja |
| 100 Ω | 1,44 W | nein, er verbrennt |

## Arbeit: Leistung über Zeit

Läuft etwas länger, setzt es mehr Energie um. Die **elektrische Arbeit** $W$ ist

$$
W = P \cdot t
$$

Die Einheit ist die Wattsekunde (Ws). Auf der Stromrechnung stehen Kilowattstunden: Ein Gerät mit 2 kW braucht in einer halben Stunde 1 kWh.

## Wirkungsgrad

Kein Gerät macht aus allem, was es aufnimmt, das Gewünschte. Ein Teil geht als Wärme oder Reibung verloren.

{{< diagram "electronics-theory/basics/efficiency" >}}

$$
P_v = P_{zu} - P_{nutz}
$$

Der **Wirkungsgrad** $\eta$ (Eta) sagt, welcher Anteil ankommt:

$$
\eta = \frac{P_{nutz}}{P_{zu}}
$$

Er hat keine Einheit und liegt immer zwischen 0 und 1, also zwischen 0 % und 100 %.

## Jetzt du

**Aufgabe:** Ein Motor gibt 2,2 kW ab und hat einen Wirkungsgrad von 80 %. Er läuft an 440 V. Wie groß sind Verlustleistung und Strom?

{{% details title="Lösung" closed="true" %}}
$$
P_{zu} = \frac{P_{nutz}}{\eta} = \frac{2200\,\mathrm{W}}{0{,}8} = 2750\,\mathrm{W}
$$

$$
P_v = 2750\,\mathrm{W} - 2200\,\mathrm{W} = 550\,\mathrm{W}
$$

$$
I = \frac{P_{zu}}{U} = \frac{2750\,\mathrm{W}}{440\,\mathrm{V}} = 6{,}25\,\mathrm{A}
$$
{{% /details %}}
