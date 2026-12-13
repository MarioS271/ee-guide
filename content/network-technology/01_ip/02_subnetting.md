---
title: Subnetting und Zusammenfassen
description: Netze teilen (VLSM) und zu größeren zusammenfassen (Supernetting)
weight: 2
slug: subnetting
math: true
requires:
  - network-technology/ip-addresses
---

Du hast `192.168.1.0/24` und willst daraus getrennte Netze für Werkstatt, Büro und Gäste machen. Umgekehrt soll ein Router viele kleine Netze mit nur einem Eintrag beschreiben. Beides geht über die Länge der Maske.

## Teilen: Subnetting

Jedes Bit, das du dem Netzteil **dazugibst**, halbiert das Netz.

| Präfix | Maske | Adressen je Netz | Netze aus einem /24 |
|---|---|---|---|
| /24 | 255.255.255.0 | 256 | 1 |
| /25 | 255.255.255.128 | 128 | 2 |
| /26 | 255.255.255.192 | 64 | 4 |
| /27 | 255.255.255.224 | 32 | 8 |
| /28 | 255.255.255.240 | 16 | 16 |

Aus `192.168.1.0/24` werden mit `/26`: `.0`, `.64`, `.128` und `.192`. Verschieden große Teile nebeneinander nennt man **VLSM** (*variable length subnet mask*).

## Zusammenfassen: Supernetting

Zwei Netze mit Präfix $/n$ lassen sich zu einem mit $/(n-1)$ zusammenfassen, wenn

1. sie **gleich groß** sind,
2. sie **direkt aneinander** liegen und
3. die kleinere Netzadresse auch mit dem neuen Präfix eine Netzadresse ist.

`200.1.1.0/26` und `200.1.1.64/26` ergeben `200.1.1.0/25`.

`200.1.2.64/26` und `200.1.2.128/26` liegen zwar nebeneinander, lassen sich aber **nicht** zusammenfassen: `200.1.2.64` ist mit `/25` keine Netzadresse.

Warum? Binär sieht man es im letzten Byte. Der Strich trennt die zwei Bit, die bei `/26` zum Netzteil gehören, vom Hostteil; grau ist das erste davon, das auch bei `/25` noch zum Netzteil gehört:

{{< diagram "network-technology/ip/supernetting" >}}

Ist die Maske kürzer als die der Klasse (etwa `/23` bei Klasse C), heißt das **Supernetz**.

## Jetzt du

**Aufgabe 1:** Fasse `192.168.4.0/24` bis `192.168.7.0/24` zusammen.

{{% details title="Lösung" closed="true" %}}
Vier gleich große Netze, 4 ist durch 4 teilbar: `192.168.4.0/22`.
{{% /details %}}

**Aufgabe 2:** Ein Netz braucht 50 Hosts. Welches Präfix reicht?

{{% details title="Lösung" closed="true" %}}
`/26`, denn
$$
H = 2^{32 - 26} - 2 = 62 \geq 50
$$
{{% /details %}}
