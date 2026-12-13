---
title: Leistung bei Wechselstrom
description: Wirk-, Blind- und Scheinleistung
weight: 7
slug: ac-power
math: true
requires:
  - electronics-theory/ac-circuits
  - electronics-theory/rms
---

Ein Motor nimmt an 230 V einen Strom von 2 A auf. Das wären 460 W. Sein Leistungsmesser zeigt aber nur 368 W. Die Leitung muss die vollen 2 A tragen, obwohl ein Teil davon gar nichts leistet. Wohin geht er?

## Energie, die nur pendelt

Eine Spule oder ein Kondensator nimmt Energie auf und speichert sie in seinem Feld. Eine Viertelschwingung später gibt er sie **wieder an das Netz zurück**. Dafür fließt Strom hin und her, verbraucht wird nichts.

Ein Motor ist beides zugleich: ein Verbraucher (er dreht etwas) und eine Spule (seine Wicklungen).

## Was in jedem Augenblick passiert

Die Leistung in einem Augenblick ist $p = u \cdot i$. Ist der Strom gegen die Spannung um $\varphi$ verschoben, ergibt sich (mit den Effektivwerten $U$ und $I$):

$$
p(t) = UI\cos\varphi - UI\cos(2\omega t - \varphi)
$$

Der erste Teil ist **konstant**. Der zweite schwingt mit doppelter Frequenz um null und hebt sich im Mittel weg. Also:

- **Widerstand** ($\varphi = 0°$): $p$ ist nie negativ, alles wird verbraucht.
- **Reine Spule oder Kondensator** ($\varphi = \pm 90°$): gleich viel plus wie minus, im Mittel null.
- **Dazwischen:** Ein Teil wird verbraucht, ein Teil pendelt.

## Drei Leistungen

| Name | bedeutet | Formel | Einheit |
|---|---|---|---|
| **Wirkleistung** $P$ | wird wirklich umgesetzt | $UI\cos\varphi$ | W |
| **Blindleistung** $Q$ | pendelt nur | $UI\sin\varphi$ | var |
| **Scheinleistung** $S$ | was die Leitung tragen muss | $UI$ | VA |

Die verschiedenen Einheiten erinnern daran, welche gemeint ist. $P$ und $Q$ stehen wie zwei Zeiger im rechten Winkel aufeinander, $S$ ist die Hypotenuse:

$$
S = \sqrt{P^2 + Q^2}
$$

Welcher Anteil der Scheinleistung etwas leistet, sagt der **Leistungsfaktor**:

$$
\cos\varphi = \frac{P}{S}
$$

Komplex gerechnet nimmt man den konjugierten Strom $\underline{I}^*$ (Winkel mit umgekehrtem Vorzeichen), damit als Winkel die Verschiebung herauskommt:

$$
\underline{S} = \underline{U} \cdot \underline{I}^* = P + jQ
$$

## Jetzt du

**Aufgabe:** $R = 120\,\Omega$ und $L = 600\,\mathrm{mH}$ in Serie an 230 V, 50 Hz. Wie groß sind $S$, $P$ und $Q$?

{{% details title="Lösung" closed="true" %}}
$$
\underline{Z} = 120\,\Omega + j188{,}5\,\Omega \approx 223\,\Omega \angle 57{,}5°
$$
$$
I = \frac{230\,\mathrm{V}}{223\,\Omega} \approx 1{,}03\,\mathrm{A}
$$
$$
S = U \cdot I \approx 237\,\mathrm{VA}
$$
$$
P = S \cdot \cos 57{,}5° \approx 127\,\mathrm{W}
$$
$$
Q = S \cdot \sin 57{,}5° \approx 200\,\mathrm{var}
$$
{{% /details %}}
