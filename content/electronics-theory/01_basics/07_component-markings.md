---
title: Bauteile erkennen
description: Widerstände, Kondensatoren und Spulen am Aussehen und Aufdruck erkennen
weight: 7
slug: component-markings
math: true
requires:
  - electronics-theory/resistance
  - electronics-theory/units
---

In der Bastelkiste liegen ein Zylinder mit bunten Ringen, eine kleine Scheibe mit der Aufschrift „104“ und ein Röllchen aus Kupferdraht. Was ist was, und welchen Wert haben die Teile?

Die drei häufigsten Bauteile erkennst du an Form und Aufdruck. Auf einer Platine steht daneben meist ein Buchstabe: **R** für Widerstand, **C** für Kondensator, **L** für Spule.

## Widerstände

### Der Farbcode

Auf kleinen Bauteilen ist kein Platz für Zahlen, die man aus jeder Richtung lesen kann. Deshalb steht der Wert als Farbringe darauf. Die ersten Ringe sind **Ziffern**, dann kommt der **Multiplikator** (womit die Zahl malgenommen wird) und zuletzt die **Toleranz** (wie weit der echte Wert abweichen darf). Gelesen wird von der Seite, an der die Ringe näher am Rand sitzen.

| Farbe | Ziffer | Multiplikator | Toleranz |
|---|---|---|---|
| {{< swatch "schwarz" >}} | 0 | $10^0$ | |
| {{< swatch "braun" >}} | 1 | $10^1$ | 1 % |
| {{< swatch "rot" >}} | 2 | $10^2$ | 2 % |
| {{< swatch "orange" >}} | 3 | $10^3$ | |
| {{< swatch "gelb" >}} | 4 | $10^4$ | |
| {{< swatch "grün" >}} | 5 | $10^5$ | 0,5 % |
| {{< swatch "blau" >}} | 6 | $10^6$ | 0,25 % |
| {{< swatch "violett" >}} | 7 | $10^7$ | 0,1 % |
| {{< swatch "grau" >}} | 8 | $10^8$ | |
| {{< swatch "weiß" >}} | 9 | $10^9$ | |
| {{< swatch "gold" >}} | | $10^{-1}$ | 5 % |
| {{< swatch "silber" >}} | | $10^{-2}$ | 10 % |
| {{< swatch "kein Ring" >}} | | | 20 % |

- **4 Ringe:** 2 Ziffern, Multiplikator, Toleranz
- **5 Ringe:** 3 Ziffern, Multiplikator, Toleranz
- **6 Ringe:** wie 5, dazu der Temperaturkoeffizient

**Beispiel:** rot, violett, orange, gold bedeutet $27 \cdot 10^3\,\Omega = 27\,\mathrm{k\Omega}$ mit 5 %.

### Normreihen

Es wird nicht jeder Wert gebaut. Die **E-Reihen** verteilen die Werte so, dass sich die Toleranzbereiche gerade berühren. Je enger die Toleranz, desto mehr Werte je Zehnerschritt:

| Reihe | Toleranz | Werte |
|---|---|---|
| E6 | 20 % | 10, 15, 22, 33, 47, 68 |
| E12 | 10 % | 10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82 |
| E24 | 5 % | E12 und dazu 11, 13, 16, 20, 24, 30, 36, 43, 51, 62, 75, 91 |
| E48, E96, E192 | 2 %, 1 %, 0,5 % | dreistellige Werte |

### Schreibweise im Schaltplan

Der Buchstabe steht an der Stelle des Kommas, weil ein Komma auf einem Ausdruck leicht verschwindet: 10R = 10 Ω, 1R5 = 1,5 Ω, R005 = 5 mΩ, 1M5 = 1,5 MΩ.

### SMD-Widerstände

Der Aufdruck besteht aus Ziffern, die letzte ist der Exponent:

- 3 Ziffern: 472 = $47 \cdot 10^2\,\Omega$ = 4,7 kΩ
- 4 Ziffern (genauere Bauteile): 1202 = $120 \cdot 10^2\,\Omega$ = 12 kΩ

Die Bauform bestimmt, was der Widerstand aushält. Richtwerte (das Datenblatt entscheidet):

| Bauform | Größe in mm | Leistung | Spannung |
|---|---|---|---|
| 0402 | 1,0 × 0,5 | 63 mW | 25 V |
| 0603 | 1,6 × 0,8 | 100 mW | 50 V |
| 0805 | 2,0 × 1,25 | 125 mW | 150 V |
| 1206 | 3,2 × 1,6 | 250 mW | 200 V |
| 2512 | 6,3 × 3,2 | 1 W | |

