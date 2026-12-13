---
title: SEPIC-Wandler
description: Ein Wandler, der höher oder tiefer kann, mit Bauteilauslegung und Regelung
weight: 3
slug: sepic
math: true
requires:
  - electronics-theory/switching-converters
  - electronics-theory/capacitor
  - electronics-theory/transistor-switch
---

Ein Akku liefert voll geladen 14 V und fast leer 10 V, das Gerät braucht immer 12 V. Ein reiner [Abwärts- oder Aufwärtswandler]({{< electronics-theory "switching-converters" >}}) schafft nur eine Richtung. Der **SEPIC** (*single ended primary inductor converter*) kann beides, ohne die Spannung umzudrehen.

## Die Schaltung

{{< diagram "electronics-theory/converters/sepic" >}}

Zwei Spulen $L_1$, $L_2$, ein **Koppelkondensator** $C_1$ dazwischen, Schalter, Diode und Ausgangskondensator $C_2$.

1. **Schalter zu:** $L_1$ liegt an $U_E$ und lädt sich auf. $C_1$ entlädt sich über den Schalter in $L_2$. Die Diode sperrt, $C_2$ versorgt die Last.
2. **Schalter offen:** Beide Spulen treiben ihren Strom weiter durch die Diode zum Ausgang. Dabei wird $C_1$ wieder geladen.

$C_1$ lässt nur Änderungen durch und trennt den Ausgang gleichstrommäßig vom Eingang. Die Ausgangsspannung ist

$$
U_A = U_E \cdot \frac{t_{on}}{t_{off}}
$$

Ist $t_{on} < t_{off}$, wird abwärts gewandelt, sonst aufwärts.

## Auslegung an einem Beispiel

Gesucht: 12 V auf 15 V, 1 W, Frequenz 11 kHz.

**Schaltzeiten:**

$$
t_{on} = T \cdot \frac{U_A}{U_E + U_A} = 90{,}9\,\mu\mathrm{s} \cdot \frac{15}{27} \approx 50{,}5\,\mu\mathrm{s}
$$

$$
t_{off} = T - t_{on} \approx 40{,}4\,\mu\mathrm{s}
$$

**Ströme:**

$$
I_A = \frac{P}{U_A} = 66{,}7\,\mathrm{mA}
$$

$$
I_E = \frac{P}{U_E} = 83{,}3\,\mathrm{mA}
$$

**Spulen** (Strom sinkt gerade bis 0, also $\Delta I = 2 \cdot I_E$):

$$
L_1 = L_2 = \frac{U_E \cdot t_{on}}{\Delta I} = \frac{12\,\mathrm{V} \cdot 50{,}5\,\mu\mathrm{s}}{166{,}7\,\mathrm{mA}} \approx 3{,}64\,\mathrm{mH}
$$

**Kondensatoren** $C_1$ und $C_2$, für eine erlaubte Welligkeit $\Delta U_C$ von 0,1 V:

$$
C = \frac{I_A \cdot t_{on}}{\Delta U_C} \approx 33{,}7\,\mu\mathrm{F}
$$

Gewählt werden die nächstgrößeren Werte: 4,7 mH und 47 µF.

## Den Takt erzeugen: NE555

Der Timer-IC **NE555** liefert das Rechteck für das Gate. Seine Zeiten ergeben sich aus Widerständen und einem Kondensator, je Abschnitt

$$
t = 0{,}693 \cdot R \cdot C
$$

Der Faktor ist $\ln 2$: So lange braucht der [Kondensator]({{< electronics-theory "capacitor" >}}), um zwischen einem und zwei Dritteln der Versorgung zu wechseln.

## Regeln

Ohne Regelung ändert sich $U_A$ mit der Last. Deshalb misst ein Spannungsteiler (180 kΩ und ein 50-kΩ-Poti) die Ausgangsspannung und steuert einen BC546A. Steigt $U_A$ über den Sollwert, bekommt der Transistor etwa 0,6 V an der Basis, leitet und zieht den Steueranschluss (Pin 5) des NE555 hinunter. Damit verkürzt sich $t_{on}$, und die Spannung sinkt. Mit dem Poti stellt man so etwa 4,6 V bis 14,4 V ein.

Ein so aufgebauter Wandler erreicht 14,9 V bei 9,73 kHz. Schwingungen auf den Signalen kommen typischerweise von **langen Masseleitungen**: Eine große Masseschleife wirkt als Induktivität. Leistungsteil kurz und dick verdrahten.

## Jetzt du

**Aufgabe:** $U_E = 12\,\mathrm{V}$, $U_A = 9\,\mathrm{V}$. Welches Verhältnis $\frac{t_{on}}{t_{off}}$ ist nötig?

{{% details title="Lösung" closed="true" %}}
$$
\frac{t_{on}}{t_{off}} = \frac{9\,\mathrm{V}}{12\,\mathrm{V}} = 0{,}75
$$
{{% /details %}}
