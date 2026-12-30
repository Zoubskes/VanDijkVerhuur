# ADR 0006 · Status berekenen, niet opslaan

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

Henk wil per machine zien of die vandaag vrij, verhuurd of in keuring is. Slaan we die status op?

## Overwogen opties

- Status berekenen uit de afspraken
- Statuskolom, bijgewerkt bij elke actie en door een nachtelijke taak

## Besluit

Berekenen. De status hangt af van de dag van vandaag. Om middernacht verandert hij zonder dat iemand iets doet, en een opgeslagen status loopt dan achter.

Hetzelfde geldt voor de stand van een afspraak, zoals "Te laat".

## Gevolgen

- **Goed:** de status klopt altijd met de afspraken.
- **Goed:** er is geen geplande taak die kan uitvallen.
- **Nadeel:** het overzicht moet de lopende afspraken meelezen. Met ongeveer veertig machines is dat geen probleem.
- **Nadeel:** filteren op stand gebeurt in SQL, wat een langere query geeft.

## Afweging per optie

### Statuskolom

Eenvoudig te lezen en te filteren. Mist de nachtelijke taak een keer, dan vertelt Henk een klant iets dat niet klopt. Dat is precies het probleem met Excel.

## Bewaking

Tests zetten de datum vast en controleren de status op de ophaaldag, de keuringsdag, de dag erna en bij te laat. De tijdzone is `Europe/Amsterdam`.

## Herzien wanneer

Iemand een status met de hand moet zetten, bijvoorbeeld "defect". Die volgt niet uit een afspraak en vraagt een eigen vastlegging.
