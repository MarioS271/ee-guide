---
title: NAT und PAT
description: Viele private Adressen über eine öffentliche ins Internet
weight: 2
slug: nat
math: false
requires:
  - network-technology/ip-addresses
  - network-technology/cisco-cli
---

Zu Hause haben alle Geräte [private Adressen]({{< network-technology "ip-addresses" >}}), die im Internet nicht weitergeleitet werden. Trotzdem funktioniert das Surfen, weil der Router die Adressen **übersetzt**.

## NAT

**Network Address Translation** ersetzt beim Hinausgehen die private Quelladresse durch eine öffentliche und bei der Antwort wieder zurück.

| Begriff | Bedeutung |
|---|---|
| inside local | Adresse des inneren Hosts, wie er sie selbst hat |
| inside global | Adresse des inneren Hosts, wie die Außenwelt sie sieht |
| outside global | Adresse des äußeren Servers |

Drei Varianten:

- **statisch:** feste Zuordnung eins zu eins, etwa für einen Server,
- **dynamisch:** aus einem Vorrat öffentlicher Adressen,
- **PAT** (*port address translation*): viele Geräte teilen **eine** Adresse und werden über die Portnummer unterschieden. Das macht jeder Heimrouter.

## Einrichten

```text
R1(config)# interface f0
R1(config-if)# ip nat inside
R1(config)# interface f1
R1(config-if)# ip nat outside

! statisch
R1(config)# ip nat inside source static 10.0.0.19 192.0.2.19

! PAT: alle über die Adresse von f1
R1(config)# access-list 11 permit 10.0.0.0 0.0.255.255
R1(config)# ip nat inside source list 11 interface f1 overload
```

Von außen erreichbar macht man einen Dienst mit einer Portweiterleitung:

```text
R1(config)# ip nat inside source static tcp 10.0.0.3 8080 192.0.2.1 80
```

Kontrolle mit `show ip nat translations` und `show ip nat statistics`.

## Jetzt du

**Aufgabe:** Zwei PCs rufen gleichzeitig denselben Webserver auf und verlassen das Netz mit derselben öffentlichen Adresse. Wie findet die Antwort zum richtigen PC?

{{% details title="Lösung" closed="true" %}}
Über den Port: Der Router gibt jeder Verbindung eine eigene Portnummer und merkt sich die Zuordnung.
{{% /details %}}
