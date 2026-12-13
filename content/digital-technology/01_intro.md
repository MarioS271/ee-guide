---
title: Intro zur Digitaltechnik
description: Analog und digital, und warum Computer nur zwei Zustände kennen
weight: 1
slug: intro
math: true
---

Du kopierst eine alte Musikkassette, dann die Kopie, dann die Kopie der Kopie. Jedes Mal rauscht es mehr. Eine Datei kannst du tausendmal kopieren, und sie bleibt Bit für Bit gleich. Der Unterschied: Die Kassette speichert **analog**, die Datei **digital**.

{{< diagram "digital-technology/analog-digital" >}}

## Analog: jeder Wert ist möglich

Eine **analoge** Größe kann innerhalb ihres Bereichs jeden Wert annehmen. Der Zeiger einer Uhr, der Tacho im Auto oder die Spannung an einem Mikrofon sind Beispiele.

Das ist anschaulich, hat aber einen Haken: Die Genauigkeit hängt davon ab, wie genau du misst. Eine Spannung auf 0,1 V genau zu messen ist billig. Jede weitere Stelle wird deutlich teurer. Und jede kleine Störung verändert den Wert, ohne dass man es ihm ansieht.

## Digital: abzählbare Werte

Eine **digitale** Größe wird gezählt und mit Ziffern dargestellt, so wie bei einer Digitaluhr. Willst du genauer sein, nimmst du einfach mehr Stellen.

In der Digitaltechnik gibt es fast immer nur **zwei Zustände**: 1 oder 0, auch HIGH und LOW genannt. Zwei Zustände lassen sich leicht bauen (ein Schalter ist zu oder offen) und sie sind unempfindlich gegen Störungen.

## Wie viel Volt ist eine 1?

Keine Spannung ist exakt. Deshalb bekommt jeder Zustand einen **Bereich**, hier für eine Logik mit 5 V:

{{< diagram "digital-technology/logic-levels" >}}

Liegen statt 5 V nur 4,7 V an, ist das immer noch eine 1. Die Störung ist damit einfach weg. Dazwischen ist der Zustand **undefiniert**: Der Baustein darf ihn als 0 oder als 1 lesen.

## Bit, Nibble, Byte

Eine einzelne 0 oder 1 ist ein **Bit**. Mehrere Bits zusammen haben eigene Namen:

| Anzahl Bits | Name |
|---|---|
| 1 | Bit |
| 4 | Nibble |
| 8 | Byte |
| 16 | Word |
| 32 | Doubleword (DWord) |
| 64 | Quadword (QWord) |

Die Stelle mit dem größten Wert heißt **MSB** (*most significant bit*), die mit dem kleinsten **LSB** (*least significant bit*). Ein Byte besteht aus dem oberen und dem unteren Nibble.

{{< diagram "digital-technology/msb-lsb" >}}

## Die Themen

| Thema | Frage |
|---|---|
| Grundlagen | Wie stellt man Zahlen mit 0 und 1 dar? |
| Fortgeschritten | Wie verhalten sich echte ICs? |
| Bauteile | Was tun Gatter und Flip-Flops? |
| Schaltungen | Wie liest, vereinfacht und entwirft man Logik? |

## Jetzt du

**Aufgabe 1:** An einem Eingang der 5-V-Logik liegen 0,5 V. Welcher Zustand ist das? Und bei 2,5 V?

{{% details title="Lösung" closed="true" %}}
0,5 V liegt unter 0,8 V, das ist eine **0**. 2,5 V liegt zwischen den Bereichen und ist **undefiniert**.
{{% /details %}}

**Aufgabe 2:** Wie viele Bits sind 3 Byte, und wie viele Nibbles sind das?

{{% details title="Lösung" closed="true" %}}
$$
3 \cdot 8 = 24\,\mathrm{Bit}
$$
$$
24 : 4 = 6\,\mathrm{Nibbles}
$$
{{% /details %}}
