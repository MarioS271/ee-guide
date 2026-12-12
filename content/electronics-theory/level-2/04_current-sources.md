---
title: Stromquellen
description: Quellen, die einen festen Strom liefern
weight: 4
slug: current-sources
math: true
---

Eine Spannungsquelle hält die Spannung fest, und der Strom richtet sich nach der Last. Eine **Stromquelle** macht es umgekehrt: Sie hält den **Strom** fest, und die Spannung stellt sich so ein, wie es dafür nötig ist.

## Ideal und real

Eine ideale Stromquelle drückt ihren Strom durch jede Last. Eine reale verhält sich wie eine ideale mit einem Innenwiderstand **parallel** dazu. Durch ihn geht ein Teil des Stroms verloren.

{{< circuit "current-source-real" >}}

Je **größer** $R_i$, desto weniger geht verloren. Bei der idealen Stromquelle ist $R_i$ unendlich groß.

Die beiden Widerstände bilden einen [Stromteiler]({{< electronics-theory "current-divider" >}}):

Wie beim Stromteiler steht im Zähler der Widerstand des **anderen** Zweigs. Die Spannung an beiden ist Strom mal Parallelwiderstand, geteilt durch $R_a$ ergibt sie den Strom durch die Last:

$$
I_a = \frac{U}{R_a} = I_q \cdot \frac{R_i \cdot R_a}{(R_i + R_a) \cdot R_a} = I_q \cdot \frac{R_i}{R_i + R_a}
$$

## Die zwei Extremfälle

| Zustand | Last | Strom durch die Last | Spannung |
|---|---|---|---|
| **Kurzschluss** | Draht (0 Ω) | $I_q$ | 0 |
| **Leerlauf** | nichts angeschlossen | 0 | am größten |

Im Leerlauf muss der ganze Strom durch den Innenwiderstand:

$$
U_{LL} = I_q \cdot R_i
$$

{{< callout type="warning" >}}
Bei Stromquellen ist der **Leerlauf** der gefährliche Fall: Die Spannung steigt, weil die Quelle versucht, ihren Strom auch durch die Luft zu treiben. Ein Kurzschluss dagegen ist harmlos.
{{< /callout >}}

## Beispiel

$I_q = 10\,\mathrm{mA}$, $R_i = 100\,\mathrm{k\Omega}$, $R_a = 1\,\mathrm{k\Omega}$:

$$
I_a = 10\,\mathrm{mA} \cdot \frac{100}{101} \approx 9{,}9\,\mathrm{mA}
$$
