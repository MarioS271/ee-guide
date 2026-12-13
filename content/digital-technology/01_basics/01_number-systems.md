---
title: Zahlensysteme
description: Dezimal, binär und hexadezimal umrechnen
weight: 1
slug: number-systems
math: true
---

Ein Computer kennt nur 0 und 1. Wie speichert er dann die Zahl 187? Genauso wie du sie aufschreibst, nur mit zwei Ziffern statt zehn.

## Der Stellenwert

Bei $2413$ zählt jede Ziffer je nach ihrer Stelle anders viel. Jede Stelle ist eine Zehnerpotenz:

$$
2413 = 2 \cdot 10^3 + 4 \cdot 10^2 + 1 \cdot 10^1 + 3 \cdot 10^0 = 2000 + 400 + 10 + 3
$$

Die 10 ist die **Basis** des Systems, und es gibt genau so viele Ziffern (0 bis 9). Mit $n$ Stellen und der Basis $B$ lassen sich $x$ verschiedene Zahlen darstellen:

$$
x = B^n
$$

Jede Stelle kann $B$ Werte annehmen, und bei jeder weiteren Stelle vervielfachen sich die Möglichkeiten wieder um $B$. Zwei Dezimalstellen ergeben $10^2 = 100$ Zahlen (0 bis 99), acht Bit ergeben $2^8 = 256$ Zahlen (0 bis 255).

## Binär: Basis 2

Im Binärsystem ist jede Stelle eine Zweierpotenz:

| Stelle | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|
| Potenz | $2^7$ | $2^6$ | $2^5$ | $2^4$ | $2^3$ | $2^2$ | $2^1$ | $2^0$ |

**Binär → dezimal:** Addiere die Stellenwerte, bei denen eine 1 steht.

$$
1101\,0011_2 = 128 + 64 + 16 + 2 + 1 = 211
$$

**Dezimal → binär:** Teile immer wieder durch 2 und notiere den Rest. Der erste Rest ist das LSB.

| Rechnung | Ergebnis | Rest |
|---|---|---|
| 187 : 2 | 93 | 1 (LSB) |
| 93 : 2 | 46 | 1 |
| 46 : 2 | 23 | 0 |
| 23 : 2 | 11 | 1 |
| 11 : 2 | 5 | 1 |
| 5 : 2 | 2 | 1 |
| 2 : 2 | 1 | 0 |
| 1 : 2 | 0 | 1 (MSB) |

Von unten nach oben gelesen: $187 = 1011\,1011_2$. Probe: $128 + 32 + 16 + 8 + 2 + 1 = 187$.

Der erste Rest ist das LSB, weil er sagt, ob die Zahl ungerade ist. Und nur die Stelle mit dem Wert 1 kann eine Zahl ungerade machen.

## Hexadezimal: Basis 16

Binärzahlen werden schnell lang und unübersichtlich. Das Hexadezimalsystem hat 16 Ziffern: 0 bis 9 und dann A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.

Weil $16 = 2^4$ ist, entspricht **eine Hex-Ziffer genau einem Nibble**:

$$
1011\,1011_2 = \mathrm{BB}_{16}
$$

**Dezimal → hex** geht wie bei binär, nur teilst du durch 16:

| Rechnung | Ergebnis | Rest |
|---|---|---|
| 4738 : 16 | 296 | 2 (niederwertigste Stelle) |
| 296 : 16 | 18 | 8 |
| 18 : 16 | 1 | 2 |
| 1 : 16 | 0 | 1 (höchstwertige Stelle) |

Also $4738 = 1282_{16}$.

{{< callout type="info" >}}
Beim Programmieren erkennst du das System am Präfix: `0b1011` ist binär, `0x7F` ist hexadezimal.
{{< /callout >}}

## Jetzt du

**Aufgabe 1:** Wie viel ist $1001\,1001_2$ dezimal und hexadezimal?

{{% details title="Lösung" closed="true" %}}
$$
128 + 16 + 8 + 1 = 153
$$
Beide Nibbles sind gleich und haben den Wert 9:
$$
1001\,1001_2 = 99_{16}
$$
{{% /details %}}

**Aufgabe 2:** Schreibe 99 als Binärzahl.

{{% details title="Lösung" closed="true" %}}
$$
99 = 64 + 32 + 2 + 1 = 0110\,0011_2
$$
{{% /details %}}

**Aufgabe 3:** Wie viel ist $2\mathrm{F}_{16}$ dezimal?

{{% details title="Lösung" closed="true" %}}
$$
2 \cdot 16 + 15 = 47
$$
{{% /details %}}
