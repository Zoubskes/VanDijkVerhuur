# ADR 0008 · Eigen kalender en planbord

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

Henk wil bij een bezette machine zien door welke klant en op welke dagen. Het datumveld van de browser uit [ADR 0007](./0007-generic-components-with-tailwind.md) kan geen bezette dagen tonen. Een tabel toont alleen vandaag. Hoe laten we bezetting zien?

## Overwogen opties

- Eigen generieke kalender en tijdlijn, naast het datumveld van de browser
- Een bibliotheek voor kalender en planbord
- Alleen het datumveld, met een melding bij een bezette machine

## Besluit

Eigen componenten: `RangeCalendar` om twee dagen te kiezen en `TimelineBoard` voor balken per rij. Ze staan in `components/ui/` en kennen geen verhuur. De server levert per dag of per balk de betekenis, dus er komt geen bedrijfsregel in React.

De datumvelden van de browser blijven naast de kalender staan. Wie liever typt, gebruikt die.

## Gevolgen

- **Goed:** Henk ziet de vrije dagen vóórdat hij kiest, in plaats van een fout achteraf.
- **Goed:** het planbord vervangt het Excel-overzicht dat hij kent.
- **Nadeel:** dit is het meeste bouwwerk van de interface.
- **Nadeel:** toetsenbordbediening en schermlezers moeten we zelf goed regelen.

## Afweging per optie

### Bibliotheek

Bespaart werk aan slepen, zoomen en grote aantallen. Die functies hebben we niet nodig, en het uiterlijk zouden we bijna helemaal moeten overschrijven.

### Alleen het datumveld

Het snelst te bouwen en volledig bruikbaar. Dit blijft de terugvaloptie als de tijd op is: formulier en controle werken ook zonder kalender.

## Bewaking

De componenten importeren niets uit `features/`. Een featuretest controleert de betekenis per dag die de server levert.

## Herzien wanneer

Henk afspraken wil verslepen, of er honderden machines op het planbord komen.
