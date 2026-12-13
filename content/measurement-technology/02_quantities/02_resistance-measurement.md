---
title: Widerstand messen
description: Spannungsrichtig und stromrichtig messen
weight: 2
slug: resistance-measurement
math: true
requires:
  - measurement-technology/measurement-basics
  - electronics-theory/ohms-law
---

Auf einem Widerstand kann man nichts mehr lesen. Wie groß ist er? Du legst eine Spannung an, misst Spannung und Strom und rechnest mit dem [ohmschen Gesetz]({{< electronics-theory "ohms-law" >}}):

$$
R = \frac{U}{I}
$$

Die Sache hat einen Haken: Mit zwei Messgeräten kannst du nie **beides** richtig messen. Ein Voltmeter lässt selbst ein wenig Strom durch (es hat den Innenwiderstand $R_V$), an einem Amperemeter fällt selbst ein wenig Spannung ab (Innenwiderstand $R_A$). Eines der beiden Geräte misst also das andere mit. Es kommt darauf an, wo du das Voltmeter anschließt.

## Spannungsrichtig: das Voltmeter direkt am Widerstand

{{< diagram "measurement-technology/quantities/voltage-accurate" >}}

Die Spannung stimmt. Das Amperemeter misst aber den Strom durch den Widerstand **und** den kleinen Strom durch das Voltmeter. Diesen ziehst du ab. Er ist $I_V = \frac{U}{R_V}$:

$$
R = \frac{U}{I_R} = \frac{U}{I_A - I_V} = \frac{U}{I_A - \frac{U}{R_V}}
$$

## Stromrichtig: das Voltmeter vor dem Amperemeter

{{< diagram "measurement-technology/quantities/current-accurate" >}}

Jetzt misst das Amperemeter genau den Strom durch den Widerstand. Das Voltmeter sieht aber die Spannung am Widerstand **und** am Amperemeter. Die am Amperemeter, $U_A = I \cdot R_A$, ziehst du ab:

$$
R = \frac{U_R}{I} = \frac{U_V - U_A}{I} = \frac{U_V - I \cdot R_A}{I} = \frac{U_V}{I} - R_A
$$

## Was ist besser?

Mit $R_V = 1\,\mathrm{M\Omega}$, $R_A = 1\,\Omega$ und einem Widerstand von 100 Ω:

| Schaltung | Anzeige | ohne Korrektur | Abweichung |
|---|---|---|---|
| spannungsrichtig | 24 V, 240,024 mA | 99,99 Ω | 0,01 Ω |
| stromrichtig | 50 V, 495,05 mA | 101 Ω | 1 Ω |

Hier gewinnt die spannungsrichtige Schaltung. Allgemein gilt:

- **Kleine Widerstände:** spannungsrichtig. Der Strom durch das Voltmeter ist neben dem großen Strom durch $R$ unbedeutend.
- **Große Widerstände:** stromrichtig. Die Spannung am Amperemeter ist neben der großen Spannung an $R$ unbedeutend.

## Wenn das nicht reicht

Ändert sich ein Widerstand nur um wenige Tausendstel, geht das bei dieser Methode unter. Dafür gibt es die [Wheatstone-Brücke]({{< measurement-technology "wheatstone-bridge" >}}).

## Jetzt du

**Aufgabe:** Spannungsrichtig gemessen: 10 V und 2,01 mA, das Voltmeter hat 1 MΩ. Wie groß ist der Widerstand?

{{% details title="Lösung" closed="true" %}}
Der Strom durch das Voltmeter:
$$
I_V = \frac{U}{R_V} = \frac{10\,\mathrm{V}}{1\,\mathrm{M\Omega}} = 0{,}01\,\mathrm{mA}
$$
Durch den Widerstand fließt der Rest:
$$
R = \frac{U}{I_A - I_V} = \frac{10\,\mathrm{V}}{2\,\mathrm{mA}} = 5\,\mathrm{k\Omega}
$$
{{% /details %}}
