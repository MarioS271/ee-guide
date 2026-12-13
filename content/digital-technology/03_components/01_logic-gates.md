---
title: Logikgatter
description: UND, ODER, NICHT und ihre Verwandten
weight: 1
slug: logic-gates
math: true
requires:
  - digital-technology/intro
---

Eine Presse soll nur losfahren, wenn **beide** Hände auf den Tastern liegen. Das Flurlicht soll angehen, wenn **einer** von zwei Schaltern betätigt ist. Solche Entscheidungen treffen **Logikgatter**: Bausteine, die aus Eingängen mit 0 oder 1 einen Ausgang bilden.

Was ein Gatter tut, steht vollständig in seiner **Wahrheitstabelle**: alle möglichen Eingänge und der Ausgang dazu.

## Die drei Grundgatter

| Gatter | Zeichen im Symbol | Gleichung | Ausgang ist 1, wenn … |
|---|---|---|---|
| UND (AND) | & | $X = A \cdot B$ | **alle** Eingänge 1 sind |
| ODER (OR) | ≥1 | $X = A + B$ | **mindestens ein** Eingang 1 ist |
| NICHT (NOT) | 1 und ein Punkt | $X = \overline{A}$ | der Eingang 0 ist |

| $A$ | $B$ | UND | ODER |
|---|---|---|---|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

Der Name „≥1“ sagt, was das ODER zählt: Mindestens eine 1 muss anliegen. Für UND und ODER sind auch die Zeichen $\wedge$ und $\vee$ üblich.

## Invertierte Gatter und XOR

Ein **Punkt** am Ausgang dreht das Ergebnis um. So wird aus UND das **NAND** und aus ODER das **NOR**. Das **XOR** (exklusives ODER, Zeichen $=1$) ist nur 1, wenn die Eingänge verschieden sind. Sein Gegenteil ist das **XNOR**.

| $A$ | $B$ | NAND $\overline{A \cdot B}$ | NOR $\overline{A + B}$ | XOR $A \oplus B$ | XNOR $\overline{A \oplus B}$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |

Die europäischen Symbole sind Rechtecke mit einem Zeichen darin, die amerikanischen haben je nach Funktion eine eigene Form. Alle findest du bei den [Bauteilen](/components/).

## Ein XOR selbst bauen

„Verschieden“ heißt: $A$ ist 0 und $B$ ist 1, **oder** $A$ ist 1 und $B$ ist 0. Genau das lässt sich aus den Grundgattern zusammensetzen:

$$
X = \overline{A} \cdot B + A \cdot \overline{B}
$$

{{< diagram "digital-technology/components/logic-xor" >}}

## Mehr als zwei Eingänge

Gatter können mehr Eingänge haben. Ein UND mit drei Eingängen verhält sich wie zwei UND hintereinander:

{{< diagram "digital-technology/components/and-three" >}}

Jeder weitere Eingang verdoppelt die Zahl der Kombinationen, weil alle bisherigen einmal mit 0 und einmal mit 1 vorkommen. Bei $E$ Eingängen hat die Wahrheitstabelle

$$
N = 2^E
$$

Zeilen. Damit du keine vergisst, zählst du in den Eingangsspalten einfach binär hoch: 000, 001, 010, 011 und so weiter.

Ein XOR mit mehreren Eingängen ist 1, wenn eine **ungerade** Anzahl von Einsen anliegt.

## Jetzt du

**Aufgabe 1:** Welches Gatter braucht die Presse vom Anfang, welches das Flurlicht?

{{% details title="Lösung" closed="true" %}}
Die Presse braucht ein **UND** (beide Taster), das Flurlicht ein **ODER** (einer genügt).
{{% /details %}}

**Aufgabe 2:** Wie viele Zeilen hat die Wahrheitstabelle eines Gatters mit 4 Eingängen?

{{% details title="Lösung" closed="true" %}}
$$
N = 2^4 = 16
$$
{{% /details %}}
