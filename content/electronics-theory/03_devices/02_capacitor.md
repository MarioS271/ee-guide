---
title: Elektrisches Feld und Kondensator
description: Ladung speichern, laden und entladen
weight: 2
slug: capacitor
math: true
requires:
  - electronics-theory/current-and-voltage
  - electronics-theory/ohms-law
---

Ein Kamerablitz braucht für einen Augenblick viel mehr Strom, als die Batterie liefern kann. Deshalb pfeift er erst ein paar Sekunden und blitzt dann: In dieser Zeit füllt er langsam einen Speicher, den er schlagartig leert. Dieser Speicher ist ein **Kondensator**.

## Das elektrische Feld

Ladungen wirken aufeinander, ohne sich zu berühren: Gleiche stoßen sich ab, verschiedene ziehen sich an. Den Raum, in dem diese Kraft wirkt, nennt man **elektrisches Feld**. Gezeichnet wird es mit Feldlinien von Plus nach Minus.

Wie stark das Feld an einer Stelle zieht, sagt die **Feldstärke** $E$. Auf eine Ladung $Q$ wirkt dort die Kraft:

$$
F = E \cdot Q
$$

Zwischen zwei parallelen Platten mit dem Abstand $d$ ist das Feld überall gleich stark. Es wächst mit der Spannung und sinkt mit dem Abstand:

$$
E = \frac{U}{d}
$$

## Der Kondensator

Ein Kondensator besteht aus **zwei Platten**, die sich nicht berühren. Dazwischen liegt ein Isolator, das **Dielektrikum**.

Legst du Spannung an, drückt die Quelle Elektronen auf die eine Platte und zieht sie von der anderen ab. Durch den Isolator kommen sie nicht, also sammeln sie sich. Trennst du die Quelle ab, bleiben sie dort: Der Kondensator ist **geladen**.

Wie viel Ladung er je Volt aufnimmt, heißt **Kapazität** $C$, gemessen in **Farad**:

$$
Q = C \cdot U
$$

Doppelte Spannung bedeutet also doppelt so viel gespeicherte Ladung.

Wovon die Kapazität abhängt:

- **Größere Platten** bieten mehr Platz für Ladung.
- **Kleinerer Abstand** heißt, die Ladungen auf beiden Seiten halten sich stärker gegenseitig fest.
- Ein **besseres Dielektrikum** (großes $\varepsilon_r$) vervielfacht die Wirkung.

$$
C = \frac{\varepsilon_0 \cdot \varepsilon_r \cdot A}{d}
$$

$A$ ist die Plattenfläche, $\varepsilon_0 \approx 8{,}854 \cdot 10^{-12}\,\mathrm{F/m}$ die elektrische Feldkonstante und $\varepsilon_r$ eine Materialzahl ohne Einheit.

Die gespeicherte Energie ist:

$$
W = \frac{C \cdot U^2}{2}
$$

## Laden: erst schnell, dann immer langsamer

Man lädt über einen Widerstand $R$, der den Strom begrenzt.

{{< diagram "electronics-theory/devices/capacitor-charge" >}}

1. Am Anfang ist der Kondensator leer, seine Spannung 0 V. Die ganze Spannung liegt am Widerstand, es fließt viel Strom.
2. Die Ladung sammelt sich, die Kondensatorspannung steigt.
3. Für den Widerstand bleibt weniger übrig, also fließt weniger Strom.
4. Darum füllt er sich immer langsamer, bis er die Quellenspannung erreicht. Dann fließt nichts mehr.

Ein großer Widerstand lässt wenig Strom durch, eine große Kapazität braucht viel Ladung: Beides macht es langsamer. Das Produkt heißt **Zeitkonstante**:

$$
\tau = R \cdot C
$$

| Zeit | geladen |
|---|---|
| $1\,\tau$ | 63 % |
| $3\,\tau$ | 95 % |
| $5\,\tau$ | 99 %, gilt als voll |

Als Formel:

$$
u_C = U \cdot \left(1 - e^{-\frac{t}{\tau}}\right)
$$

Die Ladezeit hängt **nicht** von der Spannung ab: Mehr Spannung bringt zwar mehr Strom, es muss aber auch mehr Ladung hinein. Beim Entladen fällt die Spannung genauso:

$$
u_C = U \cdot e^{-\frac{t}{\tau}}
$$

## Mehrere Kondensatoren

**Parallel** liegen die Platten nebeneinander, die Fläche wird größer. Die Kapazitäten addieren sich:

$$
C_{ges} = C_1 + C_2
$$

**In Serie** muss sich die Spannung auf beide aufteilen. Für dieselbe Ladung braucht es also mehr Gesamtspannung, die Kapazität sinkt:

$$
\frac{1}{C_{ges}} = \frac{1}{C_1} + \frac{1}{C_2}
$$

Das ist genau umgekehrt wie bei Widerständen.

## Jetzt du

**Aufgabe:** 100 µF werden über 10 kΩ geladen. Wie lange dauert es, bis der Kondensator voll ist?

{{% details title="Lösung" closed="true" %}}
$$
\tau = R \cdot C = 10\,\mathrm{k\Omega} \cdot 100\,\mu\mathrm{F} = 1\,\mathrm{s}
$$
Voll ist er nach etwa
$$
5\,\tau = 5\,\mathrm{s}
$$
{{% /details %}}
