---
title: Messreihen auswerten
description: Mittelwert, Standardabweichung und Standardfehler
weight: 2
slug: statistics
math: true
requires:
  - measurement-technology/measurement-errors
---

Du misst fünfmal die Länge eines Pendels: 1,020 m, 0,980 m, 1,010 m, 0,990 m, 1,000 m. Welcher Wert gilt, und wie sehr kannst du ihm trauen?

## Drei Arten von Fehlern

| Art | Verhalten | Beispiel | Gegenmittel |
|---|---|---|---|
| systematisch | immer in dieselbe Richtung | Waage nicht auf 0, [Innenwiderstand]({{< measurement-technology "measurement-basics" >}}) des Messgeräts | kalibrieren, korrigieren |
| zufällig | schwankt nach oben und unten | Ablesen, Rauschen, Luftzug | mehrfach messen und mitteln |
| grob | völlig daneben | Tippfehler, angestoßener Tisch | als **Ausreißer** begründet streichen |

Mitteln hilft **nur** gegen zufällige Fehler. Ein falsch kalibriertes Gerät zeigt hundertmal denselben falschen Wert.

## Richtig, präzise, genau

- **Richtigkeit:** Liegt der Mittelwert nahe am wahren Wert?
- **Präzision:** Liegen die Messwerte nahe beieinander?
- **Genauigkeit:** beides zusammen.

Wie bei einer Zielscheibe: Alle Treffer eng beisammen, aber neben der Mitte, ist präzise und nicht richtig.

## Mittelwert

Der beste Schätzwert ist der **arithmetische Mittelwert**: alles addieren, durch die Anzahl $n$ teilen.

$$
\bar{x} = \frac{1}{n} \sum_{i=1}^{n} x_i
$$

Für das Pendel:

$$
\bar{x} = \frac{5{,}000\,\mathrm{m}}{5} = 1{,}000\,\mathrm{m}
$$

## Standardabweichung

Der Mittelwert sagt nichts über die Streuung. Zwei Schüler haben beide den Notenschnitt 3,0: einer mit 3, 3, 2, 4, 3, 3, der andere mit 5, 5, 1, 3, 1, 3. Die **Standardabweichung** $s$ misst, wie weit die Werte typisch vom Mittelwert entfernt sind:

$$
s = \sqrt{\frac{1}{n-1} \sum_{i=1}^{n} (x_i - \bar{x})^2}
$$

Von innen nach außen gelesen:

1. Von jedem Wert den Mittelwert abziehen.
2. Quadrieren. So heben sich plus und minus nicht auf, und große Abweichungen zählen stärker.
3. Alle Quadrate addieren.
4. Durch $n - 1$ teilen. Weil $\bar{x}$ selbst aus denselben Daten geschätzt ist, würde das Teilen durch $n$ die Streuung unterschätzen. Das Zwischenergebnis heißt **Varianz**.
5. Wurzel ziehen, damit wieder die ursprüngliche Einheit dasteht.

Pendel:

$$
s = \sqrt{\frac{(4 + 4 + 1 + 1 + 0) \cdot 10^{-4}\,\mathrm{m^2}}{4}} \approx 0{,}0158\,\mathrm{m}
$$

## Standardfehler

$s$ beschreibt die Streuung **einzelner** Messungen. Der Mittelwert aus vielen Messungen ist verlässlicher als jede einzelne. Wie genau er ist, sagt der **Standardfehler**:

$$
s_{\bar{x}} = \frac{s}{\sqrt{n}}
$$

$$
s_{\bar{x}} = \frac{0{,}0158\,\mathrm{m}}{\sqrt{5}} \approx 0{,}007\,\mathrm{m}
$$

Ergebnis: $L = (1{,}000 \pm 0{,}007)\,\mathrm{m}$. Für die halbe Unsicherheit braucht man viermal so viele Messungen.

## Als C-Programm

```c
#include <math.h>
#include <stdio.h>

int main(void) {
    double x[] = {1.02, 0.98, 1.01, 0.99, 1.00};
    int n = sizeof(x) / sizeof(x[0]);

    double sum = 0.0;
    for (int i = 0; i < n; i++) sum += x[i];
    double mean = sum / n;

    double squares = 0.0;
    for (int i = 0; i < n; i++) squares += (x[i] - mean) * (x[i] - mean);
    double s = sqrt(squares / (n - 1));

    printf("%.4f +/- %.4f (s = %.4f)\n", mean, s / sqrt(n), s);
    return 0;
}
```

Übersetzt wird mit `gcc statistik.c -o statistik -lm`, `-lm` bindet die Mathematik-Bibliothek ein. Kommazahlen schreibt C mit Punkt.

## Jetzt du

**Aufgabe:** Berechne Mittelwert und Standardabweichung der beiden Notenreihen 3, 3, 2, 4, 3, 3 und 5, 5, 1, 3, 1, 3.

{{% details title="Lösung" closed="true" %}}
Beide Mittelwerte:
$$
\bar{x} = \frac{18}{6} = 3{,}0
$$
Erste Reihe:
$$
s = \sqrt{\frac{2}{5}} \approx 0{,}63
$$
Zweite Reihe:
$$
s = \sqrt{\frac{16}{5}} \approx 1{,}79
$$
{{% /details %}}
