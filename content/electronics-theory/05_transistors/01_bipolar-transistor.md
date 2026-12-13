---
title: Bipolartransistor
description: Ein kleiner Strom steuert einen großen
weight: 1
slug: bipolar-transistor
math: true
requires:
  - electronics-theory/diode
  - electronics-theory/current-sources
---

Ein Mikrocontroller-Pin liefert vielleicht 10 mA. Ein Lüfter braucht 100 mA. Du brauchst ein Bauteil, mit dem ein kleiner Strom einen großen steuert: den **Transistor**.

## Drei Anschlüsse

Der **Bipolartransistor** (BJT, *bipolar junction transistor*) hat drei Anschlüsse: **Basis** (B, Steuereingang), **Kollektor** (C) und **Emitter** (E). Der große Strom fließt von C nach E, gesteuert wird er über B.

{{< diagram "electronics-theory/transistors/bjt-layers" "36rem" >}}

Er besteht aus drei Halbleiterschichten. Beim **NPN**-Typ: N (Emitter), P (Basis), N (Kollektor). *N* hat freie Elektronen, *P* Lücken für Elektronen. Das sieht aus wie zwei [Dioden]({{< electronics-theory "diode" >}}), verhält sich aber anders. **Zwei einzelne Dioden sind kein Transistor**, denn entscheidend ist, dass die Basis hauchdünn ist (wenige µm):

1. Die Strecke Basis–Emitter wird wie eine Diode leitend gemacht (ab etwa 0,7 V).
2. Der Emitter schickt Elektronen in die Basis. Er ist stärker dotiert als der Kollektor, liefert also viele.
3. Die Basis ist so dünn, dass fast alle durchrutschen und vom Kollektor abgesaugt werden.
4. Nur wenige verlassen den Transistor über den Basisanschluss.

## Stromverstärkung

Das Verhältnis zwischen den beiden Strömen ist annähernd fest. Es heißt **Stromverstärkung** $B$ (im Datenblatt $h_{FE}$):

$$
I_C = B \cdot I_B
$$

Am Emitter kommt beides zusammen heraus:

$$
I_E = I_C + I_B
$$

Weil $I_B$ klein ist, gilt $I_E \approx I_C$. Bei den verbreiteten Typen BC546 bis BC550 sagt der Buchstabe am Ende die Gruppe: A etwa 200, B etwa 330, C etwa 450. $B$ streut stark und ändert sich mit Temperatur und Strom.

## PNP

Beim **PNP** sind die Schichten vertauscht. Alle Spannungen und Ströme kehren sich um: Er leitet, wenn die Basis etwa 0,7 V **unter** dem Emitter liegt. Zu den NPN-Typen BC54x gehören die PNP-Typen BC55x. Im Schaltzeichen zeigt der Emitterpfeil beim NPN nach außen, beim PNP nach innen.

## Ersatzschaltung

Für Rechnungen mit Gleichstrom ersetzt man den Transistor durch bekannte Teile: zwischen B und E eine Diode, zwischen C und E eine [Stromquelle]({{< electronics-theory "current-sources" >}}) mit $I = B \cdot I_B$.

## Kennlinien

**Eingang:** $I_B$ über $U_{BE}$ ist eine Diodenkennlinie. Ein Zehntel Volt mehr vervielfacht den Strom. Darum steuert man die Basis immer über einen Widerstand an. Genau beschreibt das

$$
I_C = I_S \cdot \left(e^{\frac{U_{BE}}{U_T}} - 1\right)
$$

mit dem winzigen Sättigungsstrom $I_S$ (pA bis nA) und der **Temperaturspannung** $U_T$:

$$
U_T = \frac{k \cdot T}{e} \approx 26\,\mathrm{mV}
$$

($k = 1{,}38 \cdot 10^{-23}\,\mathrm{J/K}$ Boltzmann-Konstante, $T$ Temperatur in Kelvin, $e$ im Nenner die Elementarladung.)

**Ausgang:** $I_C$ über $U_{CE}$ hat drei Bereiche:

| Bereich | Verhalten | Verwendung |
|---|---|---|
| gesperrt ($I_B = 0$) | hochohmig, kein Strom | Schalter offen |
| ohmsch (Sättigung, kleines $U_{CE}$) | wirkt wie ein kleiner Widerstand | [Schalter]({{< electronics-theory "transistor-switch" >}}) geschlossen |
| Stromquellenbereich | $I_C$ hängt kaum von $U_{CE}$ ab | [Stromquelle]({{< electronics-theory "transistor-current-source" >}}), Verstärker |

## Jetzt du

**Aufgabe:** $B = 200$, $I_B = 50\,\mu\mathrm{A}$. Wie groß sind $I_C$ und $I_E$?

{{% details title="Lösung" closed="true" %}}
$$
I_C = B \cdot I_B = 200 \cdot 50\,\mu\mathrm{A} = 10\,\mathrm{mA}
$$
$$
I_E = I_C + I_B = 10{,}05\,\mathrm{mA}
$$
{{% /details %}}
