---
title: Vom Signal zur Zahl
description: Messkette, Abtastung und Quantisierung
weight: 1
slug: analog-digital-converter
math: true
requires:
  - digital-technology/number-systems
  - electronics-theory/sine
---

Ein Mikrofon liefert eine stufenlose Spannung. Dein Handy kann aber nur Zahlen speichern. Irgendwo muss aus der Spannung eine Zahl werden. Das Bauteil dafür heißt **Analog-Digital-Wandler** (*ADC*): Hinein geht eine Spannung, heraus kommt eine Zahl.

## Die Messkette

Bis aus einer Messgröße eine brauchbare Zahl wird, durchläuft sie mehrere Stationen:

1. **Eingangskreis:** Spannungsteiler oder Messwiderstand, dazu Schutzbauteile. Er macht aus der Messgröße eine verträgliche Spannung.
2. **[Messverstärker]({{< electronics-theory "operational-amplifier" >}}):** macht aus schwachen Signalen starke.
3. **[Filter]({{< electronics-theory "filters" >}}):** unterdrückt, was nicht zum Signal gehört.
4. **Abtasten und Halten** (*Sample & Hold*): Der Wandler braucht etwas Zeit. Solange wird der Wert festgehalten.
5. **Quantisieren:** macht daraus eine Zahl.
6. **Mikrocontroller:** rechnet, skaliert, korrigiert Fehler.

Zwei Dinge gehen beim Wandeln verloren: Der Wandler schaut nur **ab und zu** hin, und er kennt nur **bestimmte Werte**.

## Abtastung: nur ab und zu hinschauen

Die Zahl der Messungen pro Sekunde ist die **Abtastfrequenz**. Sind es genug, ist die Kurve gut zu erkennen. Sind es zu wenige, sieht es so aus, als wäre das Signal viel langsamer, so wie sich ein Wagenrad im Film scheinbar rückwärts dreht. Dieser Fehler heißt **Aliasing**:

{{< diagram "measurement-technology/adc/sampling" >}}

{{< callout type="info" >}}
Die Abtastfrequenz muss **mehr als doppelt so hoch** sein wie die höchste Frequenz im Signal. Damit keine höheren Frequenzen hineinkommen, sitzt vor dem Wandler ein Tiefpass.
{{< /callout >}}

## Quantisierung: nur bestimmte Werte

Ein Wandler gibt seine Zahl mit $n$ [Bit]({{< digital-technology "intro" >}}) aus. Damit gibt es nur $2^n$ verschiedene Zahlen, bei 8 Bit also 256, von 0 bis 255. Aus der glatten Kennlinie wird eine Treppe:

{{< diagram "measurement-technology/adc/quantisation" >}}

Zwischen $2^n$ Werten liegen $2^n - 1$ Stufen. Der **Wertebereich** $W$ ist die Spannung, die der höchsten Zahl entspricht. Eine Stufe ist also:

$$
s = \frac{W}{2^n - 1}
$$

Der **Digitalwert** $d$ ist die Zahl der Stufen, die in die Eingangsspannung $U_{ADC}$ passen, gerundet:

$$
d = \frac{U_{ADC}}{s}
$$

Durch das Runden entsteht der **Quantisierungsfehler** $E_q$. Er ist höchstens eine halbe Stufe:

$$
|E_q| \leq \frac{s}{2}
$$

**Beispiel:** 8 Bit, $W = 3{,}3\,\mathrm{V}$, am Eingang 2 V:

$$
s = \frac{3{,}3\,\mathrm{V}}{255} \approx 12{,}94\,\mathrm{mV}
$$

$$
d = \frac{2\,\mathrm{V}}{12{,}94\,\mathrm{mV}} \approx 154{,}5 \rightarrow 155
$$

Zurückgerechnet sind das $155 \cdot s \approx 2{,}006\,\mathrm{V}$, also 6 mV daneben.

## Arten von Wandlern

| Verfahren | Eigenschaft |
|---|---|
| Delta-Sigma | hohe Auflösung |
| Sukzessive Approximation (SAR) | Mittelweg |
| Parallel (Flash) | sehr schnell, ungenau |

Wandler unterscheiden sich außerdem in:

- **Auflösung** (Zahl der Bit)
- **Eingangsbereich:** unipolar (nur positiv, etwa 0 bis 3,3 V) oder bipolar (etwa −1 bis 1 V)
- **Referenzspannung**, mit der verglichen wird: intern oder extern
- **Anschluss:** im Mikrocontroller eingebaut, oder ein eigener Baustein, der über eine Datenleitung (I²C oder SPI) mit ihm redet

## Jetzt du

**Aufgabe:** Ein Teiler aus 9 MΩ (oben) und 1 MΩ (unten) liegt an 22,873 V. Der 10-Bit-Wandler am unteren Widerstand hat $W = 5\,\mathrm{V}$. Welchen Digitalwert liefert er?

{{% details title="Lösung" closed="true" %}}
$$
U_{ADC} = 22{,}873\,\mathrm{V} \cdot \frac{1}{10} = 2{,}2873\,\mathrm{V}
$$
$$
s = \frac{5\,\mathrm{V}}{1023} \approx 4{,}888\,\mathrm{mV}
$$
$$
d = \frac{U_{ADC}}{s} \approx 468
$$
{{% /details %}}
