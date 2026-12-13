---
title: Kirchhoff's Knoten- und Maschenregel
description: Zwei Regeln, mit denen sich jede Schaltung berechnen lässt
weight: 2
slug: kirchhoff
math: true
requires:
  - electronics-theory/series-and-parallel
---

Bei einem Widerstand reicht das [ohmsche Gesetz]({{< electronics-theory "ohms-law" >}}). Hat eine Schaltung aber Verzweigungen, brauchst du noch zwei Regeln. Beide sind eigentlich Buchhaltung: Es geht nichts verloren.

## Knotenregel: an der Kreuzung

Ein **Knoten** ist ein Punkt, an dem sich Leitungen treffen. Dort kann sich nichts stauen, also muss genauso viel Strom hinaus wie hinein.

{{< diagram "electronics-theory/dc-networks/node" >}}

$$
I_1 = I_2 + I_3
$$

Allgemein: **Summe der zufließenden Ströme = Summe der abfließenden Ströme.** Kommen 5 A an und 2 A gehen nach oben, bleiben für unten 3 A.

## Maschenregel: einmal im Kreis

Eine **Masche** ist ein geschlossener Weg durch die Schaltung. Wanderst du bergauf und bergab und kommst wieder am Start an, bist du wieder auf derselben Höhe. Genauso ist es mit der Spannung.

{{< diagram "electronics-theory/dc-networks/mesh" >}}

$$
U_q = U_1 + U_2
$$

Allgemein: **Die Summe aller Spannungen einer Masche ist null.** Lege eine Umlaufrichtung fest: Pfeile in Umlaufrichtung zählen positiv, Pfeile dagegen negativ.

$$
-U_q + U_1 + U_2 = 0
$$

Bringst du $U_q$ auf die andere Seite, steht wieder die Gleichung von oben da:

$$
U_q = U_1 + U_2
$$

## Und wenn die Richtung unbekannt ist?

Zeichne den Pfeil einfach in irgendeine Richtung. Kommt beim Rechnen ein **negativer** Wert heraus, fließt der Strom andersherum. Der Betrag stimmt trotzdem.

Zwei Bezeichnungen helfen beim Lesen: Bei einem **Verbraucher** zeigen Spannungs- und Strompfeil in dieselbe Richtung, bei einer **Quelle**, die Energie liefert, in entgegengesetzte.

## Jetzt du

**Aufgabe:** Eine Quelle hat 12 V, am ersten Widerstand liegen 8 V. Wie viel liegt am zweiten?

{{% details title="Lösung" closed="true" %}}
$$
U_2 = U_q - U_1 = 12\,\mathrm{V} - 8\,\mathrm{V} = 4\,\mathrm{V}
$$
{{% /details %}}
