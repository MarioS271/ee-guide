---
title: Gleich- und Wechselstrom
description: Wie sich Spannung und Strom mit der Zeit verhalten können
weight: 6
slug: dc-and-ac
math: true
requires:
  - electronics-theory/current-and-voltage
---

Eine Batterie hat einen Pluspol und einen Minuspol, die man nicht vertauschen darf. Einen Netzstecker kannst du dagegen auch umgedreht einstecken. Aus den beiden kommt also nicht dieselbe Art von Spannung.

## Spannung über der Zeit

Den Unterschied siehst du, wenn du die Spannung aufzeichnest: nach rechts die Zeit, nach oben die Spannung. Die waagrechte Linie in der Mitte ist 0 V. Oberhalb fließt der Strom in eine Richtung, unterhalb in die **andere**.

{{< diagram "electronics-theory/basics/current-types" >}}

## Die vier Arten

| Art | Verhalten | Beispiel |
|---|---|---|
| **Gleichstrom** (DC) | bleibt nahezu gleich | Batterie |
| **schwankender Gleichstrom** | ändert seine Höhe, aber nicht die Richtung | ein Netzteil ohne gute Glättung |
| **pulsierender Gleichstrom** | regelmäßige Pulse, die nie unter null gehen | gleichgerichtete Wechselspannung |
| **Wechselstrom** (AC) | wechselt regelmäßig die Richtung | Steckdose |

Die Grenze zwischen Gleich- und Wechselstrom ist also die **Null-Linie**: Solange die Kurve auf einer Seite bleibt, ist es Gleichstrom, egal wie sehr sie zappelt. Wird die Linie überschritten, dreht sich die Richtung um.

DC steht für *Direct Current*, AC für *Alternating Current*.

## Warum die Steckdose Wechselstrom liefert

Die Spannung in der Steckdose wechselt 50-mal pro Sekunde hin und her. Der Grund: Wechselspannung entsteht von selbst, wenn sich in einem Generator etwas dreht, und nur sie lässt sich mit einem Transformator einfach herauf- und heruntersetzen. Elektronik braucht dagegen fast immer Gleichspannung. Diese Umwandlung ist die Aufgabe eines Netzteils.

Wie man eine solche Schwingung berechnet, steht unter [Sinusschwingung]({{< electronics-theory "sine" >}}).

## Jetzt du

**Aufgabe:** Eine Spannung schwankt ständig zwischen 3 V und 5 V. Gleich- oder Wechselspannung?

{{% details title="Lösung" closed="true" %}}
**Gleichspannung** (schwankend). Sie geht nie unter 0 V, die Richtung bleibt also immer gleich.
{{% /details %}}
