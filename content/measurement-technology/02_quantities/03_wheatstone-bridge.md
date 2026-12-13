---
title: Die Wheatstone-Brücke
description: Unbekannte Widerstände und winzige Änderungen genau messen
weight: 3
slug: wheatstone-bridge
math: true
requires:
  - electronics-theory/voltage-divider
---

Du klebst einen Sensor auf einen Metallbalken. Biegt sich der Balken, ändert sich der Widerstand des Sensors von 1000 Ω auf 1001 Ω. An 10 V in Serie mit einem festen Widerstand von 1000 Ω ändert sich die Spannung am Sensor dabei von 5,0000 V auf 5,0025 V. Ein Messgerät im 10-V-Bereich zeigt diesen Unterschied kaum an.

Das Problem sind die 5 V, die immer da sind. Interessant ist nur das kleine Stück darüber. Die **Wheatstone-Brücke** zieht die 5 V ab, sodass nur die Änderung übrig bleibt.

## Zuerst: der Spannungsteiler

Zwei Widerstände hintereinander an einer Spannungsquelle heißen [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}). Die Spannung teilt sich auf beide auf, und der größere Widerstand bekommt den größeren Anteil. Am Punkt dazwischen, dem **Abgriff**, liegt gegen den unteren Anschluss die Spannung am unteren Widerstand:

$$
U_{unten} = U_S \cdot \frac{R_{unten}}{R_{oben} + R_{unten}}
$$

Sind beide gleich groß, liegt am Abgriff genau die Hälfte.

## Der Aufbau

Die Brücke sind **zwei Spannungsteiler nebeneinander** an derselben Quelle. Das Voltmeter liegt zwischen den beiden Abgriffen.

{{< diagram "measurement-technology/quantities/wheatstone" >}}

| Zeichen | Bedeutung |
|---|---|
| $U_S$ | Versorgungsspannung der Brücke |
| $R_x$ | der gesuchte Widerstand, zum Beispiel der Sensor |
| $R_N$ | ein genau bekannter Widerstand im selben Zweig |
| $R_1$, $R_2$ | die beiden Widerstände des Vergleichszweigs |
| $U_B$ | Brückenspannung: was das Voltmeter anzeigt |

## Die Idee: nur den Unterschied messen

Ein Voltmeter zeigt immer den **Unterschied** zwischen seinen beiden Anschlüssen. Liegen beide Abgriffe auf 5 V, zeigt es 0 V, obwohl jeder für sich 5 V gegen Minus hat.

1. Der rechte Teiler ($R_1$, $R_2$) liefert eine feste Vergleichsspannung, bei zwei gleichen Widerständen 5 V.
2. Der linke Teiler ($R_N$, $R_x$) liefert eine Spannung, die von $R_x$ abhängt.
3. Das Voltmeter zeigt die linke minus die rechte Spannung.
4. Ändert sich $R_x$ ein wenig, wandert die Anzeige von 0 V weg.

Weil um 0 V herum gemessen wird, kann das Voltmeter auf seinen **kleinsten Messbereich** gestellt werden. Die 2,5 mV aus dem Beispiel sind dort gut ablesbar.

Das ist wie beim Wiegen mit einer Balkenwaage: Man liest nicht das ganze Gewicht ab, sondern sieht, ob eine Seite schwerer ist als die andere.

## Abgeglichen: die Brücke steht auf null

Teilen beide Seiten die Spannung im **selben Verhältnis**, haben die Abgriffe dieselbe Spannung. Dann ist $U_B = 0$, und die Brücke heißt **abgeglichen**.

{{< callout type="info" >}}
**Abgleichbedingung:** Ist $U_B = 0$, stehen die Widerstände links im selben Verhältnis wie rechts.
{{< /callout >}}

$$
\frac{R_x}{R_N} = \frac{R_2}{R_1}
$$

Nach dem gesuchten Widerstand umgestellt:

$$
R_x = R_N \cdot \frac{R_2}{R_1}
$$

$U_S$ kommt in der Formel **nicht vor**. Ob die Batterie voll oder halb leer ist, spielt für den Abgleich keine Rolle.

## Abgleichverfahren: einen Widerstand bestimmen

So misst man einen unbekannten Widerstand:

1. $R_x$ in die Brücke einsetzen.
2. Für $R_N$ einen einstellbaren Widerstand mit Skala verwenden.
3. $R_N$ verstellen, bis das Voltmeter 0 V zeigt.
4. $R_N$ ablesen und in die Formel einsetzen.

