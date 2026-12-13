---
title: MOSFET
description: Ein Transistor, der mit einer Spannung gesteuert wird
weight: 4
slug: mosfet
math: true
requires:
  - electronics-theory/capacitor
  - electronics-theory/power-and-energy
  - electronics-theory/bipolar-transistor
---

Ein Motor zieht 8 A. Ein [Bipolartransistor]({{< electronics-theory "bipolar-transistor" >}}) bräuchte dafür einen kräftigen Basisstrom, dauernd. Der **MOSFET** braucht zum Eingeschaltetbleiben gar keinen Steuerstrom.

## Aufbau

MOSFET steht für *metal oxide semiconductor field effect transistor*. Er hat drei Anschlüsse: **Gate** (G, Steuereingang), **Drain** (D) und **Source** (S). Der Strom fließt zwischen Drain und Source.

Das Gate ist durch eine dünne Oxidschicht **isoliert**. Es berührt den Halbleiter nicht:

1. Liegt eine positive Spannung $U_{GS}$ am Gate, zieht ihr elektrisches Feld Elektronen unter das Gate.
2. Zwischen Source und Drain entsteht so ein leitender **Kanal**.
3. Ohne Spannung verschwindet der Kanal wieder.

Gate und Halbleiter bilden mit dem Isolator dazwischen einen [Kondensator]({{< electronics-theory "capacitor" >}}). Strom fließt nur, während er geladen oder entladen wird.

Im Inneren entsteht zwischen Source und Drain ungewollt eine Diode, die **Body-Diode**. Rückwärts leitet der MOSFET deshalb immer.

## Die vier Typen

| Typ | Kanal | ohne Gatespannung |
|---|---|---|
| selbstsperrend (*enhancement*), N-Kanal | Elektronen | sperrt |
| selbstsperrend, P-Kanal | Löcher | sperrt |
| selbstleitend (*depletion*), N-Kanal | Elektronen | leitet |
| selbstleitend, P-Kanal | Löcher | leitet |

Am häufigsten ist der selbstsperrende N-Kanal-Typ. Er beginnt ab der **Schwellspannung** $U_{TH}$ (engl. *threshold*, oft 2 bis 4 V) zu leiten. $U_{TH}$ ist erst der Anfang: Voll eingeschaltet ist er erst bei deutlich mehr, meist 10 V. „Logic-Level“-Typen schaffen das schon bei etwa 4,5 V.

## Zwei Arbeitsbereiche

- **Ohmscher Bereich:** $U_{DS}$ ist klein, der MOSFET wirkt wie ein Widerstand $R_{DS(on)}$, je nach Typ etwa 1 mΩ bis 1 Ω. So wird er als Schalter verwendet.
- **Stromquellenbereich:** $U_{DS}$ ist groß, der Strom hängt fast nur von $U_{GS}$ ab.

Im eingeschalteten Zustand entsteht die Verlustleistung am Kanalwiderstand:

$$
P = R_{DS(on)} \cdot I_D^2
$$

## Kühlung

Die Verlustwärme muss weg, sonst wird die **Sperrschicht** im Inneren zu heiß (Grenze oft 175 °C). Wärme rechnet man wie einen Stromkreis: Die Verlustleistung entspricht dem Strom, der Temperaturunterschied der Spannung, und dazwischen liegt der **Wärmewiderstand** $R_{th}$ in Kelvin pro Watt:

$$
\Delta T = P \cdot R_{th}
$$

Wie bei Widerständen in Serie addieren sich die Wärmewiderstände vom Chip über Gehäuse und Kühlkörper bis zur Luft.

## Jetzt du

**Aufgabe 1:** $R_{DS(on)} = 20\,\mathrm{m\Omega}$, $I_D = 8\,\mathrm{A}$. Wie groß ist die Verlustleistung?

{{% details title="Lösung" closed="true" %}}
$$
P = 0{,}02\,\Omega \cdot (8\,\mathrm{A})^2 = 1{,}28\,\mathrm{W}
$$
{{% /details %}}

**Aufgabe 2:** Ohne Kühlkörper ist $R_{th} = 60\,\mathrm{K/W}$, die Luft hat 50 °C, erlaubt sind 175 °C. Wie viel Verlustleistung ist möglich?

{{% details title="Lösung" closed="true" %}}
$$
P_{max} = \frac{175\,\mathrm{^\circ C} - 50\,\mathrm{^\circ C}}{60\,\mathrm{K/W}} \approx 2{,}1\,\mathrm{W}
$$
{{% /details %}}
