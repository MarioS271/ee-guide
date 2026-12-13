---
title: VLAN
description: Einen Switch in mehrere getrennte Netze teilen
weight: 4
slug: vlan
math: false
requires:
  - network-technology/subnetting
  - network-technology/cisco-cli
---

Büro und Werkstatt hängen am selben Switch, sollen aber getrennt sein. Zwei Switches zu kaufen ist unnötig: Ein **VLAN** (*virtual LAN*) teilt einen Switch in mehrere unabhängige Netze.

## Idee

Jeder Anschluss wird einem VLAN zugeordnet. Frames und Broadcasts bleiben innerhalb ihres VLANs. Ein VLAN ist damit eine eigene **Broadcast-Domäne** und bekommt ein eigenes IP-Netz.

## Access und Trunk

- **Access-Port:** gehört zu einem VLAN, hier steckt ein Endgerät.
- **Trunk-Port:** transportiert mehrere VLANs über ein Kabel, etwa zwischen zwei Switches. Jeder Frame bekommt ein **Tag** mit der VLAN-Nummer (Standard IEEE 802.1Q).

```text
SW(config)# vlan 10
SW(config-vlan)# name Buero
SW(config)# interface range f0/2-10
SW(config-if-range)# switchport mode access
SW(config-if-range)# switchport access vlan 10
SW(config)# interface g0/1
SW(config-if)# switchport mode trunk
SW(config-if)# switchport trunk allowed vlan 10,20
```

Cisco-Switches können Trunks auch selbst aushandeln (DTP). Aus Sicherheitsgründen legt man den Modus fest und schaltet das mit `switchport nonegotiate` ab.

## Zwischen VLANs routen

Getrennte VLANs sind getrennte Netze, also braucht es einen Router. Mit nur einem Kabel zum Switch-Trunk legt man **Subinterfaces** an (*Router on a stick*):

```text
R1(config)# interface fa0/0.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 192.168.10.254 255.255.255.0
R1(config)# interface fa0/0.20
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 192.168.20.254 255.255.255.0
```

Ein **Layer-3-Switch** kann selbst routen: `ip routing` und je VLAN ein Interface `interface vlan 10` mit IP-Adresse.

Kontrolle: `show vlan`, `show interfaces trunk`.

## Jetzt du

**Aufgabe:** PC A (VLAN 10) und PC B (VLAN 20) stecken im selben Switch, beide mit Adressen aus `192.168.1.0/24`. Erreichen sie sich?

{{% details title="Lösung" closed="true" %}}
Nein. Der Switch trennt die VLANs, und ein Router kann zwischen zwei gleichen Netzadressen nicht vermitteln.
{{% /details %}}
