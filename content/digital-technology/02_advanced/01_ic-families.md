---
title: Logikfamilien
description: TTL, CMOS, BiCMOS und GaAs, und was man beim Aufbau beachten muss
weight: 1
slug: ic-families
math: true
requires:
  - digital-technology/logic-gates
  - electronics-theory/mosfet
  - electronics-theory/capacitor
---

Du steckst ein UND-Gatter auf das Steckbrett und lässt einen Eingang offen. Der Ausgang zappelt, sobald du die Hand in die Nähe hältst. Warum das passiert, hängt davon ab, woraus das Gatter innen gebaut ist.

## Was eine Logikfamilie ist

Ein [Gatter]({{< digital-technology "logic-gates" >}}) ist ein Baustein in einem IC (*integrated circuit*, integrierte Schaltung). Innen besteht es aus Transistoren. ICs, die auf die gleiche Art gebaut sind, bilden eine **Logikfamilie**. Sie vertragen die gleiche Versorgung, verwenden die gleichen Spannungen für 0 und 1 und passen deshalb zusammen.

| Familie | Transistoren | Einsatz |
|---|---|---|
| TTL | [Bipolartransistoren]({{< electronics-theory "bipolar-transistor" >}}) | veraltet, ihre 5-V-Pegel leben weiter |
| CMOS | [MOSFETs]({{< electronics-theory "mosfet" >}}) | der Standard |
| BiCMOS | beides | starke Treiber |
| GaAs-MESFET | Transistoren aus Galliumarsenid | sehr schnelle Spezialschaltungen |

## So funktioniert CMOS

CMOS heißt *complementary MOS*: Es arbeiten immer zwei gegensätzliche Transistoren zusammen. Ein MOSFET ist hier nichts weiter als ein Schalter, der mit einer Spannung betätigt wird. Der einfachste Baustein ist der Inverter (NICHT):

{{< diagram "digital-technology/advanced/cmos-inverter" >}}

- Der obere Transistor (**P-Kanal**) leitet, wenn der Eingang 0 ist.
- Der untere Transistor (**N-Kanal**) leitet, wenn der Eingang 1 ist.

Damit ergibt sich:

1. Eingang 0 V: Oben ist zu, unten offen. Der Ausgang hängt an $V_{DD}$, er ist 1.
2. Eingang $V_{DD}$: Unten ist zu, oben offen. Der Ausgang hängt an Masse, er ist 0.

Wie bei einer Wippe ist immer genau einer von beiden eingeschaltet. **Deshalb fließt im Ruhezustand fast kein Strom von $V_{DD}$ nach Masse.** Ein Gatter braucht in Ruhe nur einige Nanowatt.

## Warum schnelle Schaltungen trotzdem warm werden

Jeder Eingang wirkt wie ein kleiner [Kondensator]({{< electronics-theory "capacitor" >}}) (einige 10 pF). Bei jedem Umschalten muss er geladen oder entladen werden. Je öfter pro Sekunde geschaltet wird, desto mehr Ladung fließt: Die Verlustleistung steigt **linear mit der Frequenz**.

$$
P = C \cdot V_{DD}^2 \cdot f
$$

$C$ ist die umzuladende Kapazität, $f$ die Frequenz. Die Versorgungsspannung zählt quadratisch, deshalb laufen schnelle Chips mit kleiner Spannung.

## Eigenschaften von CMOS

| Eigenschaft | Wert |
|---|---|
| Versorgung | 1,2 V bis 20 V, je nach Baureihe |
| Eingangswiderstand | $10^{12}\,\Omega$ bis $10^{15}\,\Omega$ |
| Eingangsstrom in Ruhe | pA bis nA, steigt mit der Temperatur |
| Umschaltschwelle | etwa $\frac{V_{DD}}{2}$ |
| Störabstand | etwa $0{,}4 \cdot V_{DD}$ |

Aus dem riesigen Eingangswiderstand folgen zwei Regeln:

{{< callout type="warning" >}}
- **Nie einen Eingang offen lassen.** Er nimmt jede Störung auf und stellt sich auf eine zufällige Spannung. Liegt sie nahe der Schwelle, leiten beide Transistoren halb, und es fließen bis zu einige mA.
- **Vor statischer Entladung (ESD) schützen.** Eine Berührung kann das hauchdünne Gate durchschlagen. Die eingebauten Schutzdioden helfen nur begrenzt.
{{< /callout >}}

Bei einer Spannung unter 0 V oder über $V_{DD}$ leiten die Schutzdioden: Der Eingang wird dann niederohmig und kann Schaden nehmen.

## BiCMOS und GaAs

**BiCMOS** verbindet beide Welten: Der Eingang ist in CMOS gebaut (braucht fast keinen Strom), der Ausgang mit Bipolartransistoren (liefert viel Strom). Man findet es in Taktverteilern, Speicheransteuerungen und als Vorstufe für Leistungsschalter.

**GaAs-MESFETs** verwenden Galliumarsenid statt Silizium und arbeiten mit weniger als 1 V. Ihre Verlustleistung ist fast unabhängig von der Frequenz, aber auch in Ruhe vorhanden (rund 10 µW je Gatter). CMOS braucht 1 bis 2 µW je MHz. Erst bei hohen Frequenzen ist GaAs also im Vorteil. Es ist teuer und schwer herzustellen und wird für schnelle Rechenwerke, Cache-Steuerungen und Optoelektronik verwendet.

## Regeln für den Aufbau

1. Familien nicht ohne Pegelanpassung mischen.
2. Nicht die schnellste Familie nehmen, wenn eine langsamere reicht. Schnelle Flanken machen Störungen.
3. Versorgungsleitungen kurz und dick, auf Platinen eine Massefläche.
4. Zu jedem IC einen **Stützkondensator** (typisch 100 nF) direkt an die Versorgungspins. Er ist ein kleiner Vorrat, der den Stromstoß beim Umschalten liefert.

## Jetzt du

**Aufgabe 1:** Ein CMOS-Chip schaltet insgesamt 1 nF bei 3,3 V mit 10 MHz. Wie groß ist die Verlustleistung?

{{% details title="Lösung" closed="true" %}}
$$
P = C \cdot V_{DD}^2 \cdot f = 1\,\mathrm{nF} \cdot (3{,}3\,\mathrm{V})^2 \cdot 10\,\mathrm{MHz} \approx 109\,\mathrm{mW}
$$
{{% /details %}}

**Aufgabe 2:** Bei einem Gatter mit zwei Eingängen wird nur einer gebraucht. Was tust du mit dem anderen?

{{% details title="Lösung" closed="true" %}}
Du legst ihn fest an einen Pegel, der das Ergebnis nicht verändert: bei UND an $V_{DD}$, bei ODER an Masse.
{{% /details %}}
