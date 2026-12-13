---
title: Filter
description: Frequenzen durchlassen oder unterdrücken
weight: 9
slug: filters
math: true
requires:
  - electronics-theory/reactance
  - electronics-theory/voltage-divider
  - electronics-theory/decibel
---

Du misst eine Temperatur, und die Anzeige zappelt, weil auf der Leitung ein schnelles Störsignal sitzt. Oder umgekehrt: Du willst von einem Mikrofon nur die schnellen Schwingungen und nicht die Gleichspannung darunter. Beides erledigt ein **Filter** aus zwei Bauteilen.

## Die Idee: ein Spannungsteiler, der auf die Frequenz schaut

Ein [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}) aus zwei Widerständen teilt immer gleich. Ersetzt man einen davon durch einen [Kondensator]({{< electronics-theory "capacitor" >}}), hängt die Teilung von der Frequenz ab, denn sein [Blindwiderstand]({{< electronics-theory "reactance" >}}) ändert sich:

$$
|X_C| = \frac{1}{2 \pi f C}
$$

- **Tiefe** Frequenz: großer Widerstand, bei Gleichspannung sperrt er ganz.
- **Hohe** Frequenz: kleiner Widerstand, fast ein Draht.

## Tiefpass: lässt Langsames durch

{{< diagram "electronics-theory/ac-networks/rc-lowpass" >}}

Der Ausgang liegt am Kondensator.

- Langsame Signale: $C$ hat großen Widerstand, an ihm liegt fast die ganze Spannung.
- Schnelle Signale: $C$ ist fast ein Kurzschluss, am Ausgang bleibt fast nichts.

So wird aus dem zappelnden Messwert ein ruhiger.

## Hochpass: lässt Schnelles durch

{{< diagram "electronics-theory/ac-networks/rc-highpass" >}}

$R$ und $C$ sind vertauscht, also auch das Verhalten: Schnelle Signale kommen durch den Kondensator, Gleichspannung bleibt draußen.

## Wo ist die Grenze?

Kein Filter schaltet schlagartig um. Als Grenze nimmt man die Frequenz, bei der beide Bauteile gleich stark bremsen, $|X_C| = R$:

$$
R = \frac{1}{2 \pi f_g C}
$$

Nach der **Grenzfrequenz** umgestellt:

$$
f_g = \frac{1}{2 \pi R C}
$$

Dort kommt noch $\frac{1}{\sqrt{2}} \approx 70{,}7\,\%$ der Eingangsspannung an. Nicht 50 %, weil die beiden Spannungen um 90° [verschoben]({{< electronics-theory "ac-circuits" >}}) sind.

## Das Bode-Diagramm

Die Verhältnisse von Ausgang zu Eingang reichen von 1 bis 0,0001 und weiter. Deshalb gibt man sie in [Dezibel]({{< electronics-theory "decibel" >}}) an:

$$
A = 20 \cdot \log_{10} \frac{U_a}{U_e}
$$

Trägt man die Dezibel über einer logarithmischen Frequenzachse auf, entsteht das **Bode-Diagramm**. Ein Tiefpass mit 1 kΩ und 1 µF ($f_g \approx 159\,\mathrm{Hz}$):

| $f$ | 1 Hz | 10 Hz | 100 Hz | 1 kHz | 10 kHz | 100 kHz |
|---|---|---|---|---|---|---|
| $U_a / U_e$ | 1,00 | 1,00 | 0,85 | 0,16 | 0,016 | 0,0016 |
| in dB | 0 | 0 | −1,4 | −16 | −36 | −56 |

Weit über $f_g$ gilt: Zehnfache Frequenz, ein Zehntel der Spannung, also 20 dB weniger.

## Mit komplexer Rechnung

Als Spannungsteiler mit [komplexen Widerständen]({{< electronics-theory "ac-circuits" >}}) gerechnet, ergibt sich das Verhältnis von Ausgang zu Eingang, die **Übertragungsfunktion** $\underline{H}$, mit $\omega = 2\pi f$:

$$
\underline{H}_{TP} = \frac{1}{1 + j \omega R C}
$$

$$
\underline{H}_{HP} = \frac{j \omega R C}{1 + j \omega R C}
$$

## Jetzt du

**Aufgabe 1:** Tiefpass mit $R = 4{,}7\,\mathrm{k\Omega}$ und $C = 2{,}2\,\mu\mathrm{F}$. Wo liegt die Grenzfrequenz?

{{% details title="Lösung" closed="true" %}}
$$
f_g = \frac{1}{2 \pi \cdot 4{,}7\,\mathrm{k\Omega} \cdot 2{,}2\,\mu\mathrm{F}} \approx 15{,}4\,\mathrm{Hz}
$$
{{% /details %}}

**Aufgabe 2:** Die Grenzfrequenz soll 1 kHz sein, $R = 1{,}2\,\mathrm{k\Omega}$. Welchen Kondensator brauchst du?

{{% details title="Lösung" closed="true" %}}
$$
C = \frac{1}{2 \pi R f_g} = \frac{1}{2 \pi \cdot 1{,}2\,\mathrm{k\Omega} \cdot 1\,\mathrm{kHz}} \approx 133\,\mathrm{nF}
$$
{{% /details %}}
