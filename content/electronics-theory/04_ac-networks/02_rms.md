---
title: Effektivwert
description: Welcher Gleichstrom gleich viel heizt
weight: 2
slug: rms
math: true
requires:
  - electronics-theory/sine
  - electronics-theory/power-and-energy
---

Aus der Steckdose kommen „230 V“. Dabei schwankt die Spannung ständig zwischen +325 V und −325 V, und im Mittel ist sie null. Woher kommt dann die 230? (Was [Wechselspannung]({{< electronics-theory "dc-and-ac" >}}) ist, solltest du schon wissen.)

## Die Frage dahinter

Ein Heizstab an dieser Spannung wird warm, obwohl ihr Mittelwert null ist. Die brauchbare Frage ist also: **Welche Gleichspannung würde genauso stark heizen?** Diese Zahl heißt **Effektivwert** (*RMS*).

## Warum man nicht einfach mitteln darf

Die Leistung an einem Widerstand ist

$$
p = \frac{u^2}{R}
$$

Die Spannung steht im **Quadrat**. Daraus folgt zweierlei:

- Auch die negative Halbwelle heizt, denn $(-10)^2 = +100$.
- Doppelte Spannung heizt **viermal** so stark. Hohe Momentanwerte zählen also mehr.

Deshalb mittelt man nicht die Spannung, sondern ihre Quadrate, und zieht am Ende die Wurzel, um wieder Volt zu bekommen:

1. alle Momentanwerte **quadrieren**
2. den **Mittelwert** bilden
3. die **Wurzel** ziehen

Mit $N$ gleichmäßig über eine Periode verteilten Messwerten:

$$
U = \sqrt{\frac{1}{N} \sum_{i=1}^{N} u_i^2}
$$

## Nachgerechnet

Ein Sinus mit 10 V Scheitelwert und 50 Hz, 10 Werte je Periode:

| $t$ in ms | 0 | 2 | 4 | 6 | 8 | 10 | 12 | 14 | 16 | 18 |
|---|---|---|---|---|---|---|---|---|---|---|
| $u$ in V | 0 | 5,88 | 9,51 | 9,51 | 5,88 | 0 | −5,88 | −9,51 | −9,51 | −5,88 |
| $u^2$ in V² | 0 | 34,5 | 90,5 | 90,5 | 34,5 | 0 | 34,5 | 90,5 | 90,5 | 34,5 |

Die Quadrate ergeben zusammen 500 V², der Mittelwert ist 50 V², die Wurzel daraus 7,07 V. Dieser Sinus heizt also wie 7,07 V Gleichspannung.

Beim Sinus kommt immer dasselbe Verhältnis heraus:

$$
U = \frac{\hat{U}}{\sqrt{2}}
$$

Umgekehrt hat die Steckdose einen Scheitelwert von $230\,\mathrm{V} \cdot \sqrt{2} \approx 325\,\mathrm{V}$.

## Sinus auf Gleichspannung

Sitzt der Sinus auf einer Gleichspannung $U_{DC}$, addieren sich die **Leistungen** beider Anteile und damit die **Quadrate** der Effektivwerte:

$$
U = \sqrt{U_{DC}^2 + \left(\frac{\hat{U}}{\sqrt{2}}\right)^2}
$$

Die Spannungen selbst darfst du nicht zusammenzählen.

## Jetzt du

**Aufgabe:** Auf 9 V Gleichspannung sitzt ein Sinus mit 16 V Scheitelwert. Wie groß ist der Effektivwert?

{{% details title="Lösung" closed="true" %}}
$$
U = \sqrt{9^2 + \frac{16^2}{2}}\,\mathrm{V} = \sqrt{81 + 128}\,\mathrm{V} \approx 14{,}5\,\mathrm{V}
$$
{{% /details %}}
