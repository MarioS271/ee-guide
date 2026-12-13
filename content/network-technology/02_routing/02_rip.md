---
title: RIP
description: Router teilen einander ihre Netze mit
weight: 2
slug: rip
math: false
requires:
  - network-technology/static-routing
---

Bei zehn Routern [statische Routen]({{< network-technology "static-routing" >}}) zu pflegen ist mühsam und fehleranfällig. Mit dem **Routing Information Protocol** (RIP) erzählen die Router einander, welche Netze sie kennen.

## So funktioniert es

1. Jeder Router schickt alle **30 Sekunden** seine Routingtabelle an die Nachbarn.
2. Ein Nachbar übernimmt unbekannte Netze und zählt **1 Hop** dazu. Ein Hop ist ein Router auf dem Weg.
3. Bei mehreren Wegen gewinnt der mit den **wenigsten Hops**.
4. Das wiederholt sich, bis alle alles kennen. Die Zeit dafür heißt **Konvergenzzeit**.

Erlaubt sind 0 bis 15 Hops. **16 bedeutet unerreichbar.** RIP ist deshalb nur für kleine Netze geeignet. Die Hop-Zahl sagt außerdem nichts über die Geschwindigkeit einer Leitung.

## Einrichten

{{< diagram "network-technology/routing/router-chain" >}}

Mit `network` gibt man die **direkt angeschlossenen** Netze an, in denen RIP arbeiten soll:

```text
R1(config)# router rip
R1(config-router)# version 2
R1(config-router)# no auto-summary
R1(config-router)# network 11.0.0.0
R1(config-router)# network 192.168.12.0
R1(config-router)# passive-interface FastEthernet0/0
```

**passive-interface:** In Richtung der PCs sitzt kein Router. Der Befehl stoppt das **Senden** der Updates dort. Das Netz wird trotzdem weitergemeldet.

## Version 1 und 2

| | RIPv1 | RIPv2 |
|---|---|---|
| Masken | classful: keine Maske dabei | classless: Maske wird mitgeschickt |
| Updates an | Broadcast `255.255.255.255` | Multicast `224.0.0.9` |

Weil RIPv1 keine Masken überträgt, kann es `11.11.0.0/16` und `11.12.0.0/16` hinter verschiedenen Routern nicht auseinanderhalten. Auch RIPv2 fasst mit **auto-summary** an Klassengrenzen zusammen. `no auto-summary` schaltet das ab.

## Default-Route verteilen

Der Router am Internetzugang hat die Default-Route und gibt sie weiter:

```text
R1(config)# ip route 0.0.0.0 0.0.0.0 2.2.2.2
R1(config)# router rip
R1(config-router)# default-information originate
```

## Kontrollieren

| Befehl | zeigt |
|---|---|
| `show ip route` | gelernte Routen mit `R`, in Klammern `[120/Hops]` |
| `show ip protocols` | Timer, Netze, passive Interfaces |
| `show ip rip database` | alle von RIP bekannten Netze |
| `debug ip rip` | jedes Update live, abschalten mit `no debug all` |

Die **120** ist die *administrative Distanz*: Wie sehr der Router dieser Quelle vertraut (kleiner ist besser, statische Routen haben 1).

## Jetzt du

**Aufgabe:** Ein Netz liegt 3 Router entfernt, über einen anderen Weg 2 Router, der aber eine sehr langsame Leitung enthält. Welchen Weg nimmt RIP?

{{% details title="Lösung" closed="true" %}}
Den mit 2 Hops. RIP zählt nur Router.
{{% /details %}}
