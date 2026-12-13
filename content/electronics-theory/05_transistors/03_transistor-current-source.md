---
title: Transistor als Stromquelle
description: Konstanter Strom mit einem Emitterwiderstand
weight: 3
slug: transistor-current-source
math: true
requires:
  - electronics-theory/bipolar-transistor
  - electronics-theory/current-sources
---

Eine LED soll gleich hell leuchten, egal ob die Versorgung 9 V oder 12 V hat. Mit einem [Vorwiderstand]({{< electronics-theory "diode" >}}) ändert sich der Strom mit der Spannung. Eine [Stromquelle]({{< electronics-theory "current-sources" >}}) hält ihn fest.

## Der einfache Versuch

Man stellt nur den Basisstrom ein und rechnet mit $I_C = B \cdot I_B$:

$$
R_B = \frac{U_B - U_{BE}}{I_C} \cdot B
$$

Das funktioniert schlecht: $B$ streut von Exemplar zu Exemplar und ändert sich mit der Temperatur, der Strom ebenso.

## Die Lösung: ein Widerstand am Emitter

{{< diagram "electronics-theory/transistors/bjt-current-source" "32rem" >}}

An der Basis liegt eine feste Spannung $U_B$, am Emitter ein Widerstand $R_E$ nach Masse. Die Last hängt am Kollektor.

**Der entscheidende Punkt:** Die Basis-Emitter-Strecke hält fast genau 0,7 V. Der Emitter liegt also immer 0,7 V unter der Basis, und an $R_E$ steht eine feste Spannung:

$$
U_{RE} = U_B - U_{BE}
$$

Damit ist auch der Strom fest, und weil $I_C \approx I_E$:

$$
I_C \approx \frac{U_B - U_{BE}}{R_E}
$$

$B$ kommt nicht mehr vor. Die Schaltung regelt sich selbst:

1. Angenommen, der Strom steigt.
2. Dann steigt die Spannung an $R_E$.
3. Für die Basis-Emitter-Strecke bleibt weniger übrig, der Transistor macht etwas zu.
4. Der Strom sinkt wieder.

Die feste Spannung an der Basis kann eine LED liefern, an der etwa 3 V liegen (oben an der Versorgung mit PNP-Transistor, unten mit NPN-Transistor) oder auch eine Zenerdiode.

## Grenze

Am Transistor muss genug Spannung übrig bleiben. Verlangt die Last so viel, dass er in die Sättigung gerät, ist der Strom nicht mehr konstant.

## Jetzt du

**Aufgabe:** Die Basis liegt an 3 V. Welches $R_E$ ergibt 10 mA?

{{% details title="Lösung" closed="true" %}}
$$
U_{RE} = 3\,\mathrm{V} - 0{,}7\,\mathrm{V} = 2{,}3\,\mathrm{V}
$$
$$
R_E = \frac{2{,}3\,\mathrm{V}}{10\,\mathrm{mA}} = 230\,\Omega
$$
{{% /details %}}
