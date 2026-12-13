---
title: Die Messkette
description: Der Weg vom Messwert zur Anzeige, am Beispiel des Multimeters
weight: 6
slug: measurement-chain
math: true
requires:
  - measurement-technology/measurement-basics
  - electronics-theory/voltage-divider
  - electronics-theory/operational-amplifier
  - measurement-technology/analog-digital-converter
---

In deinem Multimeter sitzt ein Analog-Digital-Wandler (**ADC**), der zum Beispiel nur 0 bis 3,3 V versteht. Trotzdem kannst du damit 600 V und 10 A messen. Wie?

## Der Weg des Signals

Die Stationen, die ein Messwert bis zur Anzeige durchläuft, heißen zusammen **Messkette**:

Messgröße → **Sensor** → **analoge Aufbereitung** → **ADC** → **Mikrocontroller** → Anzeige

Der [Sensor]({{< measurement-technology "sensors" >}}) macht aus Temperatur, Licht oder Druck ein elektrisches Signal. Misst man Spannung oder Strom, entfällt er. Jede Station bringt eine eigene Abweichung mit, die Kette ist also höchstens so genau wie ihr schwächstes Glied.

Der ADC kann also nur eine kleine Spannung messen, nichts anderes. Alles hängt daran, was **vor** ihm passiert. Die Aufbereitung macht aus der Messgröße eine Spannung, die der ADC verträgt. Der ADC macht daraus eine Zahl. Der Mikrocontroller rechnet sie zurück, zeigt sie an und schaltet den Messbereich um.

## Voltmeter: teilen

Große Spannungen werden mit einem [Spannungsteiler]({{< electronics-theory "voltage-divider" >}}) verkleinert:

{{< diagram "measurement-technology/quantities/meter-divider" >}}

$R_1 + R_2$ ist der Innenwiderstand des Voltmeters, typisch 10 MΩ. Soll bei $U_e = 40\,\mathrm{V}$ am ADC 3,3 V liegen, stellst du den Spannungsteiler um:

$$
R_2 = (R_1 + R_2) \cdot \frac{U_2}{U_e} = 10\,\mathrm{M\Omega} \cdot \frac{3{,}3\,\mathrm{V}}{40\,\mathrm{V}} = 825\,\mathrm{k\Omega}
$$

$$
R_1 = 10\,\mathrm{M\Omega} - 825\,\mathrm{k\Omega} = 9{,}175\,\mathrm{M\Omega}
$$

Für mehrere Messbereiche wird der Teiler umgeschaltet. Meist schaltet man die Widerstände an der Unterseite ($R_2$), weil dort nur eine kleine Spannung anliegt und Transistoren als Schalter reichen.

## Amperemeter: erst Spannung machen, dann verstärken

Ein Strom wird durch einen sehr kleinen Messwiderstand geschickt, den **Shunt**. Die Spannung daran ist winzig und wird verstärkt:

{{< diagram "measurement-technology/quantities/meter-shunt" >}}

Bei $R_S = 10\,\mathrm{m\Omega}$ und höchstens 6 A:

$$
U_S = I \cdot R_S = 6\,\mathrm{A} \cdot 10\,\mathrm{m\Omega} = 60\,\mathrm{mV}
$$

$$
V_U = \frac{U_{ADC}}{U_S} = \frac{3{,}3\,\mathrm{V}}{60\,\mathrm{mV}} = 55
$$

Der Shunt wird warm, hier mit $P = I^2 \cdot R_S = 360\,\mathrm{mW}$. Ein kleinerer Shunt heizt weniger, liefert aber weniger Spannung. Darum hat jeder Strombereich seinen eigenen Shunt und oft eine eigene Buchse.

## Der Zielkonflikt

| | Voltmeter | Amperemeter |
|---|---|---|
| Schaltung wenig beeinflussen | hochohmig | niederohmig |
| Wenig Eigenerwärmung | hochohmig | niederohmig |
| Zu weit getrieben | störanfällig | zu wenig Messspannung |

## Jetzt du

**Aufgabe:** Ein Messbereich reicht bis 20 A, der Shunt hat 3 mΩ, der ADC verträgt 3,3 V. Welche Verstärkung braucht es?

{{% details title="Lösung" closed="true" %}}
$$
U_S = 20\,\mathrm{A} \cdot 3\,\mathrm{m\Omega} = 60\,\mathrm{mV}
$$
$$
V_U = \frac{3{,}3\,\mathrm{V}}{60\,\mathrm{mV}} = 55
$$
{{% /details %}}
