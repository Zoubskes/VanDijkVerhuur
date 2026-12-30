# Use cases

Een use case beschrijft wat een gebruiker wil bereiken, wat er mis kan gaan en wanneer het af is. De acceptatiecriteria worden later tests.

| Use case | Gebruiker | Doel |
| --- | --- | --- |
| [Machines bekijken](./view-machines.md) | Henk | Weten welke machines vandaag vrij zijn |
| [Afspraak maken](./create-reservation.md) | Henk | Een machine toezeggen terwijl de klant aan de telefoon hangt |
| [Afspraken bekijken](./view-reservations.md) | Henk | Een afspraak terugvinden, ook als die is afgezegd |
| [Afspraak afzeggen](./cancel-reservation.md) | Henk | De machine weer vrijgeven |
| [Terugkomst vastleggen](./register-return.md) | Henk | Vastleggen wanneer de machine echt terug was |
| [Terreinlijst bekijken](./view-yard-list.md) | Medewerker op het terrein | Weten wat er vandaag weggaat en terugkomt |

De regels voor bezetting, prijs en status staan alleen bij de [bedrijfsregels](../product/business-rules.md). De use cases verwijzen daarnaar.

## Samenhang

```mermaid
flowchart LR
    machines[Machines bekijken] --> create[Afspraak maken]
    create --> reservations[Afspraken bekijken]
    reservations --> cancel[Afzeggen]
    reservations --> return[Terugkomst vastleggen]
    create --> yard[Terreinlijst]
    cancel -->|machine vrij| machines
    return -->|in keuring| machines
```

## Geldt voor elke use case

- Mislukt het opslaan, dan ziet de gebruiker een melding en blijft de invoer staan.
- Twee keer klikken voert een actie niet twee keer uit.
- Elke actie is met het toetsenbord uit te voeren.
- Bedrijfsnamen en telefoonnummers komen niet in de log.

De use cases zijn ontworpen en nog niet gebouwd. Zie de [roadmap](../product/roadmap.md).
