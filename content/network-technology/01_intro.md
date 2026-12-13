---
title: Intro zur Netzwerktechnik
description: Geräte, Schichtenmodell, MAC- und Portadressen
weight: 1
slug: intro
math: true
---

Du öffnest eine Webseite. Die Anfrage geht durch dein WLAN, durch Kabel, über viele Zwischenstationen zu einem Server, und dort an genau das richtige Programm. Dafür arbeiten mehrere Geräte und Adressen zusammen.

## Die Geräte

| Gerät | arbeitet mit | Aufgabe |
|---|---|---|
| **Host** | allem | Endgerät: PC, Handy, Server |
| **Hub** | Signalen | verstärkt und schickt alles an alle |
| **Switch** | MAC-Adressen | schickt Daten innerhalb eines Netzwerks an den richtigen Anschluss |
| **Router** | IP-Adressen | verbindet verschiedene Netzwerke |

{{< diagram "network-technology/router-networks" "30rem" >}}

Geräte im selben Netzwerk erreichen sich direkt (über Switch oder Hub). In ein anderes Netzwerk geht es **nur über einen Router**.

## Das Schichtenmodell

Die Aufgabe ist in **Schichten** geteilt. Jede erledigt ihren Teil und verlässt sich auf die darunter, wie bei der Post: Du schreibst den Brief, die Post kümmert sich um den Lkw. Das **OSI-Referenzmodell** hat 7 Schichten, das in der Praxis verwendete **TCP/IP-Modell** fasst sie zu 4 zusammen.

| OSI | Schicht | TCP/IP | Einheit | Beispiele |
|---|---|---|---|---|
| 7 | Anwendung | Anwendung | Daten | HTTP, DNS, Proxy |
| 6 | Darstellung | Anwendung | Daten | Datenformate |
| 5 | Sitzung | Anwendung | Daten | Verbindungen steuern |
| 4 | Transport | Transport | Segmente, Datagramme | TCP, UDP |
| 3 | Vermittlung | Internet | Pakete | IP, Router |
| 2 | Sicherung | Netzzugriff | Frames | MAC, Switch |
| 1 | Bitübertragung | Netzzugriff | Bits | Kabel, Stecker, Hub |

## MAC-Adresse (Schicht 2)

Jede Netzwerkschnittstelle hat eine **MAC-Adresse** mit 48 Bit, hexadezimal geschrieben: `00:E2:BC:4A:25:FE`. Die erste Hälfte nennt den Hersteller, die zweite ist eine Seriennummer. `FF:FF:FF:FF:FF:FF` ist der **Broadcast**: an alle im Netzwerk.

## Portadressen (Schicht 4)

Auf einem Rechner laufen viele Programme. Welches die Daten bekommt, sagt der **Port**, eine Zahl von 0 bis 65535. IP-Adresse und Port zusammen nennt man **Socket**.

| Port | Dienst |
|---|---|
| 20, 21 | FTP (Dateien übertragen) |
| 22 | SSH (verschlüsselte Fernwartung) |
| 23 | Telnet (unverschlüsselt) |
| 25 | SMTP (E-Mail senden) |
| 53 | DNS (Namen in IP-Adressen auflösen) |
| 67, 68 | DHCP (Adressen verteilen) |
| 80 / 443 | HTTP / HTTPS |
| 110 / 143 | POP3 / IMAP (E-Mail abholen) |

## TCP und UDP

- **TCP** baut zuerst eine Verbindung auf (*Handshake*), bestätigt den Empfang und schickt Verlorenes nochmals. Zuverlässig, etwas langsamer. Beispiel: Webseiten.
- **UDP** schickt einfach los, ohne Bestätigung. Schnell und schlank. Beispiel: Streaming, wo ein verspätetes Paket ohnehin wertlos wäre.

## Jetzt du

**Aufgabe:** Ein Switch und ein Router: Welcher liest die IP-Adresse, und welchen brauchst du zwischen zwei Netzwerken?

{{% details title="Lösung" closed="true" %}}
Der Router liest die IP-Adresse, und nur er verbindet zwei Netzwerke.
{{% /details %}}
