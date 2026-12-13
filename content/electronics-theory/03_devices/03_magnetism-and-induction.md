---
title: Magnetfeld und Induktion
description: Wie Strom Magnetfelder erzeugt und Magnetfelder Spannung
weight: 3
slug: magnetism-and-induction
math: true
requires:
  - electronics-theory/current-and-voltage
---

Ein Fahrraddynamo hat keine Batterie und bringt trotzdem eine Lampe zum Leuchten. Du musst nur das Rad drehen, und im Stand ist es dunkel. Dahinter stecken zwei Wirkungen, die zusammengehören: Strom macht Magnetismus, und veränderlicher Magnetismus macht Spannung.

## Strom erzeugt ein Magnetfeld

Um jeden Draht, durch den Strom fließt, liegt ein **Magnetfeld**. Schalte den Strom ab, und es ist weg.

Ein einzelner Draht ist schwach. Wickelt man ihn zu vielen Windungen, addieren sich die Felder. So ein gewickelter Draht heißt **Spule**.

Wie stark das Feld in einer langen, dünnen Spule ist, sagt die **magnetische Feldstärke** $H$. Sie wächst mit der Windungszahl $N$ und dem Strom $I$ und sinkt, wenn sich die Windungen auf eine größere Länge $l$ verteilen:

$$
H = \frac{N \cdot I}{l}
$$

Das **gesamte** Feld, das durch den Querschnitt $A$ der Spule geht, heißt **magnetischer Fluss** $\Phi$ und wird in Weber (Voltsekunden) gemessen:

$$
\Phi = \mu_0 \cdot \mu_r \cdot \frac{N \cdot I}{l} \cdot A
$$

$\mu_0$ ist eine Naturkonstante, $\mu_r$ sagt, wie gut das Material im Inneren den Magnetismus verstärkt. Ein **Eisenkern** hat ein großes $\mu_r$: Er verstärkt das Feld stark und führt es dorthin, wo man es braucht.

## Induktion: Änderung erzeugt Spannung

{{< diagram "electronics-theory/devices/induction" >}}

Schiebe einen Magneten in die Spule:

1. Solange er sich nähert, wird der Fluss in der Spule **größer**. An den Enden liegt Spannung.
2. Bleibt er ruhig liegen, ist viel Fluss da, aber er ändert sich nicht: **keine Spannung**.
3. Ziehst du ihn heraus, wird der Fluss kleiner: Spannung in die **andere** Richtung.

Es zählt also nur die **Änderung**. Das ist die **Induktion**:

$$
U = -N \cdot \frac{\Delta \Phi}{\Delta t}
$$

$\Delta \Phi$ ist die Änderung des Flusses, $\Delta t$ die Zeit dafür. Mehr Spannung gibt es mit mehr Windungen oder schnellerer Bewegung. Das Minus sagt: Die Spannung wirkt so, dass sie **ihrer Ursache entgegenarbeitet**. Darum lässt sich ein Dynamo unter Last schwerer drehen.

## Die Spule wehrt sich gegen Änderungen

Eine Spule braucht keinen Magneten von außen: Ändert sich ihr **eigener** Strom, ändert sich auch ihr Fluss, und sie erzeugt eine Spannung dagegen.

- Du willst den Strom erhöhen: Die Spule bremst.
- Du willst ihn abschalten: Die Spule treibt ihn weiter.

Wie stark sie das tut, ist ihre **Induktivität** $L$, gemessen in **Henry**:

$$
u_L = L \cdot \frac{\Delta i}{\Delta t}
$$

Die im Magnetfeld gespeicherte Energie ist $W = \frac{L \cdot I^2}{2}$.

## Anwendung: Leuchtstoffröhre

Eine Leuchtstoffröhre braucht zum Zünden viel mehr als die Netzspannung. In Serie zu ihr liegt eine Spule. Ein kleiner Starter schließt zuerst den Stromkreis und öffnet ihn dann ruckartig. Der Strom bricht schlagartig ab ($\Delta t$ winzig), die Spule antwortet mit einem hohen Spannungsstoß, und die Röhre zündet.

{{< callout type="warning" >}}
Derselbe Spannungsstoß entsteht, wenn ein Transistor ein Relais oder einen Motor abschaltet, und zerstört ihn. Eine **Freilaufdiode** parallel zur Spule gibt dem Strom einen Weg, auf dem er auslaufen kann.
{{< /callout >}}

## Jetzt du

**Aufgabe:** Der Fluss durch eine Spule mit 200 Windungen steigt in 0,1 s gleichmäßig um 5 mWb. Welche Spannung entsteht?

{{% details title="Lösung" closed="true" %}}
$$
|U| = N \cdot \frac{\Delta \Phi}{\Delta t} = 200 \cdot \frac{5\,\mathrm{mWb}}{0{,}1\,\mathrm{s}} = 10\,\mathrm{V}
$$
{{% /details %}}
