---
title: Spannungsquellen
description: Ideale und reale Quellen, Innenwiderstand und Ersatzschaltbild
weight: 5
slug: voltage-sources
math: true
requires:
  - electronics-theory/voltage-divider
---

Eine Batterie zeigt ohne Last 9 V. Schließt du etwas an, das viel Strom zieht, sind es plötzlich weniger. Wo ist der Rest?

## Ideal und real

Eine **ideale Spannungsquelle** liefert immer dieselbe Spannung, egal wie viel Strom sie abgeben muss. So etwas gibt es nicht. Jede **reale** Quelle verhält sich wie eine ideale Quelle mit einem kleinen Widerstand in Serie, dem **Innenwiderstand** $R_i$.

{{< diagram "electronics-theory/dc-networks/voltage-source-real" >}}

Der gestrichelte Kasten ist die Batterie, rechts daneben die Last $R_a$. $R_i$ und $R_a$ liegen in Serie, die Quellenspannung teilt sich auf beide auf:

$$
U_q = I \cdot R_i + I \cdot R_a = I \cdot (R_i + R_a)
$$

Nach dem Strom umgestellt:

$$
I = \frac{U_q}{R_i + R_a}
$$

Ein Teil der Spannung bleibt an $R_i$ hängen, nur der Rest kommt an:

$$
U_a = U_q - I \cdot R_i
$$

## Die zwei Extremfälle

| Zustand | Last | Strom | Spannung außen |
|---|---|---|---|
| **Leerlauf** | nichts angeschlossen | 0 | $U_q$ |
| **Kurzschluss** | Draht (0 Ω) | am größten | 0 |

Beim Kurzschluss begrenzt nur noch der Innenwiderstand den Strom:

$$
I_K = \frac{U_q}{R_i + 0} = \frac{U_q}{R_i}
$$

{{< callout type="warning" >}}
Spannungsquellen nie kurzschließen. Bei 12 V und 0,1 Ω fließen 120 A.
{{< /callout >}}

## Beispiel

$U_q = 12\,\mathrm{V}$, $R_i = 0{,}1\,\Omega$, $R_a = 60\,\Omega$:

$$
I = \frac{12\,\mathrm{V}}{60{,}1\,\Omega} \approx 200\,\mathrm{mA}
$$

$$
U_a = I \cdot R_a \approx 11{,}98\,\mathrm{V}
$$

## Ersatzquelle: eine Schaltung als Batterie sehen

Auch ein [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}) verhält sich von außen wie eine reale Spannungsquelle. Du ersetzt ihn in drei Schritten, hier mit 12 V und zweimal 20 kΩ:

1. **Leerlaufspannung** am Abgriff berechnen: 6 V. Das ist die Spannung der Ersatzquelle.
2. **Innenwiderstand** bestimmen: Denk dir die Quelle durch einen Draht ersetzt und miss in den Abgriff hinein. Beide 20 kΩ liegen dann parallel: 10 kΩ.
3. Mit dieser Ersatzquelle weiterrechnen. Bei einer Last von 10 kΩ fließen $6\,\mathrm{V} / 20\,\mathrm{k\Omega} = 0{,}3\,\mathrm{mA}$, und an der Last liegen 3 V.

## Jetzt du

**Aufgabe:** Eine Quelle hat $U_q = 9\,\mathrm{V}$ und $R_i = 1\,\Omega$. Welche Spannung liegt an einer Last von 8 Ω?

{{% details title="Lösung" closed="true" %}}
$$
I = \frac{9\,\mathrm{V}}{9\,\Omega} = 1\,\mathrm{A}
$$
$$
U_a = 1\,\mathrm{A} \cdot 8\,\Omega = 8\,\mathrm{V}
$$
{{% /details %}}
