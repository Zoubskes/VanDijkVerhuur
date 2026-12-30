# Systeem en lagen

De planning is één Laravel-applicatie. Laravel bepaalt routes, regels en gegevens. React toont de pagina's. Inertia verbindt die twee. [ADR 0001](./decisions/0001-laravel-inertia-react.md)

De tabellen staan in het [datamodel](./data-model.md), de classes per use case in [Classes en flows](./application-design.md).

## Systeemcontext

```mermaid
flowchart LR
    henk([Henk]) -->|plant en legt vast| app[Verhuurplanning<br/>Laravel, Inertia, React]
    yard([Terrein]) -->|leest de lijst| app
    app -->|leest en schrijft| database[(PostgreSQL)]
```

Er zijn geen externe diensten, geen e-mail en geen queue. Een huurder heeft geen toegang.

## Lagen

```mermaid
flowchart TD
    request[HTTP-verzoek] --> formRequest[Form Request<br/>valideert invoer]
    formRequest --> controller[Controller<br/>vertaalt HTTP]
    controller --> service[Service<br/>use case, regels, transactie]
    service --> rules[Regelclass<br/>één bedrijfsregel]
    service --> query[Query<br/>leest]
    service --> repository[Repository<br/>schrijft en vergrendelt]
    query --> model[Eloquent-model]
    repository --> model
    model --> database[(PostgreSQL)]
```

Wat elke laag wel en niet doet, staat bij de [backendrichtlijnen](../development/backend-guidelines.md#lagen). De redenen staan in [ADR 0002](./decisions/0002-layered-architecture.md).

Een **regelclass** bevat één bedrijfsregel zonder database, zoals de prijs. Hij staat in de map van de service die hem gebruikt en is te testen zonder iets op te starten.

## Mappen

```text
app/
├── Data/<Onderwerp>/
├── Enums/                 Status van een machine, stand van een afspraak
├── Exceptions/            Benoemde weigeringen, zoals een bezette machine
├── Http/
│   ├── Controllers/<Onderwerp>/
│   ├── Messages/          Nederlandse meldingen na een actie
│   └── Requests/<Onderwerp>/
├── Models/
├── Queries/<Onderwerp>/
├── Repositories/<Onderwerp>/
├── Services/<Onderwerp>/  Services en hun regelclasses
├── Rules/                 Validatie die een regelclass gebruikt
└── Support/               Werkdagen en dagen zonder tijd
resources/js/
├── components/ui/         Generieke componenten
├── features/<onderwerp>/  Componenten die de verhuur kennen
├── layouts/
├── lib/                   Datum en geld tonen
└── pages/
tests/
docs/                      Deze documentatie, met eigen package.json
```

De onderwerpen zijn `Machines`, `Reservations` en `Yard`.

## Principes

1. **De server beslist.** Wat de browser toont of verbergt is gebruiksgemak.
2. **Een regel staat op één plek.** Voorbeeld en opslag gebruiken dezelfde code.
3. **De database is het vangnet.** Een fout in de code mag geen dubbele verhuur opleveren.
4. **Eenvoudig.** Een extra laag of abstractie vraagt een concrete reden.
5. **Aantoonbaar.** Elke bedrijfsregel heeft een test.
