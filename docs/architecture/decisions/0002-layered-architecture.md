# ADR 0002 · Gelaagde architectuur

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

Beschikbaarheid en prijs zijn op meerdere momenten nodig: bij het voorbeeld, bij het opslaan en bij een terugkomst. Waar zetten we die regels, zodat ze overal gelijk zijn?

## Overwogen opties

- Controller → Service → Query of Repository → Eloquent
- Eloquent rechtstreeks in controllers
- Regels in de Eloquent-modellen

## Besluit

Controller → Service → Query of Repository → Eloquent, zonder uitzondering voor eenvoudige gevallen. Een vaste regel is makkelijker te volgen dan een oordeel per geval.

- **Lezen en schrijven zijn gescheiden.** Een query leest voor één use case, een repository schrijft en vergrendelt.
- **Een losse regel krijgt een eigen class** zonder database, zoals `RentalPriceCalculator`.
- **Interfaces alleen bij een echte grens.** Die is er in versie 1 niet.

## Gevolgen

- **Goed:** voorbeeld en opslag gebruiken aantoonbaar dezelfde berekening.
- **Goed:** prijs en werkdagen zijn te testen zonder database.
- **Nadeel:** een eenvoudige pagina vraagt meer bestanden.
- **Nadeel:** sommige services geven een leesvraag alleen door.

## Afweging per optie

### Eloquent in controllers

Het snelst te schrijven en gebruikelijk in kleine applicaties. De controle op overlap staat dan al snel op twee plekken, en juist die mag niet uiteenlopen.

### Regels in modellen

Dicht bij de gegevens. Een model kent dan ook transacties en andere afspraken, en wordt snel groot.

## Bewaking

Review aan de hand van de [backendrichtlijnen](../../development/backend-guidelines.md#lagen). Een geautomatiseerde architectuurtest is een vervolgstap.

## Herzien wanneer

De applicatie zoveel onderwerpen krijgt dat een indeling per onderwerp overzichtelijker is dan per laag.
