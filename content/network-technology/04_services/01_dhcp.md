---
title: DHCP
description: Adressen automatisch verteilen
weight: 1
slug: dhcp
math: false
requires:
  - network-technology/ip-addresses
  - network-technology/cisco-cli
---

In einem Schulgebäude jedem Laptop von Hand IP-Adresse, Maske, Gateway und DNS-Server einzutippen ist aussichtslos. **DHCP** (*Dynamic Host Configuration Protocol*) verteilt das automatisch.

## Ablauf

Der Client hat noch keine Adresse, deshalb beginnt er mit einem **Broadcast**:

1. **Discover:** „Ist hier ein DHCP-Server?“
2. **Offer:** Der Server bietet eine Adresse an.
3. **Request:** Der Client nimmt das Angebot an.
4. **Acknowledge:** Der Server bestätigt, für eine bestimmte Zeit (**Lease**).

Der Server verwendet Port 67, der Client Port 68. Die Vorgänger hießen RARP (lieferte nur die IP) und BOOTP.

## Router als DHCP-Server

```text
R1(config)# ip dhcp excluded-address 192.168.1.1 192.168.1.9
R1(config)# ip dhcp pool LAN1
R1(dhcp-config)# network 192.168.1.0 255.255.255.0
R1(dhcp-config)# default-router 192.168.1.1
R1(dhcp-config)# dns-server 209.165.200.225
R1(dhcp-config)# lease 2
```

Die ausgeschlossenen Adressen bleiben für Router, Server und Drucker mit fester Adresse.

## Relay

Broadcasts enden am Router. Steht der Server in einem anderen Netz, leitet der Router die Anfragen gezielt weiter:

```text
R2(config)# interface g0/0
R2(config-if)# ip helper-address 192.168.2.254
```

## Client und Kontrolle

Ein Router-Interface bezieht seine Adresse mit `ip address dhcp`. Geprüft wird mit `show ip dhcp binding`, `show ip dhcp pool` und `debug ip dhcp server events`.

## Jetzt du

**Aufgabe:** Ein PC hat die Adresse `169.254.17.3`. Was sagt das?

{{% details title="Lösung" closed="true" %}}
Er hat keinen DHCP-Server erreicht und sich selbst eine link-local-Adresse gegeben.
{{% /details %}}
