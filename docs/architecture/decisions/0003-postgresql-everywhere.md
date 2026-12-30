# ADR 0003 · PostgreSQL in elke omgeving

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

Welke database gebruiken we lokaal, in tests en in productie? De database moet kunnen helpen om dubbele verhuur te voorkomen.

## Overwogen opties

- PostgreSQL overal
- SQLite lokaal en in tests, PostgreSQL in productie
- MySQL overal

## Besluit

PostgreSQL 18 overal, lokaal en in tests via Docker. PostgreSQL kan met één constraint weigeren dat twee periodes van dezelfde machine overlappen. Tests hebben een eigen database.

## Gevolgen

- **Goed:** de belangrijkste belofte staat ook in de database, niet alleen in de code.
- **Goed:** een test bewijst hetzelfde gedrag als in productie.
- **Nadeel:** Docker moet draaien tijdens ontwikkelen en tijdens de demo.
- **Nadeel:** de extensie `btree_gist` moet beschikbaar zijn bij de hosting.

## Afweging per optie

### SQLite lokaal

Geen installatie nodig. SQLite kent geen exclusion constraint, dus juist de belangrijkste regel zou in tests ontbreken.

### MySQL overal

Ook geschikt voor de rest van de applicatie, maar zonder exclusion constraint. Overlap voorkomen vraagt daar triggers of alleen code.

## Bewaking

Een integratietest slaat een overlap rechtstreeks op en verwacht dat de database weigert. Die test kan alleen op PostgreSQL slagen.

## Herzien wanneer

De gekozen hosting geen PostgreSQL met `btree_gist` biedt.
