---
title: Flip-Flops
description: Wie Gatter sich etwas merken, mit dem RS-Flip-Flop
weight: 2
slug: flip-flops
math: true
requires:
  - digital-technology/logic-gates
---

Du drückst kurz auf „Ein“, und die Maschine läuft weiter, auch nachdem du losgelassen hast. Die Gatter bisher können das nicht: Ihr Ausgang hängt nur davon ab, was **jetzt** am Eingang anliegt. Gebraucht wird ein Speicher.

## Schaltungen mit Gedächtnis

Schaltungen, deren Ausgang auch von der **Vorgeschichte** abhängt, heißen **sequenzielle Logik**. Der kleinste Speicher ist das **Flip-Flop** (FF). Es hat zwei stabile Zustände (es ist *bistabil*) und speichert genau ein Bit.

## Das RS-Flip-Flop

| Anschluss | Bedeutung |
|---|---|
| $S$ (*set*) | setzen: speichere eine 1 |
| $R$ (*reset*) | rücksetzen: speichere eine 0 |
| $Q$ | der gespeicherte Wert |
| $\overline{Q}$ | sein Gegenteil |

Man baut es aus zwei NOR-Gattern, deren Ausgänge jeweils auf einen Eingang des anderen zurückgeführt sind:

{{< diagram "digital-technology/components/rs-latch" >}}

**Der entscheidende Punkt ist diese Rückführung:** Der Ausgang hält sich über das zweite Gatter selbst fest.

Ein NOR gibt nur dann 1 aus, wenn beide Eingänge 0 sind. Damit läuft es so ab:

1. $S = 1$: Das untere Gatter gibt $\overline{Q} = 0$ aus.
2. Das obere Gatter sieht jetzt $R = 0$ und $\overline{Q} = 0$, also wird $Q = 1$.
3. $S$ geht wieder auf 0: Das untere Gatter bekommt noch immer $Q = 1$ und bleibt bei 0. **Nichts ändert sich, die 1 ist gespeichert.**
4. Erst $R = 1$ zwingt $Q$ auf 0, und dieser Zustand hält sich genauso.

| $S$ | $R$ | $Q$ danach | Wirkung |
|---|---|---|---|
| 0 | 0 | wie vorher | speichern |
| 1 | 0 | 1 | setzen |
| 0 | 1 | 0 | rücksetzen |
| 1 | 1 | — | verboten |

## Warum S = R = 1 verboten ist

„Setzen“ und „Rücksetzen“ zugleich widerspricht sich. Beim NOR-Latch werden beide Ausgänge 0, obwohl $\overline{Q}$ das Gegenteil von $Q$ sein soll. Lässt man dann beide gleichzeitig los, gewinnt zufällig das schnellere Gatter.

Fertige ICs (etwa 4043 und 4044) verhalten sich deshalb eindeutig: Ein Eingang hat Vorrang, er ist **dominant**. Das erreicht eine kleine Vorschaltung. Für dominantes Setzen:

$$
R' = R \cdot \overline{S}
$$

$R'$ geht anstelle von $R$ an das Flip-Flop. Solange $S = 1$ ist, kommt kein Reset durch.

Statt NOR kann man auch NAND-Gatter verwenden. Dann sind die Eingänge **low-aktiv**: Eine 0 setzt beziehungsweise rücksetzt.

## Anwendung: Taster entprellen

Ein mechanischer Kontakt schließt nicht sauber. Er federt einige Millisekunden und liefert dabei viele Impulse. Ein Zähler würde aus einem Druck zehn machen.

{{< diagram "digital-technology/components/debounce" >}}

Die Widerstände halten beide Eingänge auf 1. Der Umschalter zieht jeweils einen auf 0 (NAND-Latch, low-aktiv):

1. Der Schalter erreicht den oberen Kontakt: Das FF wird gesetzt.
2. Er prellt: Der Kontakt öffnet kurz, beide Eingänge sind 1, das FF **speichert**.
3. Weitere Berührungen setzen nur, was schon gesetzt ist.

Am Ausgang erscheint genau ein sauberer Wechsel.

## Jetzt du

**Aufgabe:** Ein NOR-Latch startet mit $Q = 0$. Nacheinander liegen an $SR$: 10, 00, 00, 01, 00. Wie verläuft $Q$?

{{% details title="Lösung" closed="true" %}}
1, 1, 1, 0, 0
{{% /details %}}
