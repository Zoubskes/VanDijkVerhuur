# ADR 0005 · Prijs vastleggen bij de afspraak, in centen

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

Dagprijzen gaan elk jaar omhoog, maar een afgesproken prijs moet gelijk blijven. Hoe bewaren we bedragen?

## Overwogen opties

- Dagprijs en totaal kopiëren naar de afspraak
- Alleen de dagprijs kopiëren en het totaal berekenen
- Prijshistorie per machine met een geldigheidsperiode

## Besluit

Dagprijs én totaal kopiëren naar de afspraak, als gehele centen. Het totaal is wat Henk aan de telefoon heeft genoemd. Dat mag ook niet veranderen als we later de rekenregel aanpassen.

## Gevolgen

- **Goed:** een prijsverhoging of nieuwe rekenregel raakt bestaande afspraken niet.
- **Goed:** gehele getallen geven geen afrondingsfouten.
- **Nadeel:** het totaal is afgeleide informatie en staat dubbel. We wijzigen het na opslaan nooit.

## Afweging per optie

### Alleen de dagprijs kopiëren

Minder dubbele gegevens. De telling van dagen is nog een open vraag aan de klant. Verandert die, dan zouden oude bedragen mee veranderen.

### Prijshistorie

Nuttig om prijzen vooraf in te plannen of terug te kijken. Daar vraagt de klant niet om, en je moet nog steeds bepalen welke prijs bij een afspraak hoort.

## Bewaking

Een test verhoogt de dagprijs na het opslaan en controleert dat dagprijs en totaal van de afspraak gelijk blijven.

## Herzien wanneer

Kortingen, btw of meerdere regels per afspraak nodig zijn.
