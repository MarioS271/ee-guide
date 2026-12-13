---
title: Die Diode
description: Kennlinie, Arbeitspunkt und Vorwiderstand
weight: 1
slug: diode
math: true
requires:
  - electronics-theory/ohms-law
  - electronics-theory/voltage-divider
---

Du hängst eine LED direkt an 5 V. Sie blitzt kurz auf und ist tot. Mit einem Widerstand davor leuchtet sie jahrelang. Warum braucht sie den, eine Glühlampe aber nicht?

## Was eine Diode ist

Eine Diode ist ein Bauteil mit zwei Anschlüssen, das Strom nur **in eine Richtung** durchlässt, wie ein Ventil im Wasserrohr. Die Anschlüsse heißen:

- **Anode**: hier geht der Strom hinein.
- **Kathode**: hier kommt er heraus. Am Bauteil ist diese Seite mit einem Ring oder einer Abflachung markiert.

Im Schaltzeichen zeigt das Dreieck in die Richtung, in die Strom fließen kann. Eine **LED** ist eine Diode, die dabei leuchtet.

## Was passiert, wenn man Spannung anlegt

- **Falsch herum** (Sperrrichtung): Es fließt praktisch nichts.
- **Richtig herum, wenig Spannung:** Es fließt immer noch fast nichts.
- **Ab der Schwellspannung:** Der Strom steigt plötzlich sehr steil an.

Die **Schwellspannung** liegt je nach Diode zwischen etwa 0,6 V (Silizium) und 3 V (blaue LED).

Das Entscheidende: Oberhalb der Schwelle genügt **ein winziges bisschen mehr Spannung für sehr viel mehr Strom**. Die Diode hält ihre Spannung fast fest und lässt so viel Strom durch, wie die Quelle liefern kann. Deshalb brennt die LED an 5 V durch: Nichts begrenzt den Strom.

## Kein fester Widerstand

Bei einem Widerstand ist $\frac{U}{I}$ immer gleich. Bei einer Diode kommt an jedem Punkt der Kennlinie etwas anderes heraus. Man kann sie also **nicht** mit dem ohmschen Gesetz ausrechnen.

Stattdessen legt man fest, wo sie arbeiten soll. Die Spannung und der Strom, die sich dann einstellen, heißen **Arbeitspunkt**. Das Datenblatt nennt den höchsten erlaubten Strom, und man bleibt deutlich darunter, zum Beispiel bei der Hälfte.

## Der Vorwiderstand

Weil die Diode den Strom nicht begrenzt, muss das ein Widerstand in Serie tun:

{{< diagram "electronics-theory/devices/diode-series" >}}

Du rechnest in drei Schritten:

**1.** Die Diode nimmt sich ihre Spannung $U_D$. Nach der [Maschenregel]({{< electronics-theory "kirchhoff" >}}) bleibt der Rest für den Widerstand:

$$
U_R = U - U_D
$$

**2.** In Serie fließt überall derselbe Strom. Durch den Widerstand soll also genau der gewünschte Diodenstrom $I_D$ fließen.

**3.** Am Widerstand gilt das ohmsche Gesetz:

$$
R_V = \frac{U_R}{I_D} = \frac{U - U_D}{I_D}
$$

Mit 5 V Versorgung, $U_D = 2\,\mathrm{V}$ und $I_D = 20\,\mathrm{mA}$:

$$
R_V = \frac{5\,\mathrm{V} - 2\,\mathrm{V}}{20\,\mathrm{mA}} = 150\,\Omega
$$

{{< callout type="info" >}}
Kommt kein Normwert heraus, nimm den **nächstgrößeren**. Dann fließt etwas weniger Strom, und das schadet nie.
{{< /callout >}}

## Kennlinie messen

Willst du wissen, wie sich eine bestimmte Diode verhält, nimmst du ihre Kennlinie selbst auf:

1. Die Diode mit Vorwiderstand an ein einstellbares Netzteil hängen.
2. Die Spannung in kleinen Schritten erhöhen.
3. Bei jedem Schritt $U_D$ und $I_D$ messen und als Punkt eintragen.

Zwei Messgeräte gleichzeitig kann man auf zwei Arten anschließen, [spannungsrichtig oder stromrichtig]({{< measurement-technology "resistance-measurement" >}}). Die beiden Kurven liegen leicht verschoben.

## Jetzt du

**Aufgabe:** Eine LED mit $U_D = 2\,\mathrm{V}$ soll an 9 V mit 20 mA leuchten. Welchen Vorwiderstand brauchst du?

{{% details title="Lösung" closed="true" %}}
$$
R_V = \frac{9\,\mathrm{V} - 2\,\mathrm{V}}{20\,\mathrm{mA}} = 350\,\Omega
$$
Der nächstgrößere Normwert ist 390 Ω.
{{% /details %}}
