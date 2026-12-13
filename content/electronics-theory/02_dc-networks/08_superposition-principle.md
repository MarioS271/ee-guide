---
title: Überlagerungsprinzip
description: Schaltungen mit mehreren Quellen berechnen
weight: 8
slug: superposition-principle
math: true
requires:
  - electronics-theory/network-analysis
  - electronics-theory/current-sources
---

Eine Schaltung mit zwei Batterien: Beide treiben Strom durch denselben Widerstand. Zusammenfalten lässt sich hier nichts. Der Trick: Lass die Quellen **nacheinander** wirken und zähle am Ende zusammen.

## Warum das geht

In einer Schaltung aus Widerständen wirkt jede Quelle so, als wäre sie allein: Verdoppelt man sie, verdoppelt sich **ihr** Anteil an jedem Strom, die anderen Anteile bleiben. Der wirkliche Strom ist die Summe aller Anteile.

## Das Rezept

1. Nur **eine** Quelle aktiv lassen. Jede andere durch das ersetzen, was sie bei „null“ wäre:
   - eine **Spannungsquelle** durch einen **Draht** (0 V),
   - eine **Stromquelle** durch eine **Unterbrechung** (0 A).
2. Den gesuchten Strom berechnen.
3. Für jede Quelle wiederholen.
4. Alle Teilströme **mit Vorzeichen** addieren.

## Beispiel

{{< diagram "electronics-theory/dc-networks/superposition" >}}

Gegeben sind $U_{q1} = 12\,\mathrm{V}$, $U_{q2} = 15\,\mathrm{V}$, $R_1 = 560\,\Omega$, $R_2 = 1\,\mathrm{k\Omega}$ und $R_3 = 1{,}2\,\mathrm{k\Omega}$. Gesucht ist $I_3$.

### Nur Quelle 1

$U_{q2}$ wird zum Draht. Dann liegen $R_2$ und $R_3$ parallel, davor $R_1$:

$$
R_{23} = \frac{R_2 \cdot R_3}{R_2 + R_3} \approx 545\,\Omega
$$

$R_1$ und $R_{23}$ sind ein [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}):

$$
U_{3}' = 12\,\mathrm{V} \cdot \frac{545}{560 + 545} \approx 5{,}92\,\mathrm{V}
$$

$$
I_3' = \frac{U_3'}{R_3} \approx 4{,}93\,\mathrm{mA}
$$

### Nur Quelle 2

$U_{q1}$ wird zum Draht. Jetzt liegen $R_1$ und $R_3$ parallel, davor $R_2$:

$$
R_{13} = \frac{R_1 \cdot R_3}{R_1 + R_3} \approx 382\,\Omega
$$

$$
U_{3}'' = 15\,\mathrm{V} \cdot \frac{382}{1000 + 382} \approx 4{,}15\,\mathrm{V}
$$

$$
I_3'' = \frac{U_3''}{R_3} \approx 3{,}45\,\mathrm{mA}
$$

### Zusammen

Beide Teilströme fließen durch $R_3$ in dieselbe Richtung, also werden sie addiert:

$$
I_3 = I_3' + I_3'' \approx 8{,}39\,\mathrm{mA}
$$

Fließt ein Teilstrom gegen die gewählte Pfeilrichtung, zählt er **negativ**.

{{< callout type="info" >}}
Überlagern darfst du Ströme und Spannungen, **nicht aber Leistungen**, weil die Leistung vom Quadrat abhängt. Berechne zuerst den gesamten Strom und daraus die Leistung.
{{< /callout >}}