## Kondensatoren

Ein [Kondensator]({{< electronics-theory "capacitor" >}}) speichert elektrische Ladung. Er hat zwei Anschlüsse. Wie viel er speichern kann, ist seine **Kapazität** in Farad (F). Übliche Werte sind winzige Bruchteile davon: pF, nF und µF.

### Am Aussehen erkennen

| Aussehen | Art | Polung | übliche Werte |
|---|---|---|---|
| kleine flache Scheibe oder Tropfen, oft gelb oder orange | Keramik | egal | pF bis µF |
| winziger brauner Quader ohne Aufdruck (SMD) | Keramik | egal | pF bis µF |
| quaderförmiger Kunststoffblock | Folie | egal | nF bis µF |
| Aluminiumbecher mit Kunststoffhülle | Elektrolyt (Elko) | **gepolt** | µF bis mF |
| kleiner Tropfen oder Quader mit Markierungsstrich | Tantal | **gepolt** | µF |

**Gepolt** heißt: Plus und Minus dürfen nicht vertauscht werden.

- Beim **Elko** markiert ein heller Streifen mit Minuszeichen den **Minuspol**. Das längere Beinchen ist Plus.
- Beim **Tantal** markiert der Strich den **Pluspol**, also genau umgekehrt.

{{< callout type="warning" >}}
Ein falsch gepolter Kondensator kann heiß werden und platzen. Das gilt auch, wenn die aufgedruckte Spannung überschritten wird.
{{< /callout >}}

### Den Wert lesen

Auf großen Bauteilen wie dem Elko steht alles im Klartext, zum Beispiel „470 µF 25 V“: die Kapazität und die höchste erlaubte Spannung.

Kleine Kondensatoren tragen drei Ziffern. Zwei sind der Wert, die dritte ist die Zahl der Nullen dahinter. Das Ergebnis ist in **Pikofarad**:

| Aufdruck | gerechnet | Wert |
|---|---|---|
| 220 | 22 pF, keine Null | 22 pF |
| 472 | 47 und zwei Nullen | 4700 pF = 4,7 nF |
| 104 | 10 und vier Nullen | 100 000 pF = 100 nF |

Ein Buchstabe dahinter nennt die Toleranz: J = 5 %, K = 10 %, M = 20 %.

## Spulen

Eine [Spule]({{< electronics-theory "magnetism-and-induction" >}}) ist ein aufgewickelter Draht. Sie speichert Energie in ihrem Magnetfeld. Ihr Wert heißt **Induktivität** und wird in Henry (H) angegeben, üblich sind µH und mH.

### Am Aussehen erkennen

- **sichtbar gewickelter Kupferdraht**, frei oder auf einem Stab
- **Ringkern:** ein dunkler Ring, um den Draht gewickelt ist
- **SMD-Drossel:** ein dunkler, fast quadratischer Block, meist größer als die Bauteile daneben
- **bedrahtete Festinduktivität:** sieht aus wie ein Widerstand mit Ringen, ist aber dicker und läuft an den Enden rund zu, oft grün

### Den Wert lesen

Bei Ringen gilt der [Farbcode](#der-farbcode) der Widerstände, das Ergebnis ist aber in **Mikrohenry**: braun, schwarz, rot bedeutet $10 \cdot 10^2$ µH = 1 mH.

Auf SMD-Drosseln stehen Ziffern, wieder in Mikrohenry. Ein **R** steht an der Stelle des Kommas:

| Aufdruck | Wert |
|---|---|
| 4R7 | 4,7 µH |
| 100 | 10 µH |
| 101 | 100 µH |

{{< callout type="info" >}}
Sieht ein Bauteil aus wie ein Widerstand, bist du aber nicht sicher: Miss den Widerstand. Eine Spule ist nur ein Stück Draht und zeigt meist wenige Ohm oder weniger.
{{< /callout >}}

## Jetzt du

**Aufgabe 1:** Was bedeuten braun, schwarz, gold, grün?

{{% details title="Lösung" closed="true" %}}
$$
10 \cdot 10^{-1}\,\Omega = 1\,\Omega
$$
Die Toleranz ist 0,5 %.
{{% /details %}}

**Aufgabe 2:** Auf einem Kondensator steht „223K“. Welchen Wert und welche Toleranz hat er?

{{% details title="Lösung" closed="true" %}}
$$
22 \cdot 10^3\,\mathrm{pF} = 22\,\mathrm{nF}
$$
Das K bedeutet 10 % Toleranz.
{{% /details %}}
