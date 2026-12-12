---
title: Widerstand und Leitwert
description: Was den Widerstand eines Leiters bestimmt und wie genau Bauteile sind
weight: 3
slug: resistance
math: true
---

Ein Verlängerungskabel wird bei großer Last warm. Auch ein Draht hat also einen Widerstand. Wovon hängt er ab?

## Länge, Querschnitt, Material

Denk an ein Rohr: Ein langes bremst mehr als ein kurzes, ein dickes weniger als ein dünnes. Beim Draht ist es genauso, und dazu kommt das Material.

$$
R = \frac{l}{\gamma \cdot A}
$$

$l$ ist die Länge in Metern, $A$ der Querschnitt in mm² und $\gamma$ (Gamma) die **Leitfähigkeit** des Materials:

| Material | $\gamma$ in $\mathrm{m/(\Omega\,mm^2)}$ |
|---|---|
| Kupfer | etwa 56 |
| Aluminium | etwa 35 |

**Beispiel:** 100 m Aluminiumleitung mit 300 mm² Querschnitt, wie bei einer Freileitung:

$$
R = \frac{100}{35 \cdot 300}\,\Omega \approx 9{,}5\,\mathrm{m\Omega}
$$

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

Ein Widerstand mit 1 kΩ und ±5 % Toleranz darf irgendwo dazwischen liegen:

$$
R_{max} = R + R \cdot \frac{tol}{100} = R \cdot \left(1 + \frac{tol}{100}\right)
$$

$$
R_{min} = R - R \cdot \frac{tol}{100} = R \cdot \left(1 - \frac{tol}{100}\right)
$$

Hier also zwischen 950 Ω und 1050 Ω.

{{< callout type="info" >}}
Neben dem Wert zählt die **Belastbarkeit** in Watt. Wie man sie prüft, steht unter [Leistung]({{< electronics-theory "power-and-energy" >}}).
{{< /callout >}}
