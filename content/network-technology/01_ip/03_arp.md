---
title: ARP und Gateway
description: Wie aus einer IP-Adresse eine MAC-Adresse wird, und wann ein Router nötig ist
weight: 3
slug: arp
math: true
requires:
  - network-technology/ip-addresses
---

Du kennst die IP-Adresse des Druckers. Der Switch versteht aber nur [MAC-Adressen]({{< network-technology "intro" >}}). Woher bekommt dein PC die passende?

## Zuerst: gleiches Netz oder nicht?

Bevor ein PC sendet, verknüpft er die eigene und die Ziel-IP mit der [Subnetzmaske]({{< network-technology "ip-addresses" >}}).

- **Gleiche Netzadresse:** Er sendet direkt an das Ziel.
- **Verschiedene:** Er sendet an den Router, das **Standard-Gateway**. Dafür braucht er dessen MAC-Adresse.

## ARP

Das **Address Resolution Protocol** fragt im Netzwerk nach. Jeder Rahmen trägt Quell- und Zieladressen (MAC und IP). PC B (`10.0.0.3`) will an PC A (`10.0.0.2`):

1. B schaut in seine **ARP-Tabelle**. Kein Eintrag.
2. **ARP-Request** an alle: „Wer hat `10.0.0.2`?“

   | | MAC | IP |
   |---|---|---|
   | Quelle | BB:BB:BB:BB:BB:BB | 10.0.0.3 |
   | Ziel | FF:FF:FF:FF:FF:FF | 10.0.0.2 |

3. Nur A antwortet, und zwar direkt an B (**Unicast**):

   | | MAC | IP |
   |---|---|---|
   | Quelle | AA:AA:AA:AA:AA:AA | 10.0.0.2 |
   | Ziel | BB:BB:BB:BB:BB:BB | 10.0.0.3 |

4. B trägt das Paar in seine Tabelle ein und schickt die Daten.

Beim nächsten Mal entfällt die Frage. Einträge verfallen nach einiger Zeit.

Über Router hinweg bleiben die **IP-Adressen** von Quelle und Ziel gleich, die **MAC-Adressen** werden in jedem Netzwerk neu gesetzt.

## Testen

| Befehl | Zweck |
|---|---|
| `ping 10.0.0.2` | ist das Ziel erreichbar, und wie lange dauert hin und zurück (*RTT*) |
| `tracert` (Windows), `traceroute` | jede Zwischenstation mit Zeit |
| `ipconfig /all` | eigene Adressen |
| `arp -a` | ARP-Tabelle |
| `netstat` | offene Verbindungen und Ports |
| `netstat -r` | Routingtabelle |

`ping` verwendet **ICMP**, das Protokoll für Status- und Fehlermeldungen.

## Jetzt du

**Aufgabe:** Ein PC mit `192.168.1.5/24` und Gateway `192.168.1.1` sendet an `8.8.8.8`. Wessen MAC-Adresse erfragt er?

{{% details title="Lösung" closed="true" %}}
Die des Gateways `192.168.1.1`, weil das Ziel in einem anderen Netz liegt.
{{% /details %}}
