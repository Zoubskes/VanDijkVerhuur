# ADR 0004 · Dubbele verhuur blokkeren in service en database

**Status** · Geaccepteerd

**Datum** · 2026-12-30

## Context en probleem

Er stonden twee klanten voor dezelfde hoogwerker. Dat mag nooit meer. Tegelijk moet Henk bij een bezette machine zien wie hem heeft en wanneer, en moet een machine die te laat terugkomt altijd af te vinken zijn. Waar voorkomen we de overlap?

## Overwogen opties

- Controle in de service met een vergrendelde machine, én een constraint in de database
- Alleen controleren in de service
- Alleen een constraint in de database

## Besluit

Beide. De service geeft de duidelijke melding, de database is het vangnet.

1. De service vergrendelt de rij van de machine, zoekt een botsing en slaat op, in één transactie. Een tweede aanvraag voor dezelfde machine wacht tot de eerste klaar is.
2. Een exclusion constraint weigert overlap tussen afspraken die niet zijn afgezegd en niet terug zijn.

Teruggekomen machines vallen buiten de constraint. Anders zou de database een late terugkomst weigeren zodra de volgende afspraak al begonnen is, terwijl de machine echt terug is.

## Gevolgen

- **Goed:** twee gelijktijdige aanvragen leveren één afspraak op, en de tweede ziet door wie de machine bezet is.
- **Goed:** ook een fout in de code of een handmatige wijziging kan twee geplande afspraken niet laten overlappen.
- **Nadeel:** de regel staat op twee plekken en moet gelijk blijven.
- **Nadeel:** de keuring na een echte terugkomst en een machine die te laat is, bewaakt alleen de service.

## Afweging per optie

### Alleen de service

Werkt zolang elke schrijfactie via de service loopt en eerst vergrendelt. Eén vergeten vergrendeling geeft weer dubbele verhuur, zonder dat iemand het merkt.

### Alleen de database

Waterdicht voor geplande afspraken. Een databasefout vertelt niet netjes welke klant in de weg zit, en de uitzonderingen hierboven passen er niet in.

## Bewaking

Tests voor elke situatie bij [Testen](../../development/testing.md#verplichte-gevallen), waaronder een overlap die de service overslaat. Het samenspel van vergrendeling en constraint is vooraf uitgeprobeerd op PostgreSQL 18 met twee gelijktijdige aanvragen.

## Herzien wanneer

Van één soort machine meerdere uitwisselbare exemplaren worden verhuurd. Dan telt een aantal in plaats van één machine.
