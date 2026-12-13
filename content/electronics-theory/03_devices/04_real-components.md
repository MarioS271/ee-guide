---
title: Reale Bauteile
description: ESR, Verlustfaktor, Güte und Skin-Effekt
weight: 4
slug: real-components
math: true
requires:
  - electronics-theory/reactance
  - electronics-theory/resonance
---

Du baust eine schnelle Schaltung, rechnest alles richtig, und sie verhält sich trotzdem anders. Im Schaltplan ist ein Kondensator nur ein Kondensator. Der echte hat Anschlussdrähte, wird warm und ist bei hohen Frequenzen plötzlich etwas anderes.

## Ersatzschaltbilder

Man beschreibt ein echtes Bauteil, indem man sich die unerwünschten Eigenschaften als **zusätzliche ideale Bauteile** dazudenkt. Das heißt **Ersatzschaltbild**:

{{< diagram "electronics-theory/devices/real-components" >}}

## Der reale Kondensator

Im Isolator, in den Anschlüssen und durch kleine Leckströme geht Energie verloren. Alle diese Verluste fasst man in einem Widerstand in Serie zusammen, dem **ESR** (*Equivalent Series Resistance*). Er hängt von der Frequenz ab.

Wie schlecht ist ein Kondensator? Man vergleicht die Spannung am ESR (Verlust) mit der am idealen Teil (Nutzen). Das ist der **Verlustfaktor**:

$$
\tan\delta = \frac{U_{ESR}}{U_C}
$$

Durch beide fließt derselbe Strom $I$, er kürzt sich weg:

$$
\tan\delta = \frac{I \cdot ESR}{I \cdot \frac{1}{\omega C}} = ESR \cdot \omega C
$$

Je kleiner, desto besser. Der Kehrwert ist die **Güte**, je größer, desto besser:

$$
Q = \frac{1}{\tan\delta} = \frac{1}{ESR \cdot \omega C}
$$

## Die reale Spule

Ihr langer Draht hat einen Widerstand $R_S$. Auch hier vergleicht die Güte Nutzen und Verlust:

$$
Q_L = \frac{U_L}{U_{R_S}} = \frac{\omega L}{R_S}
$$

## Der reale Widerstand

Seine Anschlüsse haben ein wenig Induktivität, zwischen ihnen liegt ein wenig Kapazität. Bei Gleichstrom merkt man nichts davon. Bei tiefen Frequenzen überwiegt der induktive Einfluss, bei sehr hohen der kapazitive: Der Strom geht dann lieber am Widerstand vorbei.

## Skin-Effekt

Wechselstrom erzeugt im eigenen Leiter ein veränderliches Magnetfeld, und das drängt den Strom an die **Oberfläche**. Je höher die Frequenz, desto dünner die genutzte Schicht. Der nutzbare Querschnitt schrumpft, der Widerstand steigt. Darum verwendet man bei hohen Frequenzen viele dünne, voneinander isolierte Drähte statt eines dicken.

## Jetzt du

**Aufgabe:** Ein Kondensator mit 100 µF hat bei 1 kHz einen ESR von 0,1 Ω. Wie groß sind $\tan\delta$ und $Q$?

{{% details title="Lösung" closed="true" %}}
$$
\tan\delta = ESR \cdot \omega C = 0{,}1\,\Omega \cdot 2\pi \cdot 1\,\mathrm{kHz} \cdot 100\,\mu\mathrm{F} \approx 0{,}063
$$
$$
Q = \frac{1}{\tan\delta} \approx 15{,}9
$$
{{% /details %}}
