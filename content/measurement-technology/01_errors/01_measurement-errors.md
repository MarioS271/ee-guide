---
title: Messfehler
description: Wie weit die Anzeige vom wahren Wert entfernt sein kann
weight: 1
slug: measurement-errors
math: true
requires:
  - electronics-theory/units
---

Die Anzeige sagt 520 V. Sind es wirklich 520 V? Fast nie genau. Die Frage ist, **wie weit** der wahre Wert entfernt sein kann.

## Abweichung

Die **absolute Messabweichung** ist der Unterschied zwischen angezeigtem Wert $X_a$ und wahrem Wert $X_w$:

$$
E = X_a - X_w
$$

1 V daneben ist bei 500 V wenig und bei 2 V viel. Deshalb bezieht man die Abweichung auf den wahren Wert, das ist die **relative Messabweichung**:

$$
e = \frac{E}{X_w} \cdot 100\,\% = \frac{X_a - X_w}{X_w} \cdot 100\,\%
$$

## Woher die Abweichung kommt

| zufällig | systematisch |
|---|---|
| Umgebungseinflüsse | die Art, wie die Messgeräte angeschlossen sind |
| Bauteiltoleranzen | schlechte Leitungen |

Zufällige Abweichungen sind jedes Mal anders. Systematische gehen immer in dieselbe Richtung und lassen sich deshalb herausrechnen, zum Beispiel bei der [Widerstandsmessung]({{< measurement-technology "resistance-measurement" >}}).

Bei der Kennlinie eines Messgeräts gibt es zwei typische systematische Fehler: Beim **Offsetfehler** ist sie parallel verschoben, beim **Verstärkungsfehler** hat sie die falsche Steigung.

## Die Fehlergrenze aus dem Datenblatt

Den wahren Wert kennst du nicht. Der Hersteller gibt dir aber an, wie groß die Abweichung höchstens ist, zum Beispiel $\pm(1{,}4\,\% + 7)$:

- **1,4 %** vom angezeigten Wert
- **7 Digits**, also 7 Schritte der letzten Stelle

Manche Geräte nennen zusätzlich einen Anteil vom Bereichsendwert. Alle Anteile werden addiert:

$$
F_{max} = \pm (p \cdot X_a + d \cdot A)
$$

$p$ ist der Prozentwert, $d$ die Zahl der Digits und $A$ die Auflösung. Der wahre Wert liegt dann zwischen $X_a - F_{max}$ und $X_a + F_{max}$.

**Beispiel:** Anzeige 520 V, Auflösung 1 V, Genauigkeit $\pm(1{,}4\,\% + 7)$:

$$
F_{max} = \pm(1{,}4\,\% \cdot 520\,\mathrm{V} + 7 \cdot 1\,\mathrm{V}) = \pm(7{,}28\,\mathrm{V} + 7\,\mathrm{V}) = \pm 14{,}28\,\mathrm{V}
$$

Der wahre Wert liegt zwischen 505,72 V und 534,28 V.

## Fehler pflanzen sich fort

Misst du Spannung und Strom und rechnest daraus die Leistung, haben beide eine Fehlergrenze. Den kleinsten möglichen Wert bekommst du aus den beiden kleinsten Werten, den größten aus den beiden größten. Mit $I = 9{,}62\,\mathrm{A} \pm 0{,}146\,\mathrm{A}$:

$$
P_{min} = 505{,}72\,\mathrm{V} \cdot 9{,}474\,\mathrm{A} \approx 4791\,\mathrm{W} \qquad P_{max} = 534{,}28\,\mathrm{V} \cdot 9{,}766\,\mathrm{A} \approx 5218\,\mathrm{W}
$$

Angezeigt wären $520\,\mathrm{V} \cdot 9{,}62\,\mathrm{A} \approx 5002\,\mathrm{W}$.

## Jetzt du

**Aufgabe:** Ein Ohmmeter zeigt 12,23 kΩ, Auflösung 0,01 kΩ, Genauigkeit $\pm(1{,}2\,\% + 6)$. Wie groß ist die Fehlergrenze?

{{% details title="Lösung" closed="true" %}}
$$
F_{max} = \pm(1{,}2\,\% \cdot 12{,}23\,\mathrm{k\Omega} + 6 \cdot 10\,\mathrm{\Omega}) \approx \pm(146{,}8\,\mathrm{\Omega} + 60\,\mathrm{\Omega}) = \pm 206{,}8\,\mathrm{\Omega}
$$
{{% /details %}}
