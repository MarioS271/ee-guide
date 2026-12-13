---
title: Operationsverstärker
description: Ein Bauteil, das seine beiden Eingänge gleich halten will
weight: 1
slug: operational-amplifier
math: true
requires:
  - electronics-theory/voltage-divider
  - electronics-theory/current-and-voltage
---

Ein Sensor liefert 27 mV, dein [Analog-Digital-Wandler]({{< measurement-technology "analog-digital-converter" >}}) misst aber bis 2,5 V. Die Spannung muss also rund 93-mal größer werden. Dafür gibt es den **Operationsverstärker** (OPV).

## Zwei Eingänge, ein Ausgang

{{< diagram "electronics-theory/amplification/opamp-basic" >}}

- Der Eingang $+$ heißt **nichtinvertierend**.
- Der Eingang $-$ heißt **invertierend**.
- Der Ausgang liefert $U_a$. Die Energie dafür kommt aus der Versorgung.

Der OPV schaut nur auf den **Unterschied** zwischen den Eingängen, $U_D = U_+ - U_-$, und multipliziert ihn mit seinem **Verstärkungsfaktor** $V_D$:

$$
U_a = V_D \cdot (U_+ - U_-)
$$

Daraus folgt:

- $+$ ist höher als $-$: Der Ausgang geht **hinauf**.
- $+$ ist niedriger als $-$: Der Ausgang geht **hinunter**.

## Allein ist er unbrauchbar

$V_D$ ist riesig, typisch 100 000. Schon 1 mV Unterschied würde 100 V am Ausgang ergeben. So weit kommt er nicht, denn höher als seine Versorgung geht nichts. Ohne weitere Beschaltung steht der Ausgang deshalb praktisch immer ganz oben oder ganz unten.

## Die Rückführung: aus dem Verstärker wird ein Regler

Der Trick: Man verbindet den Ausgang mit dem $-$-Eingang. So bekommt der OPV mit, was er selbst gerade tut. Das heißt **Rückführung** (Gegenkopplung, *feedback*).

{{< diagram "electronics-theory/amplification/opamp-follower" >}}

Angenommen, am $+$-Eingang liegen 2 V, und der Ausgang (und damit auch $-$) steht noch auf 0 V:

1. $+$ ist höher als $-$, also geht der Ausgang hinauf.
2. Damit steigt auch die Spannung am $-$-Eingang, der Unterschied wird kleiner.
3. Schießt der Ausgang über 2 V hinaus, ist $-$ höher als $+$, und er geht wieder hinunter.
4. Er bleibt dort stehen, wo beide Eingänge gleich sind: bei 2 V.

Das ist wie beim Duschen: Du drehst so lange am Hahn, bis die Temperatur passt. Der OPV dreht so lange am Ausgang, bis beide Eingänge passen, nur eben in Millionstelsekunden.

{{< callout type="info" >}}
**Die zwei Regeln**, mit denen du jede Schaltung mit Rückführung ausrechnest:

1. Der OPV stellt seinen Ausgang so ein, dass **beide Eingänge gleich** sind: $U_+ = U_-$.
2. In die Eingänge fließt **kein Strom**.

Regel 1 gilt nur, wenn der Ausgang auf den $-$-Eingang zurückgeführt ist und nicht an der Versorgungsgrenze anstößt.
{{< /callout >}}

Die Schaltung oben heißt **Spannungsfolger**: $U_a = U_e$. Sie verstärkt nichts, belastet aber die Quelle nicht (Regel 2) und kann am Ausgang trotzdem Strom liefern.

## Verstärken: nur einen Teil zurückführen

Führst du nicht den ganzen Ausgang zurück, sondern nur ein Zehntel, muss der Ausgang zehnmal so hoch gehen, damit der $-$-Eingang den $+$-Eingang einholt. So stellst du die Verstärkung ein. Den Bruchteil macht ein [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}):

{{< diagram "electronics-theory/amplification/opamp-noninverting" >}}

Am $-$-Eingang liegt die Spannung an $R_1$, und nach Regel 1 ist sie gleich $U_e$:

$$
U_e = U_a \cdot \frac{R_1}{R_1 + R_N}
$$

Die Verstärkung der ganzen Schaltung ist $V_U = \frac{U_a}{U_e}$:

$$
V_U = \frac{R_1 + R_N}{R_1} = 1 + \frac{R_N}{R_1}
$$

Sie hängt nur noch von deinen zwei Widerständen ab, nicht vom ungenauen $V_D$. Diese Schaltung heißt **nichtinvertierender Verstärker**.

## Invertierender Verstärker

{{< diagram "electronics-theory/amplification/opamp-inverting" >}}

Jetzt liegt $+$ auf Masse, also 0 V, und das Signal kommt über $R_1$ zum $-$-Eingang. Nach Regel 1 regelt der OPV den Ausgang so, dass auch $-$ auf 0 V bleibt.

Durch $R_1$ fließt dann $I = \frac{U_e}{R_1}$. In den OPV kann dieser Strom nicht (Regel 2), er muss durch $R_N$ weiter. Damit er das tut, muss der Ausgang **unter** 0 V gehen:

$$
U_a = -I \cdot R_N = -\frac{U_e}{R_1} \cdot R_N
$$

$$
V_U = \frac{U_a}{U_e} = -\frac{R_N}{R_1}
$$

Das Minus heißt: Geht der Eingang hinauf, geht der Ausgang hinunter.

## Ideal und wirklich

| Eigenschaft | ideal | wirklich |
|---|---|---|
| Verstärkungsfaktor $V_D$ | unendlich | 1000 bis 1 000 000 |
| Widerstand der Eingänge | unendlich | 1 MΩ bis 1 TΩ |
| Widerstand des Ausgangs | 0 Ω | 30 bis 100 Ω |
| höchste Frequenz | beliebig | bis etwa 100 MHz |

## Jetzt du

**Aufgabe 1:** 27 mV sollen auf 2,5 V verstärkt werden, nichtinvertierend, $R_1 = 1\,\mathrm{k\Omega}$. Wie groß ist $R_N$?

{{% details title="Lösung" closed="true" %}}
$$
V_U = \frac{2{,}5\,\mathrm{V}}{27\,\mathrm{mV}} \approx 92{,}6
$$
$$
R_N = (V_U - 1) \cdot R_1 = (92{,}6 - 1) \cdot 1\,\mathrm{k\Omega} = 91{,}6\,\mathrm{k\Omega}
$$
{{% /details %}}

**Aufgabe 2:** $R_1 = 1\,\mathrm{k\Omega}$, $R_N = 12\,\mathrm{k\Omega}$, $U_e = 0{,}558\,\mathrm{V}$, invertierend. Wie groß ist $U_a$?

{{% details title="Lösung" closed="true" %}}
$$
U_a = -\frac{12\,\mathrm{k\Omega}}{1\,\mathrm{k\Omega}} \cdot 0{,}558\,\mathrm{V} \approx -6{,}7\,\mathrm{V}
$$
Dafür braucht der OPV eine negative Versorgung.
{{% /details %}}
