---
title: Resonanz und Schwingkreise
description: Resonanzfrequenz, Güte und Bandbreite
weight: 6
slug: resonance
math: true
requires:
  - electronics-theory/ac-circuits
---

In der Luft sind hunderte Sender gleichzeitig unterwegs, dein Radio spielt genau einen. Es sucht ihn mit einer Spule und einem Kondensator heraus, einem **Schwingkreis**.

## Warum zwei Bauteile eine Lieblingsfrequenz haben

Aus der [Impedanz]({{< electronics-theory "reactance" >}}) weißt du:

- Die Spule bremst bei **hohen** Frequenzen stärker.
- Der Kondensator bremst bei **tiefen** Frequenzen stärker.
- Ihre Wirkungen sind **entgegengesetzt** und heben sich auf.

Dazwischen gibt es genau eine Frequenz, bei der beide gleich stark sind und sich vollständig aufheben. Das ist die **Resonanz**.

Anschaulich pendelt die Energie zwischen dem Feld des Kondensators und dem Feld der Spule hin und her, wie bei einer Schaukel zwischen Höhe und Schwung. Und wie eine Schaukel reagiert der Kreis am stärksten, wenn man ihn im richtigen Takt anstößt.

## Die Resonanzfrequenz

Gleich stark heißt, beide Blindwiderstände haben denselben Betrag:

$$
\omega_0 L = \frac{1}{\omega_0 C}
$$

Mit $\omega_0$ multipliziert und durch $L$ geteilt:

$$
\omega_0 = \frac{1}{\sqrt{LC}}
$$

Mit $\omega_0 = 2\pi f_0$ ergibt sich die **thomsonsche Schwingungsformel**:

$$
f_0 = \frac{1}{2 \pi \sqrt{LC}}
$$

## Reihenschwingkreis

Bei Resonanz heben sich $L$ und $C$ auf, es bleibt $\underline{Z} = R$:

- Die Impedanz ist **am kleinsten**, der Strom **am größten**.
- Strom und Spannung sind in Phase.
- An Spule und Kondensator liegen einzeln **viel höhere** Spannungen als an der Quelle. Sie fallen von außen nicht auf, weil sie sich aufheben. Sie können Bauteile zerstören.

## Parallelschwingkreis

Bei Resonanz bleibt $\underline{Y} = \frac{1}{R}$:

- Die Impedanz ist **am größten**, aus der Quelle fließt **am wenigsten** Strom.
- Zwischen Spule und Kondensator pendelt trotzdem ein großer Strom.

## Güte und Bandbreite

{{< diagram "electronics-theory/ac-networks/resonance" >}}

Ein Radio soll den Nachbarsender nicht mithören. Wie spitz die Kurve ist, sagt die **Güte** $Q$: das Verhältnis des pendelnden Anteils zum verlorenen.

Beim Reihenschwingkreis stört ein **großer** Serienwiderstand:

$$
Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}
$$

Beim Parallelschwingkreis stört ein **kleiner** Parallelwiderstand:

$$
Q = \frac{R}{\omega_0 L} = R\sqrt{\frac{C}{L}}
$$

Die **Bandbreite** $B$ ist der Frequenzbereich, in dem noch mindestens die halbe Leistung ankommt (die Grenzen heißen −3-dB-Frequenzen $f_u$ und $f_o$):

$$
B = f_o - f_u = \frac{f_0}{Q}
$$

Große Güte bedeutet schmale Bandbreite, also genaue Auswahl.

## Jetzt du

**Aufgabe 1:** Reihenschwingkreis mit $L = 10\,\mathrm{mH}$, $f_0 = 10\,\mathrm{kHz}$, $Q = 8$. Wie groß sind $C$, $R$ und $B$?

{{% details title="Lösung" closed="true" %}}
$$
C = \frac{1}{(2\pi f_0)^2 L} \approx 25{,}3\,\mathrm{nF}
$$
$$
R = \frac{2\pi f_0 L}{Q} \approx 78{,}5\,\Omega
$$
$$
B = \frac{f_0}{Q} = 1{,}25\,\mathrm{kHz}
$$
{{% /details %}}

**Aufgabe 2:** Eine Stromquelle mit 20 mA speist einen Parallelschwingkreis mit $R = 800\,\Omega$. Welche Spannung liegt bei Resonanz an?

{{% details title="Lösung" closed="true" %}}
Bei Resonanz wirkt nur der Widerstand:
$$
U = I \cdot R = 20\,\mathrm{mA} \cdot 800\,\Omega = 16\,\mathrm{V}
$$
{{% /details %}}
