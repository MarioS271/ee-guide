---
title: Das ohmsche Gesetz
description: Wie Strom, Spannung und Widerstand zusammenhängen
weight: 4
slug: ohms-law
math: true
requires:
  - electronics-theory/current-and-voltage
  - electronics-theory/resistance
---

Du hängst ein Bauteil an eine Batterie. Wie viel Strom fließt jetzt? Zu viel, und etwas wird heiß oder geht kaputt. Zu wenig, und gar nichts passiert. Das ohmsche Gesetz sagt dir die Antwort, bevor du irgendetwas ansteckst.

Strom sieht man nicht. Wasser schon, also fangen wir damit an.

## Stell dir ein Wasserrohr vor

Eine Pumpe treibt Wasser im Kreis durch ein Rohr. An einer Stelle ist das Rohr enger.

{{< diagram "electronics-theory/basics/water-circuit" >}}

Drei Dinge passieren hier, und jedes hat in der Elektronik einen Namen:

- Die **Pumpe** drückt das Wasser voran. Ihr Druck entspricht der **Spannung** $U$.
- Das **Wasser fließt**. Wie viel pro Sekunde vorbeikommt, entspricht dem **Strom** $I$.
- Die **Engstelle** bremst. Sie entspricht dem **Widerstand** $R$.

## Warum fließt genau so viel?

An der Engstelle wird gedrängelt: Das Wasser reibt an der Wand und drückt **gegen die Pumpe zurück**. Und zwar umso stärker, je schneller es fließt. Steht das Wasser still, drückt nichts zurück.

Schaltest du die Pumpe ein, wird das Wasser deshalb so lange schneller, bis das **Zurückdrücken genauso stark ist wie der Pumpendruck**. Bei dieser Geschwindigkeit bleibt es.

## Mehr Druck

Jetzt drückt die Pumpe **doppelt so stark**. Das Wasser darf also so lange schneller werden, bis auch der Gegendruck doppelt so stark ist. Gegen diese Engstelle heißt das: Es muss **doppelt so viel Wasser** pro Sekunde durch.

Elektrisch ist es genauso. Ein Widerstand mit 100 Ω „drückt“ mit 1 V zurück für je 10 mA, die durch ihn fließen:

| Spannung der Quelle | So viel Strom, bis der Widerstand genauso stark zurückhält | Strom |
|---|---|---|
| 5 V | 5 × 10 mA | 50 mA |
| 10 V | 10 × 10 mA | **100 mA** |

**Doppelte Spannung, doppelter Strom.**

## Engere Stelle

Jetzt bleibt die Pumpe, wie sie ist, aber die Engstelle bremst doppelt so stark. Jeder Liter pro Sekunde drückt nun doppelt so fest zurück. Der Gegendruck erreicht den Pumpendruck also schon bei der **halben Menge**.

Ein Widerstand mit 200 Ω hält mit 2 V je 10 mA zurück:

| Spannung | Widerstand | Strom |
|---|---|---|
| 10 V | 100 Ω | 100 mA |
| 10 V | 200 Ω | **50 mA** |

**Doppelter Widerstand, halber Strom.**

## Die Formel

Du weißt jetzt: Der Strom wächst mit der Spannung und schrumpft mit dem Widerstand. Genau das steht in einer Zeile:

$$
I = \frac{U}{R}
$$

Das ist das **ohmsche Gesetz**. Meistens wird es nach der Spannung umgestellt. Dazu nimmst du beide Seiten mal $R$:

$$
I \cdot R = \frac{U}{R} \cdot R \quad\Rightarrow\quad U = R \cdot I
$$

Und wenn du den Widerstand suchst, teilst du durch $I$:

$$
\frac{U}{I} = \frac{R \cdot I}{I} \quad\Rightarrow\quad R = \frac{U}{I}
$$

Kennst du zwei der drei Größen, hast du die dritte.

| Größe | Zeichen | Einheit |
|---|---|---|
| Spannung | $U$ | V (Volt) |
| Strom | $I$ | A (Ampere) |
| Widerstand | $R$ | Ω (Ohm) |

## Vom Rohr zum Schaltbild

Derselbe Kreislauf, elektrisch gezeichnet:

{{< diagram "electronics-theory/basics/simple-circuit" >}}

Aus der Pumpe wird die **Spannungsquelle** (der Kreis, zum Beispiel eine Batterie), aus der Engstelle der **Widerstand** (das Rechteck), aus dem Rohr die Leitungen. **Blaue Pfeile** zeigen Spannungen, **rote Pfeile** Ströme.

Eines ist anders als beim Wasser: Aus einem abgeschnittenen Rohr läuft Wasser heraus. Aus einem abgeschnittenen Draht läuft nichts. Strom fließt nur, wenn der **Kreis geschlossen** ist.

## Jetzt du

**Beispiel:** An einem Widerstand von 1 kΩ (= 1000 Ω) liegen 5 V. Wie groß ist der Strom?

$$
I = \frac{U}{R} = \frac{5\,\mathrm{V}}{1000\,\Omega} = 0{,}005\,\mathrm{A} = 5\,\mathrm{mA}
$$

**Aufgabe 1:** Eine 9-V-Batterie, ein Widerstand mit 450 Ω. Wie viel Strom fließt?

{{% details title="Lösung" closed="true" %}}
$$
I = \frac{U}{R} = \frac{9\,\mathrm{V}}{450\,\Omega} = 0{,}02\,\mathrm{A} = 20\,\mathrm{mA}
$$
{{% /details %}}

**Aufgabe 2:** An 12 V sollen genau 0,5 A fließen. Welchen Widerstand brauchst du?

{{% details title="Lösung" closed="true" %}}
$$
R = \frac{U}{I} = \frac{12\,\mathrm{V}}{0{,}5\,\mathrm{A}} = 24\,\Omega
$$
{{% /details %}}

{{< callout type="info" >}}
Das ohmsche Gesetz gilt für Widerstände. Bei manchen Bauteilen, zum Beispiel Leuchtdioden, wächst der Strom nicht gleichmäßig mit der Spannung.
{{< /callout >}}
