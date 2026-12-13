---
title: Spannungsteiler
description: Eine Spannung mit zwei Widerständen aufteilen
weight: 3
slug: voltage-divider
math: true
requires:
  - electronics-theory/series-and-parallel
---

Du hast 5 V, aber dein Bauteil verträgt nur 3,3 V. Direkt anstecken wäre sein Ende. Was du brauchst, ist ein Stück von den 5 V, und dafür reichen zwei Widerstände. Diese Schaltung heißt **Spannungsteiler**.

## Die Schaltung

Zwei Widerstände hängen hintereinander (**in Serie**) an einer Spannungsquelle:

{{< diagram "electronics-theory/dc-networks/voltage-divider" >}}

- $U_q$ ist die Spannung der Quelle, also das, was du hast.
- $U_1$ liegt am ersten Widerstand $R_1$.
- $U_2$ liegt am zweiten Widerstand $R_2$. Das ist die Spannung, die du haben willst.

Zwei Dinge erklären die ganze Schaltung:

1. **Durch beide Widerstände fließt derselbe Strom.** Es gibt nur einen Weg, der Strom kann nirgends abbiegen.
2. **Die Quellenspannung teilt sich auf.** Beide Teilspannungen zusammen ergeben wieder $U_q$:

$$
U_q = U_1 + U_2
$$

## Wer bekommt wie viel?

Nach dem [ohmschen Gesetz]({{< electronics-theory "ohms-law" >}}) ist $U = R \cdot I$. Der Strom ist in beiden Widerständen gleich, also fällt **am größeren Widerstand die größere Spannung** ab.

Sind beide gleich groß, wird genau halbiert:

| $R_1$ | $R_2$ | $U_q$ | $U_1$ | $U_2$ |
|---|---|---|---|---|
| 1 kΩ | 1 kΩ | 12 V | 6 V | **6 V** |

Und wenn nicht, wird im selben Verhältnis geteilt:

| $R_1$ | $R_2$ | $U_q$ | $U_1$ | $U_2$ |
|---|---|---|---|---|
| 2 kΩ | 1 kΩ | 12 V | 8 V | **4 V** |
| 1 kΩ | 3 kΩ | 12 V | 3 V | **9 V** |

Schau dir die letzte Zeile an: $R_2$ hat 3 von insgesamt 4 kΩ, also drei Viertel. Und $U_2$ ist drei Viertel von 12 V.

## Die Formel

Hintereinander geschaltete Widerstände addieren sich. Die Quelle „sieht“ also den Widerstand $R_1 + R_2$, damit ist der Strom:

$$
I = \frac{U_q}{R_1 + R_2}
$$

Dieser Strom fließt durch $R_2$. Setzt du ihn dort ins ohmsche Gesetz ein, hast du die Formel:

$$
U_2 = R_2 \cdot I = R_2 \cdot \frac{U_q}{R_1 + R_2} = U_q \cdot \frac{R_2}{R_1 + R_2}
$$

Der Bruch ist der **Anteil** von $R_2$ am gesamten Widerstand.

## Aus 5 V werden 3,3 V

Zurück zum Problem vom Anfang. Mit $R_1 = 1{,}8\,\mathrm{k\Omega}$ und $R_2 = 3{,}3\,\mathrm{k\Omega}$ ergibt sich:

$$
U_2 = 5\,\mathrm{V} \cdot \frac{3{,}3\,\mathrm{k\Omega}}{1{,}8\,\mathrm{k\Omega} + 3{,}3\,\mathrm{k\Omega}} \approx 3{,}24\,\mathrm{V}
$$

Nah genug an 3,3 V, und dein Bauteil ist sicher.

## Der Haken: etwas anschließen

Bis jetzt hing am Abgriff nichts. Man sagt: Der Spannungsteiler ist *unbelastet*. Sobald du dort einen Verbraucher mit dem Widerstand $R_L$ anschließt, bekommt der Strom unten einen zweiten Weg.

{{< diagram "electronics-theory/dc-networks/voltage-divider-loaded" >}}

$R_2$ und $R_L$ liegen nun nebeneinander (**parallel**). Zwei Wege lassen mehr Strom durch als einer, zusammen wirken sie deshalb wie ein **kleinerer** Widerstand:

$$
R_{2L} = \frac{R_2 \cdot R_L}{R_2 + R_L}
$$

In der Formel steht dann $R_{2L}$ statt $R_2$:

$$
U_2 = U_q \cdot \frac{R_{2L}}{R_1 + R_{2L}}
$$

Die Ausgangsspannung **sinkt** also. Mit den Werten von oben:

| Verbraucher $R_L$ | $U_2$ |
|---|---|
| keiner | 3,24 V |
| 33 kΩ | 3,13 V |
| 3,3 kΩ | 2,39 V |

Je mehr Strom der Verbraucher zieht, desto weiter bricht die Spannung ein. Als Stromversorgung taugt ein Spannungsteiler deshalb nicht.

{{< callout type="info" >}}
Faustregel: Ist $R_L$ mindestens zehnmal so groß wie $R_2$, bleibt die Abweichung klein.
{{< /callout >}}

## Jetzt du

**Aufgabe 1:** $U_q = 9\,\mathrm{V}$, $R_1 = 2\,\mathrm{k\Omega}$, $R_2 = 1\,\mathrm{k\Omega}$. Wie groß ist $U_2$?

{{% details title="Lösung" closed="true" %}}
$$
U_2 = 9\,\mathrm{V} \cdot \frac{1\,\mathrm{k\Omega}}{2\,\mathrm{k\Omega} + 1\,\mathrm{k\Omega}} = 3\,\mathrm{V}
$$
{{% /details %}}

**Aufgabe 2:** Aus 12 V sollen 3 V werden, und $R_2$ ist 1 kΩ. Welchen Wert braucht $R_1$?

{{% details title="Lösung" closed="true" %}}
3 V sind ein Viertel von 12 V, der untere Widerstand muss also ein Viertel des gesamten Widerstands sein:
$$
R_{ges} = 4 \cdot R_2 = 4\,\mathrm{k\Omega}
$$
$$
R_1 = R_{ges} - R_2 = 3\,\mathrm{k\Omega}
$$
{{% /details %}}
