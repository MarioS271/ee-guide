---
title: Schaltwandler
description: Abwärts-, Aufwärts- und invertierender Wandler
weight: 2
slug: switching-converters
math: true
requires:
  - electronics-theory/magnetism-and-induction
  - electronics-theory/diode
  - electronics-theory/mosfet
  - electronics-theory/filters
---

Aus einem 3,7-V-Akku sollen 5 V für USB werden. Ein Spannungsteiler oder Linearregler kann die Spannung nur verkleinern. Ein **Schaltwandler** kann beides, und das fast ohne Verluste.

## Die Zutaten

- Ein **Schalter** S (ein [MOSFET]({{< electronics-theory "mosfet" >}})), der schnell ein- und ausschaltet: $t_{on}$ lang ein, $t_{off}$ lang aus, Periode $T = t_{on} + t_{off}$.
- Eine **Spule** $L$ als Energiespeicher.
- Eine **Diode**, die dem Spulenstrom einen Weg offen hält.
- Ein **Kondensator**, der die Ausgangsspannung glättet.

**Die eine Idee dahinter:** Der Strom durch eine [Spule]({{< electronics-theory "magnetism-and-induction" >}}) kann nicht springen. Öffnet der Schalter, treibt die Spule den Strom weiter und erzeugt dafür jede nötige Spannung. Wie ein schweres Schwungrad, das nicht sofort stehen bleibt.

An der Spule gilt: Liegt die Spannung $U$ für die Zeit $\Delta t$ an, ändert sich ihr Strom um

$$
\Delta I = \frac{U \cdot \Delta t}{L}
$$

Im Dauerbetrieb steigt der Strom beim Einschalten genau so viel, wie er beim Ausschalten sinkt. Daraus folgen alle Formeln.

## Abwärtswandler (Buck)

{{< diagram "electronics-theory/converters/buck" >}}

1. S zu: Strom fließt von $U_E$ durch die Spule zum Ausgang und steigt.
2. S offen: Die Spule treibt den Strom weiter, im Kreis durch die Diode. Er sinkt.

$$
U_A = U_E \cdot \frac{t_{on}}{T}
$$

Der Anteil $\frac{t_{on}}{T}$ heißt **Tastgrad**. Spule und Kondensator bilden zusammen einen [Tiefpass]({{< electronics-theory "filters" >}}) zweiter Ordnung: Er lässt nur den Mittelwert des Rechtecks durch und dämpft mit 40 dB je Dekade.

## Aufwärtswandler (Boost)

{{< diagram "electronics-theory/converters/boost" >}}

1. S zu: Die Spule liegt direkt an $U_E$, ihr Strom steigt. Die Diode sperrt, der Kondensator versorgt die Last.
2. S offen: Die Spule treibt den Strom durch die Diode zum Ausgang. Ihre Spannung **addiert sich** zu $U_E$.

$$
U_A = U_E \cdot \frac{T}{t_{off}}
$$

$U_A$ ist immer mindestens so groß wie $U_E$.

## Invertierender Wandler

{{< diagram "electronics-theory/converters/inverting-converter" >}}

Die Spule liegt nach Masse. Sie wird beim Einschalten geladen und entlädt sich beim Ausschalten so in den Ausgang, dass dieser **negativ** wird:

$$
U_A = -U_E \cdot \frac{t_{on}}{t_{off}}
$$

## Die Spule auslegen

Die Leistung bleibt (ohne Verluste) gleich: $P_E = P_A$. Damit kennt man den Eingangsstrom $I_E = \frac{P}{U_E}$. Soll der Spulenstrom in jeder Periode gerade bis 0 sinken, ist er ein Dreieck, dessen Spitze doppelt so hoch ist wie sein Mittelwert. Beim Aufwärtswandler gilt dann $\Delta I = 2 \cdot I_E$, beim Abwärtswandler $\Delta I = 2 \cdot I_A$, und

$$
L = \frac{U_L \cdot t_{on}}{\Delta I}
$$

$U_L$ ist die Spannung an der Spule während $t_{on}$: beim Aufwärtswandler $U_E$, beim Abwärtswandler $U_E - U_A$.

## Jetzt du

**Aufgabe:** Aufwärtswandler von 3,7 V auf 5 V mit 100 kHz. Wie lang sind $t_{off}$ und $t_{on}$?

{{% details title="Lösung" closed="true" %}}
$$
T = \frac{1}{100\,\mathrm{kHz}} = 10\,\mu\mathrm{s}
$$
$$
t_{off} = T \cdot \frac{U_E}{U_A} = 10\,\mu\mathrm{s} \cdot \frac{3{,}7\,\mathrm{V}}{5\,\mathrm{V}} = 7{,}4\,\mu\mathrm{s}
$$
$$
t_{on} = T - t_{off} = 2{,}6\,\mu\mathrm{s}
$$
{{% /details %}}
