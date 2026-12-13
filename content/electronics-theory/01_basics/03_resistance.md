---
title: Widerstand und Leitwert
description: Was den Widerstand eines Leiters bestimmt und wie genau Bauteile sind
weight: 3
slug: resistance
math: true
requires:
  - electronics-theory/current-and-voltage
---

Ein Verlängerungskabel auf der Kabeltrommel wird bei großer Last warm. Ein Draht soll den Strom doch nur weiterleiten. Offenbar bremst auch er ein wenig.

## Was Widerstand ist

Elektronen kommen nicht ungehindert durch ein Material. Sie stoßen ständig an die Atome und geben dabei Energie ab, die als Wärme frei wird. Wie stark ein Bauteil oder ein Draht den Strom bremst, heißt **Widerstand** $R$, gemessen in **Ohm** (Ω).

Großer Widerstand heißt: Bei gleicher Spannung fließt weniger Strom. Wie viel genau, sagt das [ohmsche Gesetz]({{< electronics-theory "ohms-law" >}}).

## Wovon er bei einem Draht abhängt

Denk an ein Wasserrohr:

- Ein **langes** Rohr bremst mehr als ein kurzes, weil das Wasser länger reibt.
- Ein **dickes** Rohr bremst weniger als ein dünnes, weil mehr nebeneinander Platz hat.

Beim Draht ist es genauso, und dazu kommt das Material:

$$
R = \frac{l}{\gamma \cdot A}
$$

- $l$: Länge in Metern. Doppelt so lang heißt doppelter Widerstand.
- $A$: Querschnittsfläche in mm². Doppelt so dick (in der Fläche) heißt halber Widerstand.
- $\gamma$ (Gamma): die **Leitfähigkeit**, also wie gut das Material leitet.

| Material | $\gamma$ in $\mathrm{m/(\Omega\,mm^2)}$ |
|---|---|
| Kupfer | etwa 56 |
| Aluminium | etwa 35 |

**Beispiel:** 100 m Aluminiumleitung mit 300 mm² Querschnitt, wie bei einer Freileitung:

$$
R = \frac{100}{35 \cdot 300}\,\Omega \approx 9{,}5\,\mathrm{m\Omega}
$$

Das ist sehr wenig. Bei hunderten Ampere und vielen Kilometern macht es trotzdem etwas aus.

## Leitwert: die andere Sichtweise

Statt zu fragen, wie stark etwas bremst, kann man fragen, wie gut es leitet. Das ist der **Leitwert** $G$ in **Siemens** (S), der Kehrwert des Widerstands:

$$
G = \frac{1}{R}
$$

| $R$ | 5 Ω | 10 Ω | 20 Ω | 40 Ω |
|---|---|---|---|---|
| $G$ | 200 mS | 100 mS | 50 mS | 25 mS |

Großer Widerstand heißt kleiner Leitwert und umgekehrt.

## Toleranz: kein Widerstand ist exakt

Widerstände werden in Massen hergestellt und streuen. Die **Toleranz** $tol$ in Prozent sagt, wie weit der echte Wert vom aufgedruckten abweichen darf. Die größte und die kleinste erlaubte Größe sind:

$$
R_{max} = R + R \cdot \frac{tol}{100} = R \cdot \left(1 + \frac{tol}{100}\right)
$$

$$
R_{min} = R - R \cdot \frac{tol}{100} = R \cdot \left(1 - \frac{tol}{100}\right)
$$

Ein Widerstand mit 1 kΩ und ±5 % darf also zwischen 950 Ω und 1050 Ω liegen.

{{< callout type="info" >}}
Neben dem Wert zählt die **Belastbarkeit** in Watt: wie viel Wärme das Bauteil verträgt. Wie man sie prüft, steht unter [Leistung]({{< electronics-theory "power-and-energy" >}}).
{{< /callout >}}

## Jetzt du

**Aufgabe:** Welchen Widerstand hat eine Kupferleitung mit 50 m Länge und 1,5 mm² Querschnitt?

{{% details title="Lösung" closed="true" %}}
$$
R = \frac{50}{56 \cdot 1{,}5}\,\Omega \approx 0{,}6\,\Omega
$$
{{% /details %}}
