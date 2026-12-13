---
title: Passwörter und Fernzugriff
description: Konsole, Telnet und SSH absichern
weight: 2
slug: remote-access
math: false
requires:
  - network-technology/cisco-cli
---

Wer ohne Passwort auf einen Router kommt, kann den ganzen Verkehr umleiten. Jeder Zugang gehört abgesichert.

## Privilegierten Modus und Konsole

```text
R1(config)# enable secret <Passwort>
R1(config)# line console 0
R1(config-line)# password <Passwort>
R1(config-line)# login
R1(config-line)# exec-timeout 5
R1(config)# service password-encryption
```

`enable secret` wird als Hash gespeichert, `enable password` im Klartext. `service password-encryption` verschleiert die übrigen Passwörter, schützt aber nur gegen Mitlesen am Bildschirm. `exec-timeout` meldet nach Untätigkeit ab.

## Telnet

Die virtuellen Zugänge heißen **VTY**.

```text
R1(config)# line vty 0 4
R1(config-line)# password <Passwort>
R1(config-line)# login
```

Telnet überträgt alles im Klartext, auch das Passwort.

## SSH

SSH verschlüsselt die Verbindung. Dafür braucht der Router einen Namen, eine Domain, einen Benutzer und ein Schlüsselpaar:

```text
R1(config)# hostname R1
R1(config)# ip domain-name beispiel.lab
R1(config)# username admin secret <Passwort>
R1(config)# crypto key generate rsa general-keys modulus 2048
R1(config)# ip ssh version 2
R1(config)# line vty 0 4
R1(config-line)# transport input ssh
R1(config-line)# login local
```

`login local` verlangt Benutzername und Passwort, `transport input ssh` sperrt Telnet. Kontrolle mit `show ip ssh` und `show ssh`.

## Nur von bestimmten Rechnern

Mit einer [Zugriffsliste]({{< network-technology "acl" >}}):

```text
R1(config)# access-list 23 permit 10.10.10.0 0.0.0.255
R1(config)# line vty 0 4
R1(config-line)# access-class 23 in
```

## Jetzt du

**Aufgabe:** Warum reicht es nicht, nur das VTY-Passwort zu setzen und Telnet zu verwenden?

{{% details title="Lösung" closed="true" %}}
Das Passwort geht unverschlüsselt über das Netz und kann mitgelesen werden.
{{% /details %}}
