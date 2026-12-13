---
title: IP-Adressen
description: Aufbau, Subnetzmaske, Netz- und Broadcastadresse, Klassen und besondere Bereiche
weight: 1
slug: ip-addresses
math: true
requires:
  - network-technology/intro
  - digital-technology/number-systems
  - digital-technology/logic-gates
---

Zwei PCs hängen am selben Switch, einer hat `192.168.1.10`, der andere `192.168.2.10`. Sie erreichen sich nicht. Die Adressen verraten, warum.

## Aufbau

Eine **IPv4-Adresse** hat 32 Bit, also 4 Byte. Man schreibt jedes Byte dezimal, getrennt durch Punkte (*dotted decimal*): `10.48.200.255`. Jede Zahl liegt zwischen 0 und 255.

Die Adresse besteht aus zwei Teilen: Der **Netzteil** sagt, welches Netzwerk, der **Hostteil**, welches Gerät darin. Wie bei einer Telefonnummer mit Vorwahl.

Wo die Grenze liegt, sagt die **Subnetzmaske**: Ihre Einsen markieren den Netzteil. Sie beginnt immer mit Einsen und wechselt höchstens einmal zu Nullen. Kurz schreibt man die Anzahl der Einsen hinter einen Schrägstrich (**CIDR**-Schreibweise): `255.0.0.0` = `/8`, `255.255.255.0` = `/24`.

## Netzadresse berechnen

Man verknüpft Adresse und Maske Bit für Bit mit [UND]({{< digital-technology "logic-gates" >}}). Bei 255 bleibt die Zahl stehen, bei 0 wird sie 0.

{{< diagram "network-technology/ip/network-address" "30rem" >}}

**Nur Geräte mit gleicher Netzadresse erreichen sich direkt.** Die beiden PCs oben liegen in `192.168.1.0` und `192.168.2.0`, dazwischen braucht es einen Router.

## Zwei reservierte Adressen

- Hostteil aus lauter **Nullen**: die **Netzadresse**, sie bezeichnet das Netzwerk selbst.
- Hostteil aus lauter **Einsen**: die **Broadcastadresse**, an alle im Netzwerk.

Die Broadcastadresse ist die Netzadresse **ODER** die invertierte Maske (*Wildcard*). Bleiben für den Hostteil $32 - n$ Bit ($n$ = Präfixlänge), so gibt es

$$
H = 2^{32 - n} - 2
$$

nutzbare Hostadressen.

## Klassen

Früher bestimmten die ersten Bits der Adresse die Maske (**classful**). Heute wird die Maske immer mitangegeben (**classless**). Die Klassen begegnen dir noch bei Geräten und Protokollen:

| Klasse | erste Zahl | beginnt binär | Maske |
|---|---|---|---|
| A | 0 bis 127 | 0 | /8 |
| B | 128 bis 191 | 10 | /16 |
| C | 192 bis 223 | 110 | /24 |
| D | 224 bis 239 | 1110 | Multicast |
| E | 240 bis 255 | 1111 | reserviert |

**Multicast** heißt: an eine Gruppe. Der Sender schickt ein Paket, die Router vervielfältigen es nur dort, wo Mitglieder der Gruppe sind.

## Besondere Adressen

| Bereich | Bedeutung |
|---|---|
| `10.0.0.0/8` | privat |
| `172.16.0.0/12` | privat |
| `192.168.0.0/16` | privat |
| `127.0.0.0/8` | Loopback: das eigene Gerät |
| `169.254.0.0/16` | link-local: selbst vergeben, wenn kein DHCP antwortet |
| `192.0.2.0/24`, `198.51.100.0/24`, `203.0.113.0/24` | für Dokumentation |
| `255.255.255.255` | Broadcast im eigenen Netz |

**Private** Adressen darf jeder verwenden, sie werden im Internet nicht weitergeleitet.

## Jetzt du

**Aufgabe 1:** Netzadresse, Broadcastadresse und Anzahl der Hosts für `172.16.5.130/26`?

{{% details title="Lösung" closed="true" %}}
`/26` ist `255.255.255.192`, die Blöcke im letzten Byte sind 64 groß. 130 liegt im Block ab 128.

Netzadresse `172.16.5.128`, Broadcast `172.16.5.191`.
$$
H = 2^{32 - 26} - 2 = 62
$$
{{% /details %}}

**Aufgabe 2:** Darf `10.1.255.0` mit Maske `/8` an einen PC vergeben werden?

{{% details title="Lösung" closed="true" %}}
Ja. Der Hostteil `1.255.0` besteht weder aus lauter Nullen noch aus lauter Einsen.
{{% /details %}}
