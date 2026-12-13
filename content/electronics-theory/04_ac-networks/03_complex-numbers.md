---
title: Komplexe Zahlen
description: Zeiger rechnen statt Kurven addieren
weight: 3
slug: complex-numbers
math: true
requires:
  - electronics-theory/sine
---

Du schaltest zwei Sinusspannungen mit je 10 V hintereinander. Kommen 20 V heraus? Nur wenn beide gleichzeitig ihr Maximum haben. Sind sie gegeneinander verschoben, kommt weniger heraus, im Extremfall 0 V. Man braucht also neben der Größe auch den **Winkel**. Komplexe Zahlen rechnen beides in einem.

## Aus der Schwingung wird ein Zeiger

Eine Sinusschwingung entsteht aus einem [drehenden Zeiger]({{< electronics-theory "sine" >}}). Haben alle Spannungen dieselbe Frequenz, drehen sich alle Zeiger gleich schnell, ihre Stellung **zueinander** bleibt gleich. Man kann also die Drehung anhalten und zeichnet jede Größe als ruhenden Pfeil mit:

- **Länge** (wie groß), und
- **Winkel** (wie weit verschoben).

Zwei Schwingungen zu addieren heißt dann: zwei Pfeile aneinanderhängen.

## Die komplexe Zahl

Um einen Pfeil zu beschreiben, braucht man zwei Zahlen: wie weit nach rechts und wie weit nach oben. Damit man die beiden nicht verwechselt, bekommt die Zahl für „nach oben“ ein **$j$** davor:

$$
\underline{z} = a + jb
$$

- $a$ ist der **Realteil** (waagrecht).
- $b$ ist der **Imaginärteil** (senkrecht).
- Der Strich unter dem Buchstaben heißt: Das ist eine komplexe Größe.

{{< diagram "electronics-theory/ac-networks/complex-plane" >}}

$j$ bedeutet anschaulich **„um 90° nach links drehen“**. Zweimal gedreht sind 180°, also die Gegenrichtung. Deshalb gilt:

$$
j^2 = -1
$$

In der Mathematik heißt $j$ eigentlich $i$, in der Elektrotechnik ist $i$ aber schon der Strom.

## Zwei Schreibweisen

**Komponentenform** (rechts und oben):

$$
\underline{z} = a + jb
$$

**Polarform** (Länge $r$ und Winkel $\varphi$):

$$
\underline{z} = r \angle \varphi = r \cdot e^{j\varphi}
$$

## Umrechnen

Der Pfeil bildet mit $a$ und $b$ ein rechtwinkeliges Dreieck. Die Länge folgt aus Pythagoras, der Winkel aus dem Tangens:

$$
r = \sqrt{a^2 + b^2}
$$

$$
\varphi = \arctan\frac{b}{a}
$$

In die andere Richtung liest man die beiden Katheten ab:

$$
a = r \cos\varphi \qquad b = r \sin\varphi
$$

Setzt man das in $a + jb$ ein, steht die **eulersche Gleichung** da:

$$
e^{j\varphi} = \cos\varphi + j \sin\varphi
$$

{{< callout type="warning" >}}
Der Taschenrechner liefert bei $\arctan$ nur Winkel von −90° bis +90°. Zeigt der Pfeil nach links ($a < 0$), musst du 180° dazurechnen oder abziehen.
{{< /callout >}}

## Rechnen

**Plus und minus** gehen in der Komponentenform: rechts zu rechts, oben zu oben.

$$
(a_1 + jb_1) + (a_2 + jb_2) = (a_1 + a_2) + j(b_1 + b_2)
$$

**Mal und durch** gehen in der Polarform: Längen multiplizieren oder teilen, Winkel addieren oder abziehen.

$$
r_1 \angle \varphi_1 \cdot r_2 \angle \varphi_2 = r_1 r_2 \angle (\varphi_1 + \varphi_2)
$$

$$
\frac{r_1 \angle \varphi_1}{r_2 \angle \varphi_2} = \frac{r_1}{r_2} \angle (\varphi_1 - \varphi_2)
$$

Steht in der Komponentenform $j$ im Nenner, erweitert man mit der **konjugiert komplexen** Zahl (Vorzeichen vor $j$ gedreht). Dann verschwindet $j$ unten:

$$
\frac{1}{R + jX} = \frac{R - jX}{R^2 + X^2}
$$

## Jetzt du

**Aufgabe:** Schreibe $3 - j4$ in Polarform.

{{% details title="Lösung" closed="true" %}}
$$
r = \sqrt{9 + 16} = 5
$$
$$
\varphi = \arctan\frac{-4}{3} \approx -53{,}1°
$$
$$
\underline{z} = 5 \angle -53{,}1°
$$
{{% /details %}}
