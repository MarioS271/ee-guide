---
title: Widerstand, Spule und Kondensator bei Wechselstrom
description: Blindwiderstand, Phasenverschiebung, Impedanz und Admittanz
weight: 4
slug: reactance
math: true
requires:
  - electronics-theory/capacitor
  - electronics-theory/magnetism-and-induction
  - electronics-theory/complex-numbers
  - electronics-theory/rms
---

Eine Spule ist für Gleichstrom nur ein Stück Draht, bei hoher Frequenz lässt sie fast nichts durch. Beim Kondensator ist es genau umgekehrt. Und beide sorgen dafür, dass Strom und Spannung nicht mehr gleichzeitig ihr Maximum haben.

{{< diagram "electronics-theory/ac-networks/phasors" >}}

Der Winkel $\varphi$ sagt hier, um wie viel die Spannung dem Strom **voraus** ist.

## Kurz vorher: die Kreisfrequenz

Eine [Sinusschwingung]({{< electronics-theory "sine" >}}) entsteht aus einem Zeiger, der sich im Kreis dreht. Die **Frequenz** $f$ zählt, wie viele Umdrehungen er pro Sekunde macht. Die **Kreisfrequenz** $\omega$ (Omega) zählt stattdessen, wie viel **Winkel** er pro Sekunde zurücklegt.

Eine Umdrehung ist der Winkel $2\pi$, deshalb gilt:

$$
\omega = 2 \pi f
$$

Bei 50 Hz sind das:

$$
\omega = 2 \pi \cdot 50\,\mathrm{Hz} \approx 314\,\mathrm{s^{-1}}
$$

Die Einheit ist rad/s, geschrieben meist als 1/s. Mit $\omega$ werden die Formeln kürzer, weil das $2\pi$ darin schon enthalten ist.

## Widerstand: alles gleichzeitig

Am Widerstand gilt in jedem Augenblick $u = R \cdot i$. Viel Spannung heißt sofort viel Strom: $\varphi = 0°$, und die Frequenz ist egal.

## Spule: der Strom kommt zu spät

Die Spule [wehrt sich gegen Stromänderungen]({{< electronics-theory "magnetism-and-induction" >}}).

- Legst du Spannung an, steigt der Strom erst allmählich. Die Spannung ist also **zuerst** da: $\varphi = +90°$.
- Bei hoher Frequenz soll der Strom sehr oft umkehren. Er kommt kaum in Gang, bevor es wieder in die andere Richtung geht. Die Spule bremst also **stärker**.

Dieser frequenzabhängige Widerstand heißt **induktiver Blindwiderstand**:

$$
X_L = \omega L
$$

$L$ ist die Induktivität.

## Kondensator: der Strom kommt zuerst

Ein [Kondensator]({{< electronics-theory "capacitor" >}}) hat erst Spannung, wenn Ladung hineingeflossen ist.

- Der Strom ist also **zuerst** da: $\varphi = -90°$.
- Bei hoher Frequenz wird umgepolt, lange bevor er voll ist. Er bremst also **weniger**.

$$
X_C = -\frac{1}{\omega C}
$$

Das Minus steht dafür, dass die Phasenverschiebung entgegengesetzt zur Spule ist. Als „Größe“ des Widerstands nennt man oft nur den Betrag.

**Blind** heißen diese Widerstände, weil an ihnen im Mittel keine Leistung verbraucht wird: Die Energie wird gespeichert und wieder zurückgegeben.

## Impedanz: alles in einer Zahl

Verschiebung um 90° heißt in [komplexen Zahlen]({{< electronics-theory "complex-numbers" >}}): ein $j$ davor. Der komplexe Widerstand heißt **Impedanz** $\underline{Z}$. Für ihn gilt wieder das ohmsche Gesetz:

$$
\underline{Z} = \frac{\underline{U}}{\underline{I}}
$$

Er besteht aus einem Wirkanteil $R$ und einem Blindanteil $X$:

$$
\underline{Z} = R + jX
$$

| Bauteil | Impedanz $\underline{Z}$ | Admittanz $\underline{Y}$ |
|---|---|---|
| Widerstand | $R$ | $\frac{1}{R}$ |
| Spule | $j\omega L$ | $-j\frac{1}{\omega L}$ |
| Kondensator | $-j\frac{1}{\omega C}$ | $j\omega C$ |

## Admittanz: der komplexe Leitwert

Bei Parallelschaltungen rechnet man bequemer mit dem Kehrwert, der **Admittanz**:

$$
\underline{Y} = \frac{1}{\underline{Z}} = G + jB
$$

| Teil | bei der Impedanz | bei der Admittanz |
|---|---|---|
| reell | Wirkwiderstand $R$ (Resistanz) | Wirkleitwert $G$ (Konduktanz) |
| imaginär | Blindwiderstand $X$ (Reaktanz) | Blindleitwert $B$ (Suszeptanz) |

## Jetzt du

**Aufgabe:** Welche Induktivität hat bei 800 Hz einen Blindwiderstand von 3000 Ω?

{{% details title="Lösung" closed="true" %}}
$$
L = \frac{X_L}{2 \pi f} = \frac{3000\,\Omega}{2\pi \cdot 800\,\mathrm{Hz}} \approx 0{,}6\,\mathrm{H}
$$
{{% /details %}}
