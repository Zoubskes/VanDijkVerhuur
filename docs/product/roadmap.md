# Roadmap en status

We bouwen in deze volgorde, omdat elke fase de invoer levert voor de volgende. Een fase is af wanneer het bewijs in de laatste kolom er is.

| Fase | Wat | Status | Af wanneer |
| --- | --- | --- | --- |
| 1. Fundament | Visie, bedrijfsregels, begrippen en richtlijnen | Af | De eigenaar akkoord is en de site bouwt |
| 2. Use cases | [Machines, afspraak maken, afspraken bekijken, afzeggen, terugkomst en terreinlijst](../use-cases/index.md) | Ter beoordeling | Elke use case acceptatiecriteria heeft |
| 3. Technische analyse | Lagen, datamodel, classes, flows en ADR's | Gepland | Elke use case op het model past |
| 4. Design | Klikbaar prototype en `DESIGN.md` | Gepland | De eigenaar het ontwerp heeft goedgekeurd |
| 5. Laravel-fundament | Installatie, PostgreSQL, testdatabase en generieke componenten | Gepland | Een lege pagina werkt en alle controles slagen |
| 6. Features | Per use case, van database tot scherm | Gepland | De acceptatiecriteria door tests zijn gedekt |
| 7. Demo | Voorbeelddata en verhaal voor de klant | Gepland | Een dubbele verhuur zichtbaar wordt geweigerd |

De scope en de volgorde bij tijdgebrek staan in [Visie en scope](./vision-and-scope.md).

## Besluiten die in fase 3 een ADR krijgen

| Onderwerp | Voorgenomen keuze |
| --- | --- |
| Applicatie | Laravel, Inertia en React in één applicatie |
| Structuur | Gelaagde architectuur |
| Database | PostgreSQL in elke omgeving |
| Dubbele verhuur | Blokkeren in de service én in de database |
| Prijs | Vastleggen bij de afspraak, in centen |
| Status | Berekenen, niet opslaan |
| Interface | Eigen generieke componenten met Tailwind |
