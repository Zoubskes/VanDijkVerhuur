# Classes en flows

Deze pagina laat zien welke classes elke use case uitvoeren. De lagen staan in [Systeem en lagen](./index.md), de tabellen in het [datamodel](./data-model.md).

## Routes

| Methode en pad | Controller | Service |
| --- | --- | --- |
| `GET /` | `MachineController@index` | `MachineService` |
| `GET /afspraken` | `ReservationController@index` | `ReservationService` |
| `GET /afspraken/nieuw` | `ReservationController@create` | `MachineService` |
| `POST /afspraken` | `ReservationController@store` | `ReservationService` |
| `GET /afspraken/prijs` | `ReservationQuoteController` | `ReservationService` |
| `PUT /afspraken/{id}/afzegging` | `ReservationCancellationController` | `ReservationService` |
| `PUT /afspraken/{id}/terugkomst` | `ReservationReturnController` | `ReservationService` |
| `GET /terrein` | `YardListController` | `YardListService` |

Alle routes geven een Inertia-pagina of een redirect. Alleen `/afspraken/prijs` geeft JSON, omdat Henk op het formulier blijft.

De eerste week van het planbord staat in de URL als `/?vanaf=2027-01-04`. Het formulier gebruikt `/afspraken/nieuw?machine=5&vanaf=2027-01-04`. Kiest Henk een andere machine of bladert hij in de kalender, dan haalt Inertia alleen de prop `calendar` opnieuw op. De invoer blijft staan en er is geen extra JSON-route nodig.

## Regelclasses

Elke bedrijfsregel heeft één class. Geen van deze classes gebruikt de database.

| Class | Beantwoordt | Gebruikt door |
| --- | --- | --- |
| `Workdays` | Is dit een werkdag? Wat is de volgende? Welke liggen er tussen? | Alles met datums |
| `RentalPriceCalculator` | Hoeveel dagen betaalt de klant en wat kost dat? | Prijsvoorbeeld en opslaan |
| `MachineStatusResolver` | Is de machine vrij, verhuurd of in keuring? | Machineoverzicht |
| `ReservationActions` | Mag deze afspraak worden afgezegd of afgevinkt? | Knoppen tonen én de actie controleren |

De prijsafspraak met de klant is nog een aanname. Verandert het antwoord, dan verandert alleen `RentalPriceCalculator`.

## Afspraak maken

```mermaid
classDiagram
    direction LR
    class ReservationController {
        +create() Response
        +store(request) RedirectResponse
    }
    class ReservationQuoteController {
        +__invoke(request) JsonResponse
    }
    class ReservationService {
        +quote(period) ReservationQuoteData
        +reserve(data) ReservationData
    }
    class RentalPriceCalculator {
        +calculate(rate, pickup, return) RentalPriceData
        +paidDays(pickup, return) list
    }
    class Workdays {
        +isWorkday(day) bool
        +next(day) CarbonImmutable
        +between(from, until) list
    }
    class FindConflictingReservationQuery {
        +find(machineId, pickup, blockedUntil, today) ReservationData?
    }
    class ReservationRepository {
        +lockMachine(machineId) MachineData
        +create(data, blockedUntil, price, today) ReservationData
    }
    ReservationController --> ReservationService
    ReservationQuoteController --> ReservationService
    ReservationService --> RentalPriceCalculator
    ReservationService --> Workdays
    ReservationService --> FindConflictingReservationQuery
    ReservationService --> ReservationRepository
    RentalPriceCalculator --> Workdays
```

### Prijs vooraf

```mermaid
sequenceDiagram
    actor Henk
    participant Form as Formulier
    participant Controller as QuoteController
    participant Service as ReservationService

    Henk->>Form: kiest machine en dagen
    Form->>Controller: GET prijs
    Controller->>Service: quote(period)
    Service->>Service: prijs, keuringsdag en botsing bepalen
    Service-->>Controller: ReservationQuoteData
    Controller-->>Form: JSON
    Form-->>Henk: prijs, of klant en dagen die in de weg zitten
```

