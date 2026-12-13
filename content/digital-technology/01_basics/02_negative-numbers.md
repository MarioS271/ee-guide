---
title: Negative Zahlen
description: Vorzeichenbit, Einer- und Zweierkomplement, Offset
weight: 2
slug: negative-numbers
math: true
requires:
  - digital-technology/number-systems
---

Ein Bit kann 0 oder 1 sein, ein Minuszeichen gibt es nicht. Trotzdem rechnet jeder Mikrocontroller mit −5. Dafür braucht es eine Vereinbarung, was die Bits bedeuten. (Wie [Binärzahlen]({{< digital-technology "number-systems" >}}) aufgebaut sind, solltest du schon wissen.)

## Die naheliegende Idee: ein Vorzeichenbit

Das MSB wird zum Vorzeichen: 0 heißt plus, 1 heißt minus. Der Rest ist der Betrag. Das ist die **Vorzeichen-Betrags-Darstellung**:

$$
+25 = 0001\,1001 \qquad -25 = 1001\,1001
$$

Zum Lesen ist das einfach, zum Rechnen nicht: Es gibt **zwei Nullen** (+0 und −0), und ein gewöhnliches Addierwerk liefert bei $25 + (-25)$ nicht 0.

## Einerkomplement

Für eine negative Zahl werden **alle Bits invertiert**:

$$
-25 = \overline{0001\,1001} = 1110\,0110
$$

Auch hier gibt es zwei Nullen. Verwendet wird es zum Beispiel bei Prüfsummen.

## Zweierkomplement

**Einerkomplement plus 1.** Diese Darstellung verwenden praktisch alle Prozessoren:

$$
-25 = 1110\,0110 + 1 = 1110\,0111
$$

Warum das so gut funktioniert, siehst du beim Addieren:

$$
0001\,1001 + 1110\,0111 = 1\,0000\,0000
$$

Das Ergebnis hat neun Bit. In 8 Bit passt die vorderste 1 nicht mehr hinein, übrig bleibt $0000\,0000$, also null. Addieren und Subtrahieren geht damit mit **demselben** Addierwerk, und es gibt nur eine Null.

Am MSB erkennst du weiterhin das Vorzeichen.

**Zurückrechnen:** Ist das MSB 1, invertierst du wieder alle Bits und addierst 1. Das ergibt den Betrag.

$$
1001\,0011 \;\rightarrow\; 0110\,1100 + 1 = 0110\,1101 = 109 \;\Rightarrow\; -109
$$

## Offset-Darstellung

Hier steht $0000\ldots$ für die **negativste** Zahl, und von dort wird hochgezählt. Das ist bei Analog-Digital-Wandlern üblich.

## Alle vier im Vergleich (4 Bit)

| Zahl | Vorzeichen-Betrag | Einerkomplement | Zweierkomplement | Offset (−7 = 0000) |
|---|---|---|---|---|
| +7 | 0111 | 0111 | 0111 | 1110 |
| +2 | 0010 | 0010 | 0010 | 1001 |
| +1 | 0001 | 0001 | 0001 | 1000 |
| 0 | 0000 / 1000 | 0000 / 1111 | 0000 | 0111 |
| −1 | 1001 | 1110 | 1111 | 0110 |
| −2 | 1010 | 1101 | 1110 | 0101 |
| −7 | 1111 | 1000 | 1001 | 0000 |

## Welcher Bereich passt in 8 Bit?

| Typ in C | Bedeutung | Bereich |
|---|---|---|
| `uint8_t` | ohne Vorzeichen | 0 … 255 |
| `int8_t` | Zweierkomplement | −128 … 127 |

Auf der negativen Seite passt eine Zahl mehr hinein, weil die Null zu den Bitmustern mit MSB 0 gehört. $1000\,0000$ ist −128.

## Jetzt du

**Aufgabe 1:** Stelle −106 als 8-Bit-Zahl im Zweierkomplement dar.

{{% details title="Lösung" closed="true" %}}
Zuerst die positive Zahl:
$$
+106 = 0110\,1010
$$
Alle Bits invertieren:
$$
1001\,0101
$$
Plus 1:
$$
-106 = 1001\,0110
$$
{{% /details %}}

**Aufgabe 2:** Welche Zahl ist $1010\,1010$ im Zweierkomplement?

{{% details title="Lösung" closed="true" %}}
Das MSB ist 1, die Zahl ist negativ. Alle Bits invertieren:
$$
0101\,0101
$$
Plus 1 ergibt den Betrag:
$$
0101\,0110 = 86
$$
Die Zahl ist also:
$$
-86
$$
{{% /details %}}
