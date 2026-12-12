---
title: Überlagerungsprinzip
description: Schaltungen mit mehreren Quellen berechnen
weight: 6
slug: superposition-principle
math: true
---

Zwei Quellen in einer Schaltung, und beide reden mit. Der Trick: Lass sie **nacheinander** reden und zähle am Ende zusammen.

## Das Rezept

1. Nur **eine** Quelle aktiv lassen. Die anderen ersetzen:
   - eine **Spannungsquelle** durch einen **Draht** (Kurzschluss),
   - eine **Stromquelle** durch eine **Unterbrechung** (Leerlauf).
2. Den gesuchten Strom berechnen.
3. Für jede Quelle wiederholen.
4. Alle Teilströme **mit Vorzeichen** addieren.

## Beispiel

{{< circuit "superposition" >}}

Gegeben sind $U_{q1} = 12\,\mathrm{V}$, $U_{q2} = 15\,\mathrm{V}$, $R_1 = 560\,\Omega$, $R_2 = 1\,\mathrm{k\Omega}$ und $R_3 = 1{,}2\,\mathrm{k\Omega}$. Gesucht ist $I_3$.

**Nur Quelle 1** ($U_{q2}$ wird zum Draht): $R_2$ und $R_3$ sind parallel, davor liegt $R_1$. Mit dem [Stromteiler]({{< electronics-theory "current-divider" >}}) folgt

$$
I_3' \approx 4{,}93\,\mathrm{mA}
$$

**Nur Quelle 2** ($U_{q1}$ wird zum Draht): jetzt sind $R_1$ und $R_3$ parallel, davor liegt $R_2$.

$$
I_3'' \approx 3{,}45\,\mathrm{mA}
$$

**Zusammen:** Beide Teilströme fließen durch $R_3$ nach unten, also werden sie addiert.

$$
I_3 = I_3' + I_3'' \approx 8{,}39\,\mathrm{mA}
$$

Fließt ein Teilstrom gegen die gewählte Pfeilrichtung, zählt er **negativ**.

{{< callout type="info" >}}
Überlagern darfst du Ströme und Spannungen, **nicht aber Leistungen**. Berechne zuerst den gesamten Strom und daraus die Leistung.
{{< /callout >}}
