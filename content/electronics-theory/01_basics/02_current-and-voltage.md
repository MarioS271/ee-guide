---
title: Strom und Spannung
description: Was in einem Stromkreis eigentlich fließt und was es antreibt
weight: 2
slug: current-and-voltage
math: true
requires:
  - electronics-theory/units
---

Du drückst auf den Knopf einer Taschenlampe, und sofort ist es hell. Was passiert da eigentlich in den Drähten?

## Der Stromkreis

Eine Taschenlampe braucht drei Dinge: einen **Erzeuger** (die Batterie), einen **Verbraucher** (die Lampe) und **Leitungen** dazwischen. Der Schalter macht den Weg auf oder zu.

{{< diagram "electronics-theory/basics/simple-circuit" >}}

Nur wenn der Weg **geschlossen** ist, passiert etwas. Ist der Schalter offen, ist der Kreis unterbrochen und die Lampe bleibt dunkel.

## Was fließt: Ladung

In Metallen gibt es Elektronen, die nicht fest an ihrem Atom hängen. Deshalb leiten Metalle Strom. In einem **Isolator**, etwa Kunststoff, sitzen sie fest.

Jedes Elektron trägt eine winzige Ladung, die **Elementarladung** $e = 1{,}602 \cdot 10^{-19}\,\mathrm{C}$. Die Ladung $Q$ misst man in **Coulomb** (C). Sie ist einfach die Anzahl $n_e$ der Elementarladungen mal ihrer Größe:

$$
Q = n_e \cdot e
$$

Für ein einziges Coulomb braucht es über 6 Trillionen Elektronen.

## Strom: wie viel pro Zeit

Stell dich an eine Stelle des Drahts und zähle, wie viel Ladung vorbeikommt. Kommt viel in kurzer Zeit vorbei, ist der Strom groß. Der **Strom** $I$ wird in **Ampere** (A) gemessen, und 1 A heißt: 1 C pro Sekunde. Strom ist also Ladung geteilt durch Zeit:

$$
I = \frac{Q}{t}
$$

Mal $t$ genommen, bekommst du daraus die Ladung:

$$
Q = I \cdot t
$$

So sind Akkuangaben gemeint: **5 Ah** bedeutet 5 A eine Stunde lang, oder 2,5 A zwei Stunden lang, oder 10 A eine halbe Stunde lang.

Strom hat vier wichtige Wirkungen: Er erzeugt **Wärme**, **Licht** und **Magnetfelder** und kann Stoffe **chemisch zerlegen**.

## Spannung: der Antrieb

Ladung bewegt sich nicht von allein. Sie braucht zwischen zwei Punkten einen Höhenunterschied, so wie Wasser nur bergab fließt. Diese „Höhe“ eines Punktes heißt **Potenzial** $\varphi$, der Unterschied zwischen zwei Punkten ist die **Spannung** $U$. Beides misst man in **Volt** (V).

Stapelst du drei Batterien mit je 1,5 V, steigt das Potenzial in Stufen:

{{< diagram "electronics-theory/basics/potential" >}}

Der Punkt mit 0 V ist frei gewählt und heißt **Masse**. Eine Spannung liegt immer **zwischen zwei Punkten**, ein Strom fließt **durch** eine Stelle.

## In welche Richtung?

Elektronen wandern außerhalb der Batterie vom Minuspol zum Pluspol. Das ist die **physikalische Stromrichtung**. Gerechnet und gezeichnet wird immer mit der **technischen Stromrichtung**: von Plus nach Minus. In Schaltbildern sind Ströme rote und Spannungen blaue Pfeile.

## Stromdichte: wann ein Draht heiß wird

Derselbe Strom drängt sich in einem dünnen Draht auf weniger Platz als in einem dicken. Der dünne wird heißer. Wie eng es ist, sagt die **Stromdichte** $J$: Strom geteilt durch die Querschnittsfläche $A$.

$$
J = \frac{I}{A}
$$

Die Fläche eines runden Drahts ist eine Kreisfläche. Der Radius ist der halbe Durchmesser $d$:

$$
A = r^2 \cdot \pi = \left(\frac{d}{2}\right)^2 \cdot \pi = \frac{d^2 \cdot \pi}{4}
$$

**Beispiel:** Ein Draht mit 2 mm Durchmesser hat $A \approx 3{,}14\,\mathrm{mm^2}$. Soll die Stromdichte höchstens $1{,}8\,\mathrm{A/mm^2}$ sein, darf er $I = J \cdot A \approx 5{,}65\,\mathrm{A}$ führen.

## Jetzt du

**Aufgabe:** In 4 Sekunden fließen 36 C durch einen Draht. Wie groß ist der Strom?

{{% details title="Lösung" closed="true" %}}
$$
I = \frac{Q}{t} = \frac{36\,\mathrm{C}}{4\,\mathrm{s}} = 9\,\mathrm{A}
$$
{{% /details %}}
