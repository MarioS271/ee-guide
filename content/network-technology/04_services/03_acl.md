---
title: Zugriffslisten
description: Mit ACLs festlegen, welche Pakete ein Router durchlässt
weight: 3
slug: acl
math: false
requires:
  - network-technology/subnetting
  - network-technology/cisco-cli
---

Die Gäste im WLAN sollen ins Internet, aber nicht an den Server. Eine **ACL** (*access control list*) sagt dem Router, welche Pakete er durchlässt.

## Regeln

Eine ACL ist eine Liste aus `permit`- und `deny`-Zeilen. Der Router prüft **von oben nach unten**, der erste Treffer entscheidet. Passt keine Zeile, wird das Paket verworfen. Spezielle Regeln gehören deshalb vor allgemeine.

## Wildcard-Maske

Statt der Subnetzmaske steht die **invertierte** Maske: 0 heißt „muss passen“, 1 heißt „egal“. Für `/24` ist das `0.0.0.255`. `host 10.0.0.1` steht für `10.0.0.1 0.0.0.0`, `any` für jede Adresse.

## Standard und Extended

| Art | Nummern | prüft |
|---|---|---|
| Standard | 1 bis 99 | nur die Quell-IP |
| Extended | 100 bis 199 | Quelle, Ziel, Protokoll, Port |

```text
R1(config)# access-list 1 permit 192.168.10.0 0.0.0.255

R1(config)# access-list 100 deny ip 192.168.20.0 0.0.0.255 host 10.2.2.1
R1(config)# access-list 100 permit ip any any
```

Statt Nummern gehen auch Namen: `ip access-list extended GAESTE`.

## Anwenden

Eine ACL wirkt erst, wenn sie an einem Interface in einer Richtung hängt:

```text
R1(config)# interface g0/1
R1(config-if)# ip access-group 100 in
```

Faustregel: Extended-ACLs nahe an der **Quelle**, Standard-ACLs nahe am **Ziel** (sie kennen nur die Quelle und würden sonst zu viel sperren). Kontrolle mit `show access-lists`.

## Jetzt du

**Aufgabe:** Eine ACL enthält nur `deny host 10.0.0.5`. Was passiert mit den Paketen anderer Rechner?

{{% details title="Lösung" closed="true" %}}
Sie werden auch verworfen, weil am Ende immer unsichtbar „alles verbieten“ steht. Es fehlt ein `permit any`.
{{% /details %}}
