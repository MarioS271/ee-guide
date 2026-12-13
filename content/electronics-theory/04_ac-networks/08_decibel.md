---
title: Dezibel
description: Sehr große und sehr kleine Verhältnisse handlich schreiben
weight: 8
slug: decibel
math: true
requires:
  - electronics-theory/power-and-energy
---

Ein Mikrofon liefert 2 mV, am Lautsprecher sollen 20 V ankommen: das 10 000-Fache. Ein langes Kabel lässt dafür vielleicht nur ein Tausendstel eines Signals durch. Mit solchen Zahlen zu rechnen heißt Nullen zählen. In **Dezibel** (dB) werden daraus die Zahlen 80 und −60.

## Was das Dezibel ist

Das Dezibel ist keine Einheit wie Volt. Es sagt immer, **wie viel mal so groß** eine Größe im Vergleich zu einer anderen ist. Bei einem Verstärker oder Filter vergleicht man den Ausgang mit dem Eingang.

Dafür verwendet man den **Zehnerlogarithmus**. Er beantwortet die Frage: „10 hoch wie viel ergibt diese Zahl?“

| Zahl | als Zehnerpotenz | $\log_{10}$ |
|---|---|---|
| 1000 | $10^3$ | 3 |
| 10 | $10^1$ | 1 |
| 1 | $10^0$ | 0 |
| 0,01 | $10^{-2}$ | −2 |

Aus jedem Faktor 10 wird also einfach **eins mehr**.

## Bei Leistungen: mal 10

Ursprünglich vergleicht man Leistungen, Eingang $P_e$ und Ausgang $P_a$:

$$
A = 10 \cdot \log_{10} \frac{P_a}{P_e}
$$

Die 10 davor kommt vom „Dezi“: Die Grundeinheit heißt **Bel**, und 1 Bel sind 10 Dezibel.

## Bei Spannungen: mal 20

Meist misst man aber Spannungen. Die Leistung an einem Widerstand hängt vom **Quadrat** der Spannung ab: Zehnfache Spannung ist hundertfache Leistung.

Sind die Widerstände an Eingang und Ausgang gleich, gilt:

$$
\frac{P_a}{P_e} = \left(\frac{U_a}{U_e}\right)^2
$$

Ein Quadrat im Logarithmus wird zu einem Faktor 2 davor:

$$
A = 10 \cdot \log_{10} \left(\frac{U_a}{U_e}\right)^2 = 20 \cdot \log_{10} \frac{U_a}{U_e}
$$

{{< callout type="info" >}}
**Leistung: mal 10. Spannung und Strom: mal 20.** Beides ergibt dann dieselbe dB-Zahl.
{{< /callout >}}

## Die Werte zum Merken

| dB | Spannung mal | Leistung mal |
|---|---|---|
| +40 | 100 | 10 000 |
| +20 | 10 | 100 |
| +6 | 2 | 4 |
| +3 | 1,41 | 2 |
| 0 | 1 | 1 |
| −3 | 0,707 | 0,5 |
| −6 | 0,5 | 0,25 |
| −20 | 0,1 | 0,01 |

- **Positiv** heißt verstärkt, **negativ** heißt abgeschwächt, **0 dB** heißt unverändert.
- Die Werte bei 3 und 6 dB sind gerundet.
- **−3 dB** ist die halbe Leistung. Dort liegt die Grenzfrequenz eines Filters.

## Der große Vorteil: aus Mal wird Plus

Schaltest du Stufen hintereinander, **multiplizieren** sich ihre Faktoren. Die Dezibel werden dagegen einfach **addiert**:

$$
A_{ges} = A_1 + A_2 + A_3
$$

Ein Beispiel: Ein Verstärker hebt die Spannung auf das 100-Fache (+40 dB), das Kabel danach halbiert sie (−6 dB), ein zweiter Verstärker verzehnfacht sie (+20 dB):

$$
A_{ges} = 40\,\mathrm{dB} - 6\,\mathrm{dB} + 20\,\mathrm{dB} = 54\,\mathrm{dB}
$$

Als Faktor ist das:

$$
100 \cdot 0{,}5 \cdot 10 = 500
$$

## Zurückrechnen

Aus der dB-Zahl wird wieder ein Faktor, indem du erst durch 20 teilst und dann 10 damit potenzierst:

$$
\frac{U_a}{U_e} = 10^{\frac{A}{20}}
$$

Bei Leistungen teilst du durch 10:

$$
\frac{P_a}{P_e} = 10^{\frac{A}{10}}
$$

## dB mit Bezugswert: ein echter Pegel

Ein Verhältnis allein sagt nicht, wie viel Volt anliegen. Legt man den Vergleichswert fest, beschreibt die dB-Zahl eine bestimmte Größe, den **Pegel**. Ein Zusatz hinter dB nennt den Bezug:

| Angabe | 0 dB entspricht |
|---|---|
| dBm | 1 mW |
| dBV | 1 V |
| dBu | 0,775 V |

20 dBm sind also das Hundertfache von 1 mW, das sind 100 mW. Solche Angaben findest du bei Funkmodulen und in der Tontechnik.

## Schall und lange Leitungen

**dB(A)** ist der Schalldruckpegel mit Bezug auf die Hörschwelle ($20\,\mu\mathrm{Pa}$). Das A steht für ein Filter, das wie das Ohr tiefe und sehr hohe Töne schwächer bewertet. Etwa 10 dB(A) mehr empfindet man als doppelt so laut.

**Pegel darf man nicht direkt addieren.** Zwei gleiche Maschinen mit je 80 dB(A) ergeben nicht 160 dB(A): Die Schallleistung verdoppelt sich, also sind es 83 dB(A).

Entlang einer Leitung dagegen werden Dämpfungen (in dB) einfach vom Sendepegel (in dBm) abgezogen. Ein Sender speist $+4\,\mathrm{dBm}$ in 30 km Glasfaser mit 0,3 dB/km, ein Stecker kostet noch 1 dB:

$$
4\,\mathrm{dBm} - 30 \cdot 0{,}3\,\mathrm{dB} - 1\,\mathrm{dB} = -6\,\mathrm{dBm}
$$

Das sind rund $251\,\mu\mathrm{W}$. Merke: Verstärkung und Dämpfung stehen in **dB**, eine Sendeleistung in **dBm**.

## Jetzt du

**Aufgabe 1:** Am Eingang liegen 50 mV, am Ausgang 5 V. Wie viel dB sind das?

{{% details title="Lösung" closed="true" %}}
$$
\frac{U_a}{U_e} = \frac{5\,\mathrm{V}}{50\,\mathrm{mV}} = 100
$$
$$
A = 20 \cdot \log_{10} 100 = 40\,\mathrm{dB}
$$
{{% /details %}}

**Aufgabe 2:** Ein Kabel dämpft um 26 dB. Welcher Anteil der Spannung kommt an?

{{% details title="Lösung" closed="true" %}}
$$
\frac{U_a}{U_e} = 10^{\frac{-26}{20}} \approx 0{,}05
$$
Es kommen also etwa 5 % an.
{{% /details %}}

**Aufgabe 3:** Wie viel Leistung sind 30 dBm?

{{% details title="Lösung" closed="true" %}}
$$
P = 1\,\mathrm{mW} \cdot 10^{\frac{30}{10}} = 1000\,\mathrm{mW} = 1\,\mathrm{W}
$$
{{% /details %}}
