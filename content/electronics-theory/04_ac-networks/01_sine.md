---
title: Die Sinusschwingung
description: Scheitelwert, Frequenz, Kreisfrequenz und Phase
weight: 1
slug: sine
math: true
requires:
  - electronics-theory/dc-and-ac
---

Die Spannung in der Steckdose ist in jedem Augenblick eine andere: 0 V, dann 325 V, wieder 0 V, dann −325 V, und das 50-mal pro Sekunde. Trotzdem lässt sich ihr ganzer Verlauf mit einer einzigen Formel beschreiben.

## Vom Kreis zur Welle

Stell dir einen Zeiger der Länge 1 vor, der sich wie ein Uhrzeiger dreht, nur gegen den Uhrzeigersinn. Schau nur auf die **Höhe** seiner Spitze:

1. Er zeigt nach rechts: Höhe 0.
2. Er zeigt nach oben: Höhe 1.
3. Er zeigt nach links: wieder 0.
4. Er zeigt nach unten: −1.

Trägt man diese Höhe über dem Drehwinkel auf, entsteht die **Sinuskurve**. Die Höhe beim Winkel $\alpha$ heißt $\sin\alpha$, die waagrechte Lage $\cos\alpha$.

Winkel gibt man dabei im **Bogenmaß** an: als Länge des Wegs auf dem Kreis mit Radius 1. Eine volle Umdrehung ist $2\pi$, eine halbe $\pi$, ein rechter Winkel $\frac{\pi}{2}$.

## Die Kenngrößen

{{< diagram "electronics-theory/ac-networks/sine" >}}

- **Scheitelwert** $\hat{U}$: die größte Höhe der Kurve.
- **Periodendauer** $T$: die Zeit für eine volle Schwingung.
- **Frequenz** $f$: wie viele Schwingungen in eine Sekunde passen, gemessen in Hertz.

Dauert eine Schwingung 20 ms, passen 50 in eine Sekunde:

$$
f = \frac{1}{T}
$$

Der Zeiger dreht je Schwingung um $2\pi$, je Sekunde also um $f$-mal so viel. Das ist die **Kreisfrequenz** $\omega$:

$$
\omega = 2 \pi f
$$

## Die Formel

Nach der Zeit $t$ hat sich der Zeiger um den Winkel $\omega t$ gedreht. Seine Höhe mal dem Scheitelwert ist die Spannung in diesem Augenblick:

$$
u(t) = \hat{U} \cdot \sin(\omega t + \varphi)
$$

$\varphi$ ist der Winkel, bei dem der Zeiger zur Zeit $t = 0$ steht (**Nullphasenwinkel**). Er verschiebt die Kurve nach links oder rechts.

## 230 V oder 325 V?

Die 230 V der Steckdose sind nicht der Scheitelwert, sondern der [Effektivwert]({{< electronics-theory "rms" >}}): die Gleichspannung, die gleich viel heizen würde. Beim Sinus gilt:

$$
\hat{U} = \sqrt{2} \cdot U
$$

## Wellenlänge

Wird eine Schwingung als Funkwelle ausgesendet, legt sie während einer Periode eine Strecke zurück, die **Wellenlänge** $\lambda$. Funkwellen sind mit Lichtgeschwindigkeit unterwegs, $c \approx 3 \cdot 10^8\,\mathrm{m/s}$:

$$
\lambda = \frac{c}{f}
$$

## Jetzt du

**Aufgabe:** $u(t) = 325\,\mathrm{V} \cdot \sin(3 \cdot 10^6\,\mathrm{s^{-1}} \cdot t + \frac{\pi}{4})$. Bestimme $U$, $f$, $T$ und $\varphi$ in Grad.

{{% details title="Lösung" closed="true" %}}
$$
U = \frac{325\,\mathrm{V}}{\sqrt{2}} \approx 230\,\mathrm{V}
$$
$$
f = \frac{\omega}{2\pi} \approx 477\,\mathrm{kHz}
$$
$$
T = \frac{1}{f} \approx 2{,}09\,\mu\mathrm{s}
$$
$$
\varphi = \frac{\pi}{4} = 45°
$$
{{% /details %}}
