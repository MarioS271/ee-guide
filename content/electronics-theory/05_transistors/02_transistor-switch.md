---
title: Transistor als Schalter
description: Den Basiswiderstand berechnen, übersteuern und Schaltzeiten verstehen
weight: 2
slug: transistor-switch
math: true
requires:
  - electronics-theory/bipolar-transistor
  - electronics-theory/magnetism-and-induction
  - electronics-theory/capacitor
---

Ein ESP32 (3,3 V) soll einen PC-Lüfter schalten: 12 V, 100 mA. Direkt am Pin geht das nicht. Ein [Transistor]({{< electronics-theory "bipolar-transistor" >}}) übernimmt die Arbeit.

## Die Schaltung

{{< diagram "electronics-theory/transistors/bjt-switch" "34rem" >}}

Der Lüfter liegt zwischen $+12\,\mathrm{V}$ und Kollektor, der Emitter an Masse.

- Pin auf 0 V: kein Basisstrom, der Transistor sperrt, der Lüfter steht.
- Pin auf 3,3 V: Basisstrom fließt, der Transistor leitet, der Lüfter läuft.

Die **Freilaufdiode** parallel zum Motor ist Pflicht. Ein Motor ist eine [Spule]({{< electronics-theory "magnetism-and-induction" >}}), und sein Strom kann nicht schlagartig aufhören. Ohne Diode entsteht beim Abschalten eine hohe Spannungsspitze, die den Transistor zerstört.

## Übersteuern

Als Schalter soll der Transistor **ganz** durchschalten, damit an ihm wenig Spannung abfällt ($U_{CE,sat} \approx 0{,}1$ bis $0{,}3\,\mathrm{V}$) und er kühl bleibt. Weil $B$ stark streut, gibt man mehr Basisstrom als mindestens nötig. Der Faktor heißt **Übersteuerung** $\ddot{u}$, üblich sind 2 bis 3:

$$
I_B = \ddot{u} \cdot \frac{I_C}{B}
$$

## Basiswiderstand

Am Widerstand bleibt, was die Basis-Emitter-Diode nicht braucht:

$$
R_B = \frac{U_B - U_{BE}}{I_B}
$$

$U_B$ ist die Spannung am Pin, $U_{BE} \approx 0{,}7\,\mathrm{V}$. Für den Lüfter mit einem BC546A ($B \approx 200$) und $\ddot{u} = 2$:

$$
I_B = 2 \cdot \frac{100\,\mathrm{mA}}{200} = 1\,\mathrm{mA}
$$

$$
R_B = \frac{3{,}3\,\mathrm{V} - 0{,}7\,\mathrm{V}}{1\,\mathrm{mA}} = 2{,}6\,\mathrm{k\Omega}
$$

## Schaltzeiten

Ein Transistor schaltet nicht sofort. In die Basis muss erst Ladung hinein und später wieder heraus.

- **Einschalten:** $I_C$ steigt in einer endlichen Zeit von 0 auf den Endwert.
- **Ausschalten:** Beim übersteuerten Transistor ist die Basis mit Ladung überschwemmt. Er leitet weiter, bis sie ausgeräumt ist. Diese **Speicherzeit** $t_s$ liegt bei etwa 0,5 bis 1 µs.

Während des Umschaltens liegen Spannung **und** Strom am Transistor, dabei entsteht Verlustwärme. Bei hohen Frequenzen zählt jede Verzögerung.

Abhilfe schafft ein **Beschleunigungskondensator** parallel zu $R_B$. Bei einer Flanke ist der [Kondensator]({{< electronics-theory "capacitor" >}}) kurz wie ein Kurzschluss: Er schiebt beim Einschalten einen kräftigen Stromstoß in die Basis und saugt beim Ausschalten die Ladung heraus. Danach fließt nur noch der Strom durch $R_B$.

## Jetzt du

**Aufgabe:** Ein Relais mit 12 V und 60 mA soll von einem 5-V-Pin geschaltet werden, $B = 200$, $\ddot{u} = 3$. Berechne $R_B$.

{{% details title="Lösung" closed="true" %}}
$$
I_B = 3 \cdot \frac{60\,\mathrm{mA}}{200} = 0{,}9\,\mathrm{mA}
$$
$$
R_B = \frac{5\,\mathrm{V} - 0{,}7\,\mathrm{V}}{0{,}9\,\mathrm{mA}} \approx 4{,}8\,\mathrm{k\Omega}
$$
Gewählt wird 4,7 kΩ. Auch ein Relais braucht eine Freilaufdiode.
{{% /details %}}
