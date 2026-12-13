---
title: Wechselstromschaltungen
description: Reihen- und Parallelschaltung mit komplexen Widerständen
weight: 5
slug: ac-circuits
math: true
requires:
  - electronics-theory/reactance
  - electronics-theory/kirchhoff
---

Ein Widerstand und eine Spule liegen in Serie an Wechselspannung. Du misst an jedem 10 V, an beiden zusammen aber nur 14 V statt 20 V. Kein Messfehler: Die beiden Spannungen haben ihr Maximum zu verschiedenen Zeiten.

## Die gute Nachricht

Mit [Impedanzen]({{< electronics-theory "reactance" >}}) gelten **alle Regeln der Gleichstromrechnung weiter**: ohmsches Gesetz, Kirchhoff, Serie, Parallel, Teiler. Der einzige Unterschied: Man rechnet mit [komplexen Zahlen]({{< electronics-theory "complex-numbers" >}}), also mit Größe und Winkel.

## Reihenschaltung

{{< diagram "electronics-theory/ac-networks/series-rlc" >}}

In Serie fließt durch alle Bauteile **derselbe Strom**. Die Impedanzen addieren sich:

$$
\underline{Z} = R + j\omega L - j\frac{1}{\omega C}
$$

Spule und Kondensator haben entgegengesetzte Vorzeichen: Ihre Spannungen zeigen gegeneinander und heben sich teilweise auf. Deshalb addiert man die Spannungen als Zeiger, **nicht** als Beträge.

## Parallelschaltung

{{< diagram "electronics-theory/ac-networks/parallel-rlc" >}}

Parallel liegt an allen **dieselbe Spannung**. Jetzt addieren sich die Admittanzen:

$$
\underline{Y} = \frac{1}{R} - j\frac{1}{\omega L} + j\omega C
$$

Für genau zwei Impedanzen geht auch, wie bei Widerständen:

$$
\underline{Z} = \frac{\underline{Z}_1 \cdot \underline{Z}_2}{\underline{Z}_1 + \underline{Z}_2}
$$

## Was das Ergebnis sagt

Am Vorzeichen des Imaginärteils von $\underline{Z}$ siehst du, wie sich die ganze Schaltung verhält:

- positiv: **ohmsch-induktiv**, der Strom kommt zu spät,
- negativ: **ohmsch-kapazitiv**, der Strom kommt zuerst,
- null: rein ohmsch, siehe [Resonanz]({{< electronics-theory "resonance" >}}).

## Ein Beispiel, Schritt für Schritt

In Serie: $R = 250\,\Omega$, $L = 100\,\mathrm{mH}$, $C = 0{,}5\,\mu\mathrm{F}$, an $\underline{U} = 60\,\mathrm{V} \angle 90°$ bei 500 Hz. Gesucht ist der Strom.

**1.** Blindwiderstände berechnen:

$$
X_L = \omega L \approx 314\,\Omega
$$

$$
X_C = -\frac{1}{\omega C} \approx -637\,\Omega
$$

**2.** Alles zusammenzählen und in Polarform bringen:

$$
\underline{Z} = 250\,\Omega - j322\,\Omega \approx 408\,\Omega \angle -52{,}2°
$$

**3.** Ohmsches Gesetz, die Winkel werden abgezogen:

$$
\underline{I} = \frac{\underline{U}}{\underline{Z}} = \frac{60\,\mathrm{V} \angle 90°}{408\,\Omega \angle -52{,}2°} \approx 147\,\mathrm{mA} \angle 142{,}2°
$$

Der Imaginärteil von $\underline{Z}$ ist negativ: Die Schaltung ist ohmsch-kapazitiv, der Strom eilt der Spannung um 52,2° voraus.

## Jetzt du

**Aufgabe 1:** $R = 250\,\Omega$ und $L = 100\,\mathrm{mH}$ in Serie bei 100 Hz. Wie groß ist $\underline{Z}$?

{{% details title="Lösung" closed="true" %}}
$$
\underline{Z} = 250\,\Omega + j62{,}8\,\Omega \approx 258\,\Omega \angle 14{,}1°
$$
{{% /details %}}

**Aufgabe 2:** $15\,\mathrm{V} \angle 0°$ liegt an $75\,\Omega \angle 25°$ und $40\,\Omega \angle -45°$ parallel. Wie groß ist der Gesamtstrom?

{{% details title="Lösung" closed="true" %}}
$$
\underline{I}_1 = 0{,}2\,\mathrm{A} \angle -25°
$$
$$
\underline{I}_2 = 0{,}375\,\mathrm{A} \angle 45°
$$
In Komponentenform addiert:
$$
\underline{I} = \underline{I}_1 + \underline{I}_2 \approx 0{,}48\,\mathrm{A} \angle 22°
$$
{{% /details %}}
