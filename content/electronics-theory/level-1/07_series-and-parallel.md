---
title: Serie und Parallel
description: Mehrere Widerstände zu einem zusammenfassen
weight: 7
slug: series-and-parallel
math: true
---

Du brauchst 2 kΩ, in der Lade liegen aber nur Widerstände mit 1 kΩ. Kein Problem: Widerstände lassen sich kombinieren. Dafür gibt es genau zwei Arten.

## Serie: hintereinander

{{< circuit "series" >}}

Der Strom hat nur einen Weg und muss durch **beide**. Er wird also zweimal gebremst. Durch alle fließt **derselbe Strom** $I$, die Spannung $U$ teilt sich auf:

$$
U = U_1 + U_2 = I \cdot R_1 + I \cdot R_2 = I \cdot (R_1 + R_2)
$$

Ein einzelner Widerstand, der dasselbe tut, hat also den Wert

$$
R_{ges} = \frac{U}{I} = R_1 + R_2
$$

## Parallel: nebeneinander

{{< circuit "parallel" >}}

Jetzt hat der Strom **zwei Wege**. Ein zweiter Weg macht es leichter, nie schwerer. Der Gesamtwiderstand ist deshalb **kleiner als der kleinste** der beiden.

An allen liegt **dieselbe Spannung**, der Strom teilt sich auf. Beide Zweigströme zusammen ergeben den Gesamtstrom:

$$
I = I_1 + I_2 = \frac{U}{R_1} + \frac{U}{R_2} = U \cdot \left(\frac{1}{R_1} + \frac{1}{R_2}\right)
$$

Teilst du durch $U$, siehst du, dass sich die Kehrwerte addieren:

$$
\frac{1}{R_{ges}} = \frac{I}{U} = \frac{1}{R_1} + \frac{1}{R_2}
$$

Mit mehr Zweigen geht es genauso weiter:

$$
\frac{1}{R_{ges}} = \frac{1}{R_1} + \frac{1}{R_2} + \dots + \frac{1}{R_n}
$$

Für genau zwei Widerstände gibt es eine kürzere Schreibweise. Bring die Brüche auf denselben Nenner:

$$
\frac{1}{R_{ges}} = \frac{R_2}{R_1 \cdot R_2} + \frac{R_1}{R_1 \cdot R_2} = \frac{R_1 + R_2}{R_1 \cdot R_2}
$$

Und dreh dann beide Seiten um:

$$
R_{ges} = \frac{R_1 \cdot R_2}{R_1 + R_2}
$$

## Drei Sonderfälle

| Fall | Ergebnis |
|---|---|
| beide gleich groß | die Hälfte eines Widerstands |
| einer ist 0 Ω (eine Brücke) | 0 Ω, der ganze Strom nimmt die Brücke |
| einer ist riesig, z. B. 100 Ω neben 1 MΩ | fast genau der kleine, also etwa 100 Ω |

## Jetzt du

**Aufgabe:** Wie groß ist der Gesamtwiderstand von zwei 1-kΩ-Widerständen in Serie, und wie groß parallel?

{{% details title="Lösung" closed="true" %}}
In Serie $1\,\mathrm{k\Omega} + 1\,\mathrm{k\Omega} = 2\,\mathrm{k\Omega}$, parallel die Hälfte: $500\,\Omega$.
{{% /details %}}
