---
title: Netzteile
description: Vom 230-V-Netz zur glatten Gleichspannung, linear oder getaktet
weight: 1
slug: power-supplies
math: true
requires:
  - electronics-theory/diode
  - electronics-theory/capacitor
  - electronics-theory/rms
  - electronics-theory/operational-amplifier
  - electronics-theory/bipolar-transistor
---

Aus der Steckdose kommen 230 V [Wechselspannung]({{< electronics-theory "dc-and-ac" >}}), deine Schaltung will 5 V Gleichspannung. Dazwischen sitzt das Netzteil.

## Das klassische Netzteil

{{< diagram "electronics-theory/converters/linear-supply" >}}

Jede Stufe löst ein Problem der vorigen:

1. **Transformator:** macht die Spannung klein und trennt die Schaltung elektrisch vom Netz (Sicherheitstrafo). Das Verhältnis der Windungszahlen ist das **Übersetzungsverhältnis**
   $$
   \ddot{u} = \frac{N_1}{N_2} = \frac{U_1}{U_2}
   $$
2. **Brückengleichrichter:** vier [Dioden]({{< electronics-theory "diode" >}}), die auch die negative Halbwelle nach oben klappen. Die Spannung hat nun eine Richtung, fällt aber 100-mal pro Sekunde auf 0.
3. **Glättungskondensator:** lädt sich auf den [Spitzenwert]({{< electronics-theory "rms" >}}) und versorgt die Schaltung in den Lücken. Es bleibt eine Welligkeit $\Delta U \approx \frac{I}{C \cdot 100\,\mathrm{Hz}}$.
4. **Regler:** hält die Ausgangsspannung konstant, egal wie stark belastet wird.

## Was im Linearregler steckt

Ein Längsregler ist ein [Transistor]({{< electronics-theory "bipolar-transistor" >}}) im Stromweg, gesteuert von einem [OPV]({{< electronics-theory "operational-amplifier" >}}). Der OPV vergleicht eine feste **Referenzspannung** mit einem Teil der Ausgangsspannung (Spannungsteiler). Ist der Ausgang zu niedrig, öffnet er den Transistor weiter, ist er zu hoch, schließt er ihn.

Der Transistor „verheizt“ die überschüssige Spannung:

$$
P_V = (U_E - U_A) \cdot I
$$

| Vorteile | Nachteile |
|---|---|
| einfacher Aufbau | schwer (großer Trafo) |
| störarm | schlechter Wirkungsgrad |
| leicht zu reparieren | viel Wärme |

## Schaltnetzteil

Ein **Schaltnetzteil** (SMPS, *switched mode power supply*) richtet zuerst die 230 V gleich und zerhackt die Gleichspannung dann mit einem [MOSFET]({{< electronics-theory "mosfet" >}}) sehr schnell. Bei hoher Frequenz reicht ein winziger Trafo. Der Schalter ist entweder offen (kein Strom) oder geschlossen (fast keine Spannung), in beiden Fällen entsteht kaum Wärme. Weil der Schalter auf der Netzseite sitzt, heißt das **primär getaktet**.

Ergebnis: leicht und sparsam, aber aufwendiger und störanfälliger. Wie man durch Takten eine Gleichspannung wandelt, zeigen die [Schaltwandler]({{< electronics-theory "switching-converters" >}}).

{{< callout type="warning" >}}
In Netzteilen liegt lebensgefährliche Spannung an, bei Schaltnetzteilen auch noch nach dem Ausstecken (geladene Kondensatoren).
{{< /callout >}}

## Jetzt du

**Aufgabe:** Ein Linearregler macht aus 12 V 5 V bei 0,5 A. Wie groß sind Verlustleistung und Wirkungsgrad?

{{% details title="Lösung" closed="true" %}}
$$
P_V = (12\,\mathrm{V} - 5\,\mathrm{V}) \cdot 0{,}5\,\mathrm{A} = 3{,}5\,\mathrm{W}
$$
$$
\eta \approx \frac{5\,\mathrm{V}}{12\,\mathrm{V}} \approx 42\,\%
$$
{{% /details %}}
