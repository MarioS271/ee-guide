---
title: Kenngrößen und Störungen
description: Pegel, Störabstand, Ausgangsströme, Fan-out, Klingeln, Ground Bounce und Glitches
weight: 2
slug: ic-characteristics
math: true
requires:
  - digital-technology/ic-families
  - digital-technology/datasheets
---

Ein Gatter gibt 2,7 V als „1“ aus, unterwegs fängt die Leitung 0,4 V Störung ein. Kommt beim nächsten Gatter noch eine 1 an? Das verraten die Kenngrößen im [Datenblatt]({{< digital-technology "datasheets" >}}).

## Pegel und Störabstand

Eine 0 oder 1 ist kein exakter Wert, sondern ein **Spannungsbereich**. Ausgänge müssen dabei strenger sein, als Eingänge verlangen:

{{< diagram "digital-technology/advanced/noise-margin" "34rem" >}}

| Kenngröße | Bedeutung |
|---|---|
| $V_{OH,min}$ | so viel liefert ein Ausgang bei 1 mindestens |
| $V_{IH,min}$ | ab dieser Spannung erkennt ein Eingang sicher 1 |
| $V_{IL,max}$ | bis zu dieser Spannung erkennt ein Eingang sicher 0 |
| $V_{OL,max}$ | so viel hat ein Ausgang bei 0 höchstens |

(*O* = Output, *I* = Input, *H* = High, *L* = Low.) Zwischen $V_{IL,max}$ und $V_{IH,min}$ liegt die **verbotene Zone**: Dort ist nicht festgelegt, was der Eingang erkennt.

Der Vorsprung des Ausgangs vor der Forderung des Eingangs heißt **Störabstand**. So viel Störung darf dazukommen, ohne dass etwas falsch verstanden wird:

$$
S_H = V_{OH,min} - V_{IH,min}
$$

$$
S_L = V_{IL,max} - V_{OL,max}
$$

## Ströme am Ausgang

Ein Ausgang kann Strom in zwei Richtungen führen:

- $I_{OH}$ (**Source**-Strom): Bei 1 liefert der Ausgang Strom in eine Last, die an Masse hängt.
- $I_{OL}$ (**Sink**-Strom): Bei 0 nimmt der Ausgang Strom auf, der von $V_{DD}$ durch die Last kommt.

Der **Ruhestrom** ist das, was der IC ohne jede Schalttätigkeit verbraucht.

## Fan-out

Der **Fan-out** sagt, wie viele Eingänge ein Ausgang treiben kann. Er ergibt sich aus Ausgangsstrom geteilt durch Eingangsstrom. Bei CMOS ist der Eingangsstrom winzig, die Grenze setzt dort die Kapazität: Jeder weitere Eingang muss mit umgeladen werden, und die Flanken werden flacher.

## Klingeln (Ringing)

Ein Anschlussbein und eine Leitung haben immer etwas Widerstand, Induktivität und Kapazität. Zusammen sind sie ein [Schwingkreis]({{< electronics-theory "resonance" >}}). Nach einer steilen Flanke schwingt die Spannung deshalb über und pendelt sich erst dann ein, wie eine angestoßene Schaukel. Bei langen Leitungen kommen **Reflexionen** dazu: Die Flanke läuft bis zum Ende und zurück. Ein **Abschlusswiderstand** am Leitungsende schluckt sie.

## Ground Bounce

Der Chip ist mit dünnen **Bonddrähten** an die Gehäusebeine angeschlossen, auch seine Masse. Dieser Draht hat eine Impedanz $Z$. Schalten viele Ausgänge gleichzeitig, fließt kurz ein großer Strom durch ihn:

1. Am Draht fällt die Spannung $U_Z$ ab.
2. Die Masse **im Chip** liegt dadurch kurz höher als die Masse der Platine.
3. Die Transistoren sehen eine um $U_Z$ kleinere Steuerspannung $U_{GS}$, und Eingänge können einen falschen Pegel erkennen.

Abhilfe: Treiberstufen für große Lasten verwenden und das Signal eines stark belasteten Ausgangs nicht als Logiksignal weiterverwenden.

## Glitches

Jedes Gatter braucht ein paar Nanosekunden. Kommt ein Signal auf zwei verschieden langen Wegen zum selben Gatter, sehen dessen Eingänge kurz einen Zustand, den es logisch nie gibt. Das nennt man **Wettlaufbedingung** (*racing condition*), der kurze falsche Impuls heißt **Glitch**.

{{< diagram "digital-technology/advanced/glitch" >}}

Logisch ist $A \cdot \overline{A}$ immer 0. Wird $A$ aber 1, dauert es eine Gatterlaufzeit, bis $\overline{A}$ auf 0 fällt. So lange sind beide Eingänge 1, und am Ausgang erscheint ein kurzer Impuls. Vermeiden lässt sich das, indem Ergebnisse erst mit einem [Takt]({{< digital-technology "clocked-flip-flops" >}}) übernommen werden, wenn alles zur Ruhe gekommen ist.

## Jetzt du

**Aufgabe 1:** $V_{OH,min} = 4{,}4\,\mathrm{V}$, $V_{IH,min} = 3{,}5\,\mathrm{V}$, $V_{IL,max} = 1{,}5\,\mathrm{V}$, $V_{OL,max} = 0{,}5\,\mathrm{V}$. Wie groß sind die Störabstände?

{{% details title="Lösung" closed="true" %}}
$$
S_H = 4{,}4\,\mathrm{V} - 3{,}5\,\mathrm{V} = 0{,}9\,\mathrm{V}
$$
$$
S_L = 1{,}5\,\mathrm{V} - 0{,}5\,\mathrm{V} = 1\,\mathrm{V}
$$
{{% /details %}}

**Aufgabe 2:** Ein Ausgang liefert bei 1 höchstens 4 mA. Darf er eine LED mit 10 mA direkt treiben?

{{% details title="Lösung" closed="true" %}}
Nein. Du brauchst eine Treiberstufe, etwa einen [Transistor als Schalter]({{< electronics-theory "transistor-switch" >}}).
{{% /details %}}
