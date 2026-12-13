---
title: MOSFET schalten
description: Gate-Kapazitäten, Miller-Plateau und Gate-Widerstand
weight: 5
slug: mosfet-switching
math: true
requires:
  - electronics-theory/mosfet
  - electronics-theory/capacitor
---

Du schaltest einen [MOSFET]({{< electronics-theory "mosfet" >}}) 100 000-mal pro Sekunde, und er wird heiß, obwohl $R_{DS(on)}$ winzig ist. Die Wärme entsteht **beim Umschalten**.

## Das Gate ist ein Kondensator

{{< diagram "electronics-theory/transistors/mosfet-switch" >}}

Zwischen den Anschlüssen liegen Kapazitäten, vor allem $C_{GS}$ (Gate–Source) und $C_{GD}$ (Gate–Drain). Um den MOSFET einzuschalten, muss der Treiber sie über den Gate-Widerstand $R_G$ laden. Für die Ladung gilt:

$$
I \cdot \Delta t = C \cdot \Delta U
$$

Mehr Ladestrom bedeutet also kürzere Schaltzeit.

## Der Ablauf beim Einschalten

{{< diagram "electronics-theory/transistors/mosfet-timing" "34rem" >}}

1. **Laden bis $U_{TH}$** ($\Delta t_1$): $U_{GS}$ steigt. Noch fließt kein Drainstrom. Danach beginnt $I_D$ zu steigen.
2. **Miller-Plateau** ($\Delta t_2$): $U_{DS}$ fällt von $V_{CC}$ auf fast 0. Dabei muss $C_{GD}$ umgeladen werden. Der ganze Gatestrom geht dorthin, $U_{GS}$ **bleibt stehen**.
3. **Durchsteuern:** $U_{GS}$ steigt weiter bis zur Treiberspannung, $R_{DS(on)}$ erreicht sein Minimum.

Beim Ausschalten läuft alles rückwärts ab.

In den Phasen 1 und 2 gelten näherungsweise

$$
\Delta t_1 = \frac{(C_{GS} + C_{GD}) \cdot U_{TH}}{I_G}
$$

$$
\Delta t_2 = \frac{C_{GD} \cdot V_{CC}}{I_G}
$$

mit dem Gatestrom

$$
I_G \approx \frac{U_G}{R_G}
$$

$U_G$ ist die Spannung des Treibers. Weil $U_{GS}$ beim Laden steigt, ist das eine Abschätzung.

## Der Gate-Widerstand

- **Kleines $R_G$:** schnelles Schalten, wenig Wärme, aber steile Flanken, die schwingen und stören.
- **Großes $R_G$:** ruhige Flanken, aber lange Schaltzeiten und mehr Wärme.

Ein Mikrocontroller-Pin liefert für schnelles Schalten zu wenig Strom. Dafür gibt es **Gate-Treiber**.

## Jetzt du

**Aufgabe:** $C_{GD} = 100\,\mathrm{pF}$, $V_{CC} = 12\,\mathrm{V}$, $U_G = 10\,\mathrm{V}$, $R_G = 100\,\Omega$. Wie lang dauert das Plateau etwa?

{{% details title="Lösung" closed="true" %}}
$$
I_G = \frac{10\,\mathrm{V}}{100\,\Omega} = 100\,\mathrm{mA}
$$
$$
\Delta t_2 = \frac{100\,\mathrm{pF} \cdot 12\,\mathrm{V}}{100\,\mathrm{mA}} = 12\,\mathrm{ns}
$$
{{% /details %}}
