---
title: Spannung und Strom messen
description: Messbereich, Auflösung und wie man Messgeräte anschließt
weight: 1
slug: measurement-basics
math: true
requires:
  - electronics-theory/current-and-voltage
  - electronics-theory/series-and-parallel
---

Dein Multimeter zeigt bei derselben Batterie einmal „1,5“ und einmal „1,482“. Und beim Strommessen knallt plötzlich die Sicherung durch. Beides erklärt sich damit, wie ein Messgerät arbeitet.

## Messbereich und Auflösung

Der **Messbereich** (*range*) ist der Bereich, für den das Gerät gebaut ist. Wird er überschritten, kann das Gerät kaputtgehen.

Die **Auflösung** (*resolution*) ist der kleinste Schritt, den die Anzeige darstellen kann. Springt die Anzeige von 1,270 V auf 1,275 V und dann auf 1,280 V, ist die Auflösung 5 mV.

Beides hängt zusammen: Die Anzeige hat nur eine begrenzte Zahl von Schritten. Verteilst du sie auf einen größeren Bereich, wird jeder Schritt größer. Miss deshalb im **kleinsten Bereich, in den der Wert noch passt**. Kennst du den Wert nicht, beginnst du groß.

## Voltmeter: parallel und hochohmig

Eine Spannung liegt **zwischen zwei Punkten**. Das Voltmeter wird daher **parallel** zum Bauteil angeschlossen.

Es soll die Schaltung dabei möglichst nicht verändern. Durch das Voltmeter soll also fast kein Strom fließen: Sein Innenwiderstand ist sehr **groß**, typisch 10 MΩ.

## Amperemeter: in Serie und niederohmig

Ein Strom fließt **durch** eine Leitung. Um ihn zu messen, trennst du die Leitung auf und setzt das Amperemeter **in Serie** hinein.

Auch hier soll sich nichts ändern, am Messgerät soll fast keine Spannung abfallen: Sein Innenwiderstand ist sehr **klein**, im Bereich von Milliohm.

{{< callout type="warning" >}}
Ein Amperemeter parallel zu einer Spannungsquelle ist praktisch ein Kurzschluss. Darum brennt dabei die Sicherung durch.
{{< /callout >}}

| | Voltmeter | Amperemeter |
|---|---|---|
| Anschluss | parallel | in Serie |
| Innenwiderstand | möglichst groß | möglichst klein |
| Muss aushalten | die höchste Spannung | den höchsten Strom |

## Jetzt du

**Aufgabe 1:** Du willst 3,3 V messen. Zur Wahl stehen die Bereiche 4 V, 40 V und 400 V. Welchen nimmst du, und warum?

{{% details title="Lösung" closed="true" %}}
Den **4-V-Bereich**. 3,3 V passen hinein, und die Schritte der Anzeige sind dort am kleinsten.
{{% /details %}}

**Aufgabe 2:** Ein Voltmeter mit 10 MΩ hängt an 5 V. Wie viel Strom fließt durch das Gerät?

{{% details title="Lösung" closed="true" %}}
$$
I = \frac{U}{R} = \frac{5\,\mathrm{V}}{10\,\mathrm{M\Omega}} = 0{,}5\,\mu\mathrm{A}
$$
{{% /details %}}
