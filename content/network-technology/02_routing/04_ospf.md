---
title: OSPF
description: Routing mit der ganzen Landkarte und Kosten nach Bandbreite
weight: 4
slug: ospf
math: false
requires:
  - network-technology/rip
  - network-technology/acl
---

[RIP]({{< network-technology "rip" >}}) zählt nur Router und wählt auch den Weg über eine lahme Leitung. In großen Netzen braucht es ein Protokoll, das die Leitungen kennt.

## Wer routet wo

Ein Netzbereich unter gemeinsamer Verwaltung heißt **autonomes System** und hat eine weltweit eindeutige Nummer. Darin arbeiten **interne** Protokolle (RIP, OSPF, EIGRP, IS-IS), zwischen autonomen Systemen **externe** (BGP).

## Die Idee von OSPF

**Open Shortest Path First** ist ein *Link-State*-Protokoll: Jeder Router meldet seine Verbindungen an alle im Bereich. So hat jeder die **gleiche Landkarte** und berechnet daraus selbst die kürzesten Wege. RIP kennt dagegen nur, was die Nachbarn erzählen.

- Nachbarn begrüßen sich regelmäßig mit **Hello**-Paketen (Ethernet: alle 10 s, nach 40 s ohne Antwort gilt der Nachbar als weg).
- Gesendet wird bei Änderungen, nicht dauernd die ganze Tabelle.
- Die **Kosten** eines Wegs ergeben sich aus der Bandbreite: schnelle Leitungen sind billig.
- Große Netze teilt man in **Areas**, die Area 0 ist das Rückgrat (*backbone*).

## Einrichten

```text
R1(config)# router ospf 1
R1(config-router)# router-id 1.1.1.1
R1(config-router)# network 192.168.1.0 0.0.0.255 area 0
R1(config-router)# passive-interface g0/0
R1(config-router)# auto-cost reference-bandwidth 10000
```

Nach `network` steht eine [Wildcard-Maske]({{< network-technology "acl" >}}). Die `1` hinter `ospf` ist eine nur lokal gültige Prozessnummer. Mit `auto-cost reference-bandwidth` (in Mbit/s, auf allen Routern gleich) bleiben auch Gigabit-Leitungen unterscheidbar. Eine Default-Route verteilt `default-information originate`.

## Kontrollieren

| Befehl | zeigt |
|---|---|
| `show ip ospf neighbor` | Nachbarn, Zustand `FULL` ist gut |
| `show ip route` | OSPF-Routen mit `O`, in Klammern `[110/Kosten]` |
| `show ip ospf database` | die Landkarte |
| `show ip ospf interface` | Kosten und Timer je Interface |

## Jetzt du

**Aufgabe:** In `show ip route` stehen Routen mit `[120/2]` und `[110/1693]`. Was bedeutet das?

{{% details title="Lösung" closed="true" %}}
Die erste stammt von RIP (Distanz 120, 2 Hops), die zweite von OSPF (Distanz 110, Kosten 1693). Für dasselbe Netz würde der Router OSPF vertrauen.
{{% /details %}}
