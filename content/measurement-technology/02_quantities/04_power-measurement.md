---
title: Leistung messen
description: Aus Spannung und Strom die Leistung bestimmen, auch bei Wechselstrom
weight: 4
slug: power-measurement
math: true
requires:
  - measurement-technology/measurement-basics
  - electronics-theory/power-and-energy
---

Deine Solaranlage liefert laut Zähler 4,75 kW ins Netz. Wie viel kommt von den Modulen, und wie viel geht im Wechselrichter verloren? Dafür musst du [Leistung]({{< electronics-theory "power-and-energy" >}}) messen.

## Gleichstrom

$$
P = U \cdot I
$$

Du brauchst also Voltmeter und Amperemeter, und wie bei der [Widerstandsmessung]({{< measurement-technology "resistance-measurement" >}}) gibt es zwei Schaltungen:

- **Großer Strom:** spannungsrichtig. Der kleine Strom durch das Voltmeter fällt nicht auf.
- **Kleiner Strom:** stromrichtig. Am Amperemeter fällt dann kaum Spannung ab.

Ein **Zangenamperemeter** misst den Strom durch sein Magnetfeld, ohne die Leitung aufzutrennen. Es bringt keinen Widerstand in den Stromkreis.

{{< callout type="info" >}}
$P = \frac{U^2}{R}$ und $P = I^2 \cdot R$ gelten nur für ohmsche Widerstände. $P = U \cdot I$ brauchst du für alles andere.
{{< /callout >}}

## Das Beispiel Solaranlage

Gemessen werden 520 V und 9,62 A Gleichstrom:

$$
P_{DC} = 520\,\mathrm{V} \cdot 9{,}62\,\mathrm{A} \approx 5{,}002\,\mathrm{kW}
$$

Die Verlustleistung ist der Unterschied zur abgegebenen Leistung, der Wirkungsgrad ihr Verhältnis:

$$
P_V = P_{DC} - P_{AC} = 5{,}002\,\mathrm{kW} - 4{,}75\,\mathrm{kW} = 252\,\mathrm{W}
$$

$$
\eta = \frac{P_{AC}}{P_{DC}} = \frac{4{,}75\,\mathrm{kW}}{5{,}002\,\mathrm{kW}} \approx 95\,\%
$$

## Wechselstrom

Bei Wechselstrom ändern sich Spannung und Strom dauernd, und sie müssen nicht gleichzeitig ihr Maximum haben. Ihre Verschiebung heißt **Phasenwinkel** $\varphi$. Bei sinusförmigen Größen ist die Wirkleistung:

$$
P = U \cdot I \cdot \cos\varphi
$$

$U \cdot I$ allein heißt **Scheinleistung** $S$. Der **Leistungsfaktor** sagt, welcher Anteil davon wirklich umgesetzt wird:

$$
\lambda = \frac{|P|}{S}
$$

## Wie ein Leistungsmessgerät rechnet

Zu jedem Zeitpunkt gilt:

$$
p(t) = u(t) \cdot i(t)
$$

Die gesuchte Wirkleistung ist der Mittelwert davon. Ein digitales Gerät nimmt $N$ Messwerte pro Periode, multipliziert jedes Paar und mittelt:

$$
P \approx \frac{1}{N} \sum_{n=1}^{N} u_n \cdot i_n
$$

Das funktioniert für jede Kurvenform.

## Jetzt du

**Aufgabe:** Ein Motor nimmt an 230 V einen Strom von 2 A auf, $\cos\varphi = 0{,}8$. Wie groß sind $S$ und $P$?

{{% details title="Lösung" closed="true" %}}
$$
S = 230\,\mathrm{V} \cdot 2\,\mathrm{A} = 460\,\mathrm{VA}
$$
$$
P = S \cdot \cos\varphi = 460\,\mathrm{VA} \cdot 0{,}8 = 368\,\mathrm{W}
$$
{{% /details %}}
