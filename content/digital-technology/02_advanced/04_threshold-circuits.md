---
title: Schwellwert und Parität
description: „Mindestens k von n“ und die Prüfung, ob ein Bit gekippt ist
weight: 4
slug: threshold-circuits
math: true
requires:
  - digital-technology/karnaugh-map
---

Eine Alarmanlage hat vier Melder. Ein einzelner darf sich irren, bei zweien soll die Sirene losgehen. Welche zwei es sind, ist egal, nur die **Anzahl** zählt.

## Schwellwertschaltung

Eine **Schwellwertschaltung** gibt 1 aus, wenn **mindestens $k$** ihrer Eingänge 1 sind. $k$ ist die Schwelle.

Bei $k = 1$ ist das ein ODER, bei $k = n$ (alle Eingänge) ein UND. Dazwischen nimmt man für jede mögliche Gruppe aus $k$ Eingängen ein UND und verknüpft alle mit ODER. Für „mindestens 2 von 4“:

$$
X = A B + A C + A D + B C + B D + C D
$$

Dasselbe liefert das [KV-Diagramm]({{< digital-technology "karnaugh-map" >}}): sechs Viererblöcke, die sich stark überlappen.

Mit drei Eingängen und $k = 2$ heißt die Schaltung **Mehrheitsentscheider**. Man verwendet ihn, wo drei gleiche Sensoren oder Rechner sich gegenseitig kontrollieren.

## Vergleicher

Verwandt ist die Frage, ob zwei Werte gleich sind. Für ein Bit leistet das ein XNOR (verneintes [XOR]({{< digital-technology "logic-gates" >}})): Es gibt 1 aus, wenn beide Eingänge gleich sind. Für mehrere Bits nimmt man je Stelle ein XNOR und verbindet alle mit UND.

## Parität: ist ein Bit gekippt?

Bei einer Übertragung kann eine Störung aus einer 1 eine 0 machen. Um das zu bemerken, schickt der Sender ein zusätzliches **Paritätsbit** mit. Bei **gerader Parität** wählt er es so, dass die Anzahl aller Einsen gerade ist.

1. Daten: 1011 (drei Einsen).
2. Paritätsbit: 1, damit sind es vier Einsen.
3. Der Empfänger zählt nach. Ist die Anzahl ungerade, ist etwas schiefgegangen.

Die Schaltung dafür ist eine Kette aus XOR-Gattern, denn XOR ergibt genau dann 1, wenn eine ungerade Anzahl von Eingängen 1 ist:

$$
P = D_3 \oplus D_2 \oplus D_1 \oplus D_0
$$

Die Parität erkennt **einen** Fehler. Kippen zwei Bits, stimmt die Anzahl wieder, und der Fehler bleibt unbemerkt. Welches Bit falsch ist, verrät sie nicht.

## Jetzt du

**Aufgabe 1:** Welches gerade Paritätsbit gehört zu 1100101?

{{% details title="Lösung" closed="true" %}}
Vier Einsen sind schon gerade, das Paritätsbit ist 0.
{{% /details %}}

**Aufgabe 2:** Schreib die Funktion für „mindestens 3 von 4“ an.

{{% details title="Lösung" closed="true" %}}
$$
X = A B C + A B D + A C D + B C D
$$
{{% /details %}}
