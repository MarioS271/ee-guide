---
title: Router konfigurieren
description: Zugang, Modi und Grundbefehle von Cisco IOS
weight: 1
slug: cisco-cli
math: false
requires:
  - network-technology/intro
  - network-technology/ip-addresses
---

Ein neuer Router hat keinen Bildschirm und keine Tastatur, und seine Anschlüsse sind abgeschaltet. Man richtet ihn über Textbefehle ein. Das Betriebssystem von Cisco-Geräten heißt **IOS**.

## Zugang

| Weg | Art | Sicherheit |
|---|---|---|
| **Konsole** (CON) | Kabel direkt am Gerät | sehr sicher, man muss davor sitzen |
| AUX | Fernwartung über Modem | sicher |
| **SSH** | über das Netzwerk, verschlüsselt | gut, mit aktueller Version |
| Telnet | über das Netzwerk, **Klartext** | unsicher, Passwörter sind mitlesbar |

Für die Konsole braucht man ein Terminalprogramm (etwa PuTTY) mit **9600 Baud, 8 Datenbits, keine Parität, 1 Stoppbit**. Unter Linux heißt der Anschluss meist `/dev/ttyUSB0`, unter Windows `COM…` (siehe Gerätemanager).

## Die Modi

Was du eingeben darfst, hängt vom Modus ab. Der **Prompt** zeigt, wo du bist.

| Prompt | Modus | erreicht mit |
|---|---|---|
| `Router>` | Benutzer: nur ansehen | Start |
| `Router#` | privilegiert | `enable` |
| `Router(config)#` | globale Konfiguration | `configure terminal` |
| `Router(config-if)#` | ein Interface | `interface …` |
| `Router(config-line)#` | Zugänge und Passwörter | `line console 0`, `line vty 0 4` |
| `Router(config-router)#` | Routingprotokoll | `router rip` |

`exit` geht eine Stufe zurück, `end` direkt zu `Router#`. `?` listet die möglichen Befehle, die Tabulatortaste vervollständigt.

## Ein Interface einrichten

```text
Router> enable
Router# configure terminal
Router(config)# hostname R1
R1(config)# interface FastEthernet0/0
R1(config-if)# ip address 10.0.0.1 255.0.0.0
R1(config-if)# no shutdown
```

Ohne `no shutdown` bleibt das Interface aus. Bei einer seriellen Verbindung gibt die Seite mit dem DCE-Kabelende zusätzlich den Takt vor: `clock rate 128000`.

## Zwei Konfigurationen

- **running-config** (im Arbeitsspeicher): was gerade gilt.
- **startup-config** (im dauerhaften Speicher): was beim nächsten Start geladen wird.

Änderungen wirken sofort, sind aber nach einem Neustart weg, wenn du sie nicht sicherst: `copy running-config startup-config`.

## Nachsehen

| Befehl | zeigt |
|---|---|
| `show running-config` | aktuelle Konfiguration |
| `show ip interface brief` | alle Interfaces mit Adresse und Zustand |
| `show interfaces` | Details je Interface |
| `show ip route` | Routingtabelle |
| `show arp` | IP- und MAC-Zuordnungen |
| `show version` | IOS-Version und Hardware |

Im Konfigurationsmodus stellt man `do` voran: `do show ip route`.

`show ip interface brief` liefert zwei Zustände:

| Status / Protocol | Bedeutung |
|---|---|
| administratively down / down | mit `shutdown` abgeschaltet |
| down / down | kein Signal (Kabel?) |
| up / down | Signal da, Protokoll stimmt nicht (etwa fehlender Takt) |
| up / up | in Ordnung |

## Weitere Befehle

`reload` (neu starten), `erase startup-config` (Konfiguration löschen), `ping`, `traceroute`, `no ip domain-lookup` (Tippfehler werden nicht als Rechnername gesucht), `logging synchronous` (Meldungen zerreißen die Eingabe nicht).

{{< callout type="warning" >}}
Niemals `erase flash` eingeben: Das löscht das Betriebssystem.
{{< /callout >}}

## Fehlersuche

Von unten nach oben: zuerst Kabel und Anschlüsse, dann `show ip interface brief`, Adressen und Masken, zuletzt das Routing.

In der Simulation **Cisco Packet Tracer** lassen sich Netzwerke ohne Hardware üben. Dabei auf das richtige Kabel achten: gerade (1:1) zwischen verschiedenartigen Geräten, gekreuzt (*crossover*) zwischen gleichartigen. Rollover ist das Konsolenkabel.

## Jetzt du

**Aufgabe:** Ein Interface zeigt „administratively down“. Was tippst du?

{{% details title="Lösung" closed="true" %}}
In den Interface-Modus wechseln und `no shutdown` eingeben.
{{% /details %}}
