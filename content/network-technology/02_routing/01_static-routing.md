---
title: Statisches Routing
description: Routingtabelle, Default-Route und der beste Treffer
weight: 1
slug: static-routing
math: false
requires:
  - network-technology/ip-addresses
  - network-technology/cisco-cli
---

Drei Router stehen in einer Reihe. R1 kennt nur die Netze, die direkt an ihm hängen. Ein Paket in das Netz hinter R3 wirft er weg.

{{< diagram "network-technology/routing/router-chain" >}}

## Die Routingtabelle

Jeder Router führt eine Liste: **Welches Netz erreiche ich über welchen nächsten Schritt?** Direkt angeschlossene Netze stehen automatisch darin (`C`, *connected*). Alles andere muss man eintragen (`S`, *static*) oder lernen lassen ([RIP]({{< network-technology "rip" >}}), `R`).

## Eine statische Route

```text
ip route <Zielnetz> <Maske> <nächster Router | Ausgangsinterface>
```

Für R1, damit er das Netz `13.0.0.0` erreicht (R2 hat auf der gemeinsamen Leitung die Adresse `192.168.12.2`):

```text
R1(config)# ip route 13.0.0.0 255.0.0.0 192.168.12.2
```

**Der Rückweg zählt mit:** Die Antwort muss ebenfalls ankommen. Auch R3 und R2 brauchen passende Einträge.

## Default-Route

Ein Router am Rand kann nicht jedes Netz im Internet kennen. Die **Default-Route** `0.0.0.0/0` passt auf alles:

```text
R1(config)# ip route 0.0.0.0 0.0.0.0 193.193.193.1
```

In `show ip route` steht dann *Gateway of last resort*.

## Der beste Treffer

Passen mehrere Einträge, gewinnt der mit dem **längsten Präfix**, also der genaueste. Die Default-Route kommt deshalb nur zum Zug, wenn nichts anderes passt.

## Statisch oder dynamisch

Statisch ist einfach, braucht keine Bandbreite und ist vorhersehbar. Fällt aber eine Leitung aus, ändert sich nichts von selbst. In größeren Netzen übernimmt das ein Routingprotokoll.

## Jetzt du

**Aufgabe:** Ein Router hat Routen zu `10.0.0.0/8` und `10.1.0.0/16` sowie eine Default-Route. Welche nimmt er für `10.1.2.3`?

{{% details title="Lösung" closed="true" %}}
`10.1.0.0/16`, das ist das längste passende Präfix.
{{% /details %}}
