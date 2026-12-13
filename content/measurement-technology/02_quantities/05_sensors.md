---
title: Sensoren
description: Nichtelektrische Größen messbar machen
weight: 5
slug: sensors
math: true
requires:
  - electronics-theory/voltage-divider
---

Ein Lüfter soll anlaufen, wenn es im Gehäuse zu heiß wird. Ein Mikrocontroller spürt aber keine Wärme, er kann nur Spannungen messen. Ein **Sensor** übersetzt Größen wie Temperatur, Licht oder Abstand in etwas Elektrisches.

## Aktiv und passiv

- **Aktive** Sensoren erzeugen selbst eine Spannung, zum Beispiel das Thermoelement.
- **Passive** Sensoren ändern eine Eigenschaft, meist ihren Widerstand, und brauchen eine Versorgung.

| Passiver Sensor | misst | Verhalten |
|---|---|---|
| NTC | Temperatur | Widerstand sinkt, wenn es wärmer wird |
| LDR | Licht | Widerstand sinkt, wenn es heller wird |
| PT100, PT1000 | Temperatur | Widerstand steigt gleichmäßig mit der Temperatur |

Man kann Sensoren auch nach dem Messprinzip oder nach dem Zweck einteilen, etwa „Anwesenheit erkennen“.

## Vom Widerstand zur Spannung

Messen kann der Mikrocontroller nur Spannung. Deshalb setzt man den Sensor mit einem festen Widerstand zu einem [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}) zusammen. Ändert sich der Sensorwiderstand, ändert sich die Spannung dazwischen.

## Empfindlichkeit

Ein **empfindlicher** Sensor macht aus einer kleinen Änderung am Eingang eine große am Ausgang. Ein unempfindlicher braucht eine große Änderung, damit sich am Ausgang wenig tut.

## Das Problem mit der Leitung

Ein PT100 hat bei 0 °C genau 100 Ω, ein PT1000 1000 Ω. Sitzt er weit weg, misst du die Zuleitungen mit. Bei zwei Leitungen mit je 0,5 Ω zeigt das Ohmmeter 1 Ω zu viel. Beim PT100 ist das 1 %, beim PT1000 nur 0,1 %.

Die Lösung ist die **Vierleitermessung**:

{{< diagram "measurement-technology/quantities/four-wire" >}}

1. Über zwei Leitungen fließt ein **bekannter, konstanter Strom** durch den Sensor.
2. Über zwei weitere Leitungen wird die Spannung direkt am Sensor gemessen.
3. Durch diese Messleitungen fließt praktisch kein Strom, also fällt an ihnen auch keine Spannung ab.

Die gemessene Spannung ist deshalb genau die am Sensor:

$$
R = \frac{U}{I}
$$

## Das Thermoelement

Zwei **verschiedene Metalle** werden an einem Ende verbunden. Zwischen den offenen Enden entsteht eine kleine Spannung, beim häufigen Typ K etwa 41 µV je Grad. Sie hängt vom Temperatur**unterschied** zwischen Messstelle und Anschluss ab. Für die Temperatur an der Messstelle muss das Gerät deshalb auch die Temperatur am Anschluss kennen und den Unterschied dazurechnen.

## Schnittstellen

Manche Sensoren liefern nur eine Spannung oder einen Widerstand (analog, eine Richtung). Andere enthalten den Wandler schon und schicken fertige Zahlen an den Mikrocontroller. Dafür gibt es vereinbarte Datenleitungen, über die beide Seiten reden können:

| Schnittstelle | Name |
|---|---|
| I²C | *Inter-Integrated Circuit* |
| SPI | *Serial Peripheral Interface* |
| UART | *Universal Asynchronous Receiver Transmitter* |
| CAN, LIN | Busse im Auto |

## Jetzt du

**Aufgabe:** Durch einen PT1000 fließt 1 mA, gemessen werden 1,1 V. Welchen Widerstand hat er?

{{% details title="Lösung" closed="true" %}}
$$
R = \frac{1{,}1\,\mathrm{V}}{1\,\mathrm{mA}} = 1100\,\Omega
$$
{{% /details %}}
