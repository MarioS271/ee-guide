---
title: Gegenkopplung im Messverstärker
description: Warum die Verstärkung nur noch von zwei Widerständen abhängt, und wo die Grenzen liegen
weight: 2
slug: negative-feedback
math: true
requires:
  - electronics-theory/operational-amplifier
---

Ein [OPV]({{< electronics-theory "operational-amplifier" >}}) verstärkt ungefähr 100 000-fach, das nächste Exemplar 300 000-fach, und warm wieder anders. Ein Messverstärker soll aber **genau** 10-fach verstärken.

## Der Regelkreis

{{< diagram "electronics-theory/amplification/feedback-loop" >}}

- $V_0$: Verstärkung des OPV ohne Rückführung, riesig und ungenau.
- $k$: der Anteil der Ausgangsspannung, der zurückgeführt wird, meist ein Spannungsteiler aus genauen Widerständen.
- Vom Eingang wird das Zurückgeführte **abgezogen** (am $-$-Eingang). Deshalb *Gegen*kopplung.

Aus dem Bild liest man ab:

$$
U_D = U_e - k \cdot U_a
$$

$$
U_a = V_0 \cdot U_D
$$

Die erste in die zweite eingesetzt und nach $\frac{U_a}{U_e}$ aufgelöst:

$$
U_a \cdot (1 + k \cdot V_0) = V_0 \cdot U_e
$$

$$
A = \frac{U_a}{U_e} = \frac{V_0}{1 + k \cdot V_0}
$$

Das Produkt $g = k \cdot V_0$ heißt **Schleifenverstärkung**. Ist es viel größer als 1, spielt die 1 im Nenner keine Rolle, und $V_0$ kürzt sich:

$$
A \approx \frac{1}{k}
$$

**Die ganze Genauigkeit steckt damit in den Widerständen.** Im [nichtinvertierenden Verstärker]({{< electronics-theory "operational-amplifier" >}}) ist $k = \frac{R_1}{R_1 + R_2}$, also $A = 1 + \frac{R_2}{R_1}$. Für $A = 10$: $R_1 = 1\,\mathrm{k\Omega}$, $R_2 = 9\,\mathrm{k\Omega}$ (etwa zweimal 18 kΩ parallel).

Auch der Spannungsfolger ($k = 1$) folgt daraus: $U_a \cdot \left(1 + \frac{1}{V_0}\right) = U_e$, also praktisch $U_a = U_e$.

## Grenze: die Versorgung

Der Ausgang kann nie über die Versorgung hinaus. Mit $\pm 15\,\mathrm{V}$ und $A = 10$ stimmt die Verstärkung nur für etwa $-1{,}5\,\mathrm{V}$ bis $+1{,}5\,\mathrm{V}$ am Eingang. Darüber bleibt der Ausgang am Anschlag, er **begrenzt** (*clipping*).

- **Symmetrische Versorgung** ($+U$ und $-U$): positive und negative Signale möglich. Man erhält sie etwa aus zwei Netzteilen in Serie, deren Verbindungspunkt die Masse ist.
- **Unsymmetrische Versorgung** ($+U$ und Masse): Alle negativen Ausgangswerte werden abgeschnitten.

## Grenze: die Toleranz

$A$ erbt die [Toleranz]({{< electronics-theory "resistance" >}}) der Widerstände. Am größten wird die Verstärkung, wenn $R_2$ zu groß **und** $R_1$ zu klein ist, am kleinsten umgekehrt.

## Jetzt du

**Aufgabe 1:** $V_0 = 100\,000$, $k = 0{,}1$. Wie groß ist $A$?

{{% details title="Lösung" closed="true" %}}
$$
A = \frac{100\,000}{1 + 0{,}1 \cdot 100\,000} = \frac{100\,000}{10\,001} \approx 9{,}999
$$
{{% /details %}}

**Aufgabe 2:** $R_1 = 1\,\mathrm{k\Omega}$, $R_2 = 9\,\mathrm{k\Omega}$, beide 5 %. Zwischen welchen Werten liegt $A$?

{{% details title="Lösung" closed="true" %}}
$$
A_{max} = 1 + \frac{9\,\mathrm{k\Omega} \cdot 1{,}05}{1\,\mathrm{k\Omega} \cdot 0{,}95} \approx 10{,}95
$$
$$
A_{min} = 1 + \frac{9\,\mathrm{k\Omega} \cdot 0{,}95}{1\,\mathrm{k\Omega} \cdot 1{,}05} \approx 9{,}14
$$
{{% /details %}}
