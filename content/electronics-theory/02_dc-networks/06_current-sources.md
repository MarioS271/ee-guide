---
title: Stromquellen
description: Quellen, die einen festen Strom liefern
weight: 6
slug: current-sources
math: true
requires:
  - electronics-theory/voltage-sources
  - electronics-theory/current-divider
---

Eine LED soll immer gleich hell leuchten, egal ob die Batterie voll oder halb leer ist. Eine feste Spannung hilft da wenig, du brauchst einen festen **Strom**.

## Was eine Stromquelle ist

Eine [Spannungsquelle]({{< electronics-theory "voltage-sources" >}}) hält die Spannung fest, und der Strom richtet sich nach der Last. Eine **Stromquelle** macht es umgekehrt: Sie hält den **Strom** fest, und die Spannung stellt sich so ein, wie es dafür nötig ist.

Eine Stromquelle mit 10 mA an verschiedenen Lasten:

| Last | Strom | Spannung, die die Quelle dafür anlegt |
|---|---|---|
| 100 Ω | 10 mA | 1 V |
| 1 kΩ | 10 mA | 10 V |

Das Bild dazu: eine Pumpe, die immer genau einen Liter pro Sekunde liefert. Ist das Rohr eng, drückt sie eben stärker.

## Ideal und real

Eine **ideale** Stromquelle drückt ihren Strom durch jede Last. Eine **reale** verliert einen Teil davon. Man beschreibt sie als ideale Quelle mit dem Strom $I_q$ und einem Innenwiderstand $R_i$ **parallel** dazu:

{{< diagram "electronics-theory/dc-networks/current-source-real" >}}

Durch $R_i$ geht der Strom, der nicht bei der Last $R_a$ ankommt. Je **größer** $R_i$, desto weniger geht verloren. Bei der idealen Stromquelle ist $R_i$ unendlich groß.

## Wie viel kommt an?

$R_i$ und $R_a$ liegen nebeneinander, sie bilden einen [Stromteiler]({{< electronics-theory "current-divider" >}}). Wie dort steht im Zähler der Widerstand des **anderen** Zweigs:

$$
I_a = I_q \cdot \frac{R_i}{R_i + R_a}
$$

**Beispiel:** $I_q = 10\,\mathrm{mA}$, $R_i = 100\,\mathrm{k\Omega}$, $R_a = 1\,\mathrm{k\Omega}$:

$$
I_a = 10\,\mathrm{mA} \cdot \frac{100\,\mathrm{k\Omega}}{101\,\mathrm{k\Omega}} \approx 9{,}9\,\mathrm{mA}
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
Bei Stromquellen ist der **Leerlauf** der gefährliche Fall: Die Spannung steigt, weil die Quelle versucht, ihren Strom trotzdem zu treiben. Ein Kurzschluss dagegen ist harmlos.
{{< /callout >}}

## Jetzt du

**Aufgabe:** Welche Leerlaufspannung hat die Quelle aus dem Beispiel?

{{% details title="Lösung" closed="true" %}}
$$
U_{LL} = I_q \cdot R_i = 10\,\mathrm{mA} \cdot 100\,\mathrm{k\Omega} = 1000\,\mathrm{V}
$$
{{% /details %}}
