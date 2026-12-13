---
title: Datenblätter lesen
description: Was der Hersteller über einen Logikbaustein verrät
weight: 3
slug: datasheets
requires:
  - digital-technology/logic-gates
---

Du hältst einen schwarzen Baustein mit 14 Beinchen in der Hand, darauf steht **CD4011**. Was er kann, wo Plus hingehört und was er aushält, steht im **Datenblatt**. Der CD4011 enthält vier [NAND-Gatter]({{< digital-technology "logic-gates" >}}).

Ein Datenblatt hat viele Seiten. Du liest es nicht von vorne bis hinten, sondern suchst gezielt: Wo ist welcher Anschluss, was hält der Baustein aus, was tut er im Normalbetrieb, wie schnell ist er.

## Die Pins zählen

Eine Kerbe oder ein Punkt markiert das obere Ende. Pin 1 liegt links daneben. Von dort zählst du **gegen den Uhrzeigersinn**: links hinunter, rechts wieder hinauf.

Die Versorgung heißt bei diesen Bausteinen:

- **V<sub>DD</sub>**: der Pluspol
- **V<sub>SS</sub>**: Masse (GND)

Welcher Pin welche Aufgabe hat, zeigt die Zeichnung der Pinbelegung im Datenblatt. Rate nie: Gleich aussehende Bausteine sind verschieden belegt.

## Maximum Ratings

Das sind die **Grenzwerte**, zum Beispiel die höchste Spannung oder Temperatur. Solange du darunter bleibst, garantiert der Hersteller, dass nichts kaputtgeht. Es sind keine Werte für den Dauerbetrieb.

## Statische Kennwerte

Unter **Static Electrical Characteristics** (auch DC-Parameter) steht, wie sich der Baustein verhält, wenn sich nichts ändert: etwa der **Ruhestrom** oder die Spannungen, die als 0 und 1 gelten.

## Dynamische Kennwerte

Unter **Dynamic Electrical Characteristics** (auch AC-Parameter) steht, wie schnell er ist:

- die **Schaltzeit**: Wie lange dauert es, bis der Ausgang auf eine Änderung am Eingang reagiert?
- die **maximale Taktfrequenz**

## Jetzt du

**Aufgabe:** Du willst wissen, ob dein Baustein 12 V Versorgung verträgt. Wo schaust du nach?

{{% details title="Lösung" closed="true" %}}
In den **Maximum Ratings** steht, was er höchstens aushält. Für den normalen Betrieb gilt der empfohlene Versorgungsbereich, der darunter liegt.
{{% /details %}}