- Het formulier vraagt pas een prijs als machine en beide dagen zijn ingevuld, via `useHttp` van Inertia.
- Een nieuwe keuze annuleert het vorige verzoek. Het antwoord bevat machine en dagen, en het scherm toont het alleen als die nog kloppen. Zo staat er nooit een oud bedrag bij nieuwe dagen.
- Het antwoord bevat per dag de betekenis: betaald, terug, keuring, dicht of bezet. React kleurt alleen en kent de regels niet.
- Een bezette machine is hier een gewoon antwoord en geen fout.
- Bedrijfsnaam en telefoonnummer gaan niet mee, zodat ze niet in een URL of serverlog komen.

### Opslaan

```mermaid
sequenceDiagram
    participant A as Aanvraag A
    participant B as Aanvraag B
    participant DB as PostgreSQL

    A->>DB: start transactie, vergrendel machine
    B->>DB: start transactie, vergrendel machine
    Note over B: wacht op A
    A->>DB: botsing? nee
    A->>DB: afspraak opslaan en commit
    DB-->>B: machine vrijgegeven
    B->>DB: botsing? ja, met A
    B->>DB: rollback
    Note over B: melding met klant en dagen van A
```

1. Vergrendel de machine met `lockForUpdate()` en lees de dagprijs van dat moment.
2. Zoek een botsing. Dit is een nieuwe query ná de vergrendeling, zodat we de afspraak van een ander ook zien.
3. Botst het, gooi dan `MachineUnavailableException` met klant en dagen.
4. Bereken keuringsdag en prijs, en sla op.

Een **botsing** is een niet-afgezegde afspraak van dezelfde machine waarvoor geldt: `pickup_on` ligt op of vóór de nieuwe `blocked_until`, en zijn laatste bezette dag ligt op of na de nieuwe `pickup_on`. Die laatste dag is `blocked_until`. Voor een machine die te laat is, is het minstens de eerstvolgende werkdag na vandaag.

Weigert de database toch, met foutcode `23P01`, dan vertaalt de repository dat naar dezelfde exception zonder klantgegevens. De gebruiker ziet dan "Deze machine is net vastgelegd. Controleer de dagen."

## Afzeggen en terugkomst

```mermaid
classDiagram
    direction LR
    class ReservationCancellationController {
        +__invoke(id) RedirectResponse
    }
    class ReservationReturnController {
        +__invoke(request, id) RedirectResponse
    }
    class ReservationService {
        +cancel(id) ReservationData
        +registerReturn(id, returnedOn) RegisteredReturnData
    }
    class ReservationActions {
        +canCancel(reservation, today) bool
        +canRegisterReturn(reservation, today) bool
    }
    class ReservationRepository {
        +lockReservation(id, today) ReservationData
        +markCancelled(id, at) void
        +markReturned(id, returnedOn, blockedUntil) void
    }
    class FindAffectedReservationQuery {
        +find(returned, blockedUntil, today) ReservationData?
    }
    ReservationCancellationController --> ReservationService
    ReservationReturnController --> ReservationService
    ReservationService --> ReservationActions
    ReservationService --> ReservationRepository
    ReservationService --> FindAffectedReservationQuery
```

- **Vergrendelen:** `lockReservation` vergrendelt eerst de machine en dan de afspraak. Elke schrijfactie begint dus bij de machine en ze wachten op elkaar in dezelfde volgorde.
- **Opnieuw controleren:** `ReservationActions` beslist na het vergrendelen. Een tweede klik ziet dan dat de afspraak al is afgezegd of terug is, en verandert niets.
- **Terugkomst:** `returned_on` en de nieuwe `blocked_until` worden samen opgeslagen.
- **Waarschuwing:** `FindAffectedReservationQuery` zoekt de eerste volgende afspraak die door de keuring in de knel komt. De service geeft die terug, want het opslaan is wel gelukt.

## Lezen

Elke pagina heeft een eigen leesquery die alleen de nodige velden teruggeeft.