Die Genauigkeit hängt nur an den drei bekannten Widerständen. Das Voltmeter muss nicht genau sein, es muss nur die Null anzeigen. Außerdem fließt bei 0 V kein Strom durch das Voltmeter, sein Innenwiderstand stört also nicht.

**Beispiel:** $R_1 = 1\,\mathrm{k\Omega}$, $R_2 = 10\,\mathrm{k\Omega}$, abgeglichen bei $R_N = 472\,\Omega$:

$$
R_x = 472\,\Omega \cdot \frac{10\,\mathrm{k\Omega}}{1\,\mathrm{k\Omega}} = 4720\,\Omega
$$

Mit dem Verhältnis von $R_2$ zu $R_1$ wählt man also den Messbereich.

## Das Ausschlagverfahren: Änderungen verfolgen

Bei einem Sensor ändert sich der Widerstand dauernd. Man stellt nichts nach, sondern gleicht die Brücke **einmal** im Ruhezustand ab und liest danach $U_B$ ab.

Die Brückenspannung ist der Unterschied der beiden Teiler:

$$
U_B = U_S \cdot \left(\frac{R_x}{R_N + R_x} - \frac{R_2}{R_1 + R_2}\right)
$$

Will man aus $U_B$ den Widerstand, rechnet man zuerst die Spannung am linken Abgriff aus. Mit $U_S = 10\,\mathrm{V}$, $R_1 = R_2 = 10\,\mathrm{k\Omega}$, $R_N = 1\,\mathrm{k\Omega}$ und $U_B = 100\,\mathrm{mV}$:

Rechts liegt die Hälfte, links um $U_B$ mehr:

$$
U_x = 5\,\mathrm{V} + 0{,}1\,\mathrm{V} = 5{,}1\,\mathrm{V}
$$

Der Spannungsteiler nach $R_x$ umgestellt:

$$
R_x = R_N \cdot \frac{U_x}{U_S - U_x} = 1\,\mathrm{k\Omega} \cdot \frac{5{,}1\,\mathrm{V}}{4{,}9\,\mathrm{V}} \approx 1{,}041\,\mathrm{k\Omega}
$$

## Anwendung: der Dehnungsmessstreifen

Ein **Dehnungsmessstreifen** (DMS) ist ein dünner Leiter auf einer Folie, die man auf ein Bauteil klebt. Wird er gedehnt, wird der Leiter länger und dünner, sein Widerstand **steigt**. Wird er gestaucht, **sinkt** er. So arbeiten viele Waagen.

Auf einen Balken klebt man oft **zwei** Streifen, einen oben und einen unten, und setzt sie als $R_x$ und $R_N$ in den linken Zweig. Biegt sich der Balken, steigt der eine Widerstand und der andere sinkt. Das bringt zwei Vorteile:

- **Doppelte Anzeige:** Mit 1001 Ω und 999 Ω entstehen 5 mV statt 2,5 mV.
- **Temperatur hebt sich weg:** Erwärmt sich der Balken, ändern sich beide Widerstände im gleichen Verhältnis. Der Abgriff bleibt, wo er ist.

## Jetzt du

**Aufgabe 1:** Eine Brücke ist abgeglichen mit $R_1 = 1\,\mathrm{k\Omega}$, $R_2 = 2{,}2\,\mathrm{k\Omega}$ und $R_N = 4{,}7\,\mathrm{k\Omega}$. Wie groß ist $R_x$?

{{% details title="Lösung" closed="true" %}}
$$
R_x = R_N \cdot \frac{R_2}{R_1} = 4{,}7\,\mathrm{k\Omega} \cdot \frac{2{,}2\,\mathrm{k\Omega}}{1\,\mathrm{k\Omega}} = 10{,}34\,\mathrm{k\Omega}
$$
{{% /details %}}

**Aufgabe 2:** $U_S = 10\,\mathrm{V}$, $R_1 = R_2 = 10\,\mathrm{k\Omega}$, $R_N = 1\,\mathrm{k\Omega}$ und $R_x = 1{,}145\,\mathrm{k\Omega}$. Wie groß ist $U_B$?

{{% details title="Lösung" closed="true" %}}
Die Spannung am linken Abgriff:
$$
U_x = 10\,\mathrm{V} \cdot \frac{1{,}145}{2{,}145} \approx 5{,}338\,\mathrm{V}
$$
Minus die 5 V vom rechten Abgriff:
$$
U_B = 5{,}338\,\mathrm{V} - 5\,\mathrm{V} = 338\,\mathrm{mV}
$$
{{% /details %}}
