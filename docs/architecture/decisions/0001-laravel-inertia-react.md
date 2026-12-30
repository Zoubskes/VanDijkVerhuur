# ADR 0001 · Laravel, Inertia en React in één applicatie

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

De planning heeft formulieren, regels en een database nodig, en een scherm dat direct reageert terwijl een klant aan de telefoon hangt. Hoe verdelen we server en scherm?

## Overwogen opties

- Laravel met Inertia en React
- Laravel als API met een losse React-applicatie
- Laravel met Blade en Livewire

## Besluit

Laravel met Inertia en React in TypeScript. Eén applicatie, één route-overzicht en één plek voor validatie. React geeft herbruikbare, getypeerde componenten.

Alleen het prijsvoorbeeld krijgt een JSON-antwoord, omdat de gebruiker daarvoor op het formulier blijft. Dat is geen begin van een algemene API.

## Gevolgen

- **Goed:** fouten uit een Form Request staan zonder extra code bij het juiste veld.
- **Goed:** één applicatie om te starten en te tonen.
- **Nadeel:** een mobiele app zou later alsnog een API vragen.

## Afweging per optie

### Laravel als API met losse React-applicatie

Sterk als meerdere applicaties dezelfde gegevens gebruiken. Hier is er één scherm. Dan betaal je voor aparte authenticatie, routes en foutafhandeling zonder voordeel.

### Blade en Livewire

Minder JavaScript. Het team kiest voor getypeerde React-componenten die we ook elders kunnen gebruiken.

## Bewaking

Nieuwe routes geven een Inertia-response of een redirect. Een uitzondering staat in [Classes en flows](../application-design.md#routes).

## Herzien wanneer

Een tweede applicatie, zoals een klantportaal of mobiele app, dezelfde gegevens nodig heeft.