| Pagina | Query | Bijzonderheid |
| --- | --- | --- |
| Terrein en planbord | `GetMachineOptionsQuery`, `GetMachineReservationsQuery`, `GetYardListQuery` | Drie databasequery's, ongeacht het aantal machines: de machines, hun afspraken die nu lopen of in de drie weken vallen, en wat er vandaag weggaat en terugkomt |
| Kalender in het formulier | `GetMachineOccupancyQuery` | Bezette periodes van één machine in vier weken. De service maakt er 28 dagen met een betekenis van |
| Machinekeuze in het formulier | `GetMachineOptionsQuery` | Alleen id, naam, nummer, soort en dagprijs |
| Afspraken | `GetReservationsQuery` | 25 per pagina. Bepaalt de stand in SQL |
| Terreinlijst | `GetYardListQuery`, `GetBlockedPickupsQuery` | De tweede zoekt machines die weg moeten, maar nog weg zijn of in keuring staan |

**Status in PHP, stand in SQL.** Er zijn ongeveer veertig machines, dus de status berekenen en filteren we in PHP. Afspraken groeien elke dag en hebben pagina's. Filteren op stand moet daarom in de database. Per begrip is er één plek met de regel.

**Eén projectie voor afspraken.** Elke query over afspraken begint bij `ReservationProjection`. Daar staat in SQL welke stand een afspraak heeft en tot wanneer hij de machine bezet houdt. Zo gebruiken de botsingscontrole, het planbord en de lijst altijd dezelfde regel.

## Fouten naar het scherm

| Exception | Scherm |
| --- | --- |
| Validatie in Form Request | Fout bij het veld |
| `MachineUnavailableException` | Melding bij de machine, met klant en dagen |
| `ReservationNotCancellableException` | Melding boven de lijst, met de reden |
| `ReturnNotAllowedException` | Melding in het venster, met de reden |
| Afspraak of machine bestaat niet | 404-pagina met een link naar de afspraken |

De vertaling staat op één plek, in `bootstrap/app.php`. De Nederlandse zinnen staan in `ReservationMessages`. Services weten niets van HTTP of schermtekst.

Een melding na een actie gaat mee als flash data van Inertia. Die verschijnt één keer en komt niet terug als iemand op "vorige" klikt.

## Pagina's en componenten

| Pagina | Feature-componenten | Generieke componenten |
| --- | --- | --- |
| `machines/index` | `YardScene`, `PlanningBoard`, `MachineDrawing`, `MachineStatusBadge`, `ReservationDialog` | `TimelineBoard`, `FilterTabs`, `SearchField`, `DescriptionList`, `StatusBadge`, `ButtonLink`, `EmptyState`, `Dialog`, `Alert` |
| `reservations/create` | `ReservationForm`, `ReservationStage`, `MachineDrawing` | `RangeCalendar`, `DescriptionList`, `FormField`, `TextInput`, `SelectInput`, `DateInput`, `Button`, `ButtonLink` |
| `reservations/index` | `ReservationTable`, `MachineDrawing`, `ReservationStateBadge`, `CancelReservationDialog`, `RegisterReturnDialog` | `PageHeader`, `DataTable`, `FilterTabs`, `SearchField`, `DescriptionList`, `StatusBadge`, `EmptyState`, `Pagination`, `Dialog`, `FormField`, `DateInput`, `Alert`, `Button` |
| `yard/index` | `YardSection`, `MachineDrawing` | `Alert`, `StatusBadge`, `EmptyState` |

## Past elke use case?

| Use case | Gegevens | Onderdeel |
| --- | --- | --- |
| [Machines bekijken](../use-cases/view-machines.md) | `machines`, lopende `reservations` | `MachineService`, `MachineStatusResolver` |
| [Afspraak maken](../use-cases/create-reservation.md) | `reservations`, dagprijs van de machine | `ReservationService`, `RentalPriceCalculator` |
| [Afspraken bekijken](../use-cases/view-reservations.md) | `reservations` | `GetReservationsQuery`, `ReservationActions` |
| [Afspraak afzeggen](../use-cases/cancel-reservation.md) | `cancelled_at` | `ReservationService`, `ReservationActions` |
| [Terugkomst vastleggen](../use-cases/register-return.md) | `returned_on`, `blocked_until` | `ReservationService`, `FindAffectedReservationQuery` |
| [Terreinlijst bekijken](../use-cases/view-yard-list.md) | `reservations` van vandaag en te laat | `YardListService` |
