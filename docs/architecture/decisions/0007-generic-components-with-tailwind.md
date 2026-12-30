# ADR 0007 · Eigen generieke componenten met Tailwind

**Status** · Geaccepteerd, voor datums aangevuld door [ADR 0008](./0008-own-calendar-and-planning-board.md)

**Datum** · 2026-12-30

## Context en probleem

De schermen delen knoppen, velden, tabellen, vensters en meldingen. Hoe zorgen we dat die overal gelijk zijn en we ze maar één keer maken?

## Overwogen opties

- Eigen generieke componenten met Tailwind
- Mantine
- Tailwind rechtstreeks in elke pagina

## Besluit

Eigen generieke componenten in `resources/js/components/ui/`. Pagina's en features bevatten geen losse bedieningselementen of kleuren. De regels staan bij [Generieke componenten](../../development/components.md).

We gebruiken waar mogelijk wat de browser al biedt: `<input type="date">`, `<select>` en `<dialog>`. Die werken met toetsenbord en op een telefoon.

## Gevolgen

- **Goed:** een wijziging in uiterlijk of toegankelijkheid gebeurt op één plek.
- **Goed:** elke component is klein en volledig uit te leggen.
- **Nadeel:** het datumveld ziet er per browser anders uit en kan geen weekenden uitschakelen. De melding bij het veld vangt dat op.
- **Nadeel:** toegankelijkheid controleren we zelf.

## Afweging per optie

### Mantine

Biedt een datumkiezer en tabellen die direct bruikbaar zijn, en is een goede keuze voor een groot portaal. Voor vier pagina's is het een grote afhankelijkheid met een eigen stijlsysteem naast Tailwind.

### Tailwind in elke pagina

Het snelst voor één scherm. Dezelfde knop bestaat dan al snel in vijf varianten.

## Bewaking

Bij review zoeken we in `pages/` en `features/` naar losse HTML-elementen zoals `<button`, `<input`, `<select`, `<table` en `<dialog`. Er horen geen resultaten te zijn.

## Herzien wanneer

We een kalender nodig hebben die bezette dagen toont, of een doorzoekbare keuzelijst.
