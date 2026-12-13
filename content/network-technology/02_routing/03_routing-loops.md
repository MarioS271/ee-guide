---
title: Routing Loops
description: Wenn Pakete im Kreis laufen, und was dagegen hilft
weight: 3
slug: routing-loops
math: false
requires:
  - network-technology/rip
---

Ein Netz fällt aus, und kurz darauf schicken sich drei Router die Pakete dafür gegenseitig zu, immer im Kreis.

## Wie die Schleife entsteht

{{< diagram "network-technology/routing/router-loop" >}}

Netz A hängt an R1. Alle drei Router sind untereinander verbunden und verwenden [RIP]({{< network-technology "rip" >}}).

1. Die Leitung zu A wird abgesteckt. R1 weiß es.
2. Bevor R1 das weitersagen kann, meldet R2: „A erreiche ich in 1 Hop“ (ein alter Wert).
3. R1 glaubt das und trägt ein: „A über R2, 2 Hops“.
4. R3 lernt von R1: 3 Hops. R2 erfährt es wieder von R3: 4 Hops.
5. So geht es weiter. Die Zahlen steigen, die Pakete kreisen.

Das heißt **count to infinity**. Weil bei RIP 16 als unendlich gilt, endet es dort. Zusätzlich hat jedes IP-Paket eine Lebensdauer (**TTL**), die jeder Router um 1 verringert. Bei 0 wird es verworfen.

## Gegenmaßnahmen

| Verfahren | Regel |
|---|---|
| **Split Horizon** | Eine Route nie dorthin zurückmelden, woher man sie gelernt hat. |
| **Route Poisoning** | Ein ausgefallenes Netz sofort mit 16 Hops melden. |
| **Poison Reverse** | Zurück zur Quelle ausdrücklich „16“ melden, statt zu schweigen. |
| **Triggered Update** | Bei Änderungen sofort senden, nicht erst nach 30 s. |
| **Hold-down** | Nach einem Ausfall eine Zeit lang keine schlechteren Angaben zu diesem Netz annehmen. |

Split Horizon verhindert vor allem Schleifen zwischen zwei Nachbarn. Bei Ringen wie dem Dreieck braucht es die anderen Verfahren dazu.

## Jetzt du

**Aufgabe:** R2 hat Netz A von R1 gelernt. Was meldet R2 an R1 bei Split Horizon, und was bei Poison Reverse?

{{% details title="Lösung" closed="true" %}}
Bei Split Horizon nichts über A, bei Poison Reverse „A: 16 Hops“.
{{% /details %}}
