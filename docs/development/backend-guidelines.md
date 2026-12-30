# Backendrichtlijnen

Deze regels gelden voor alle PHP-code. De voorbeelden laten het patroon zien en lopen vooruit op de implementatie.

## Lagen

```mermaid
flowchart TD
    formRequest[Form Request] --> controller[Controller]
    controller --> service[Service]
    service --> query[Query<br/>leest]
    service --> repository[Repository<br/>schrijft]
    query --> model[Eloquent-model]
    repository --> model
```

| Laag | Map | Doet | Doet nooit |
| --- | --- | --- | --- |
| Form Request | `app/Http/Requests/` | Vorm van de invoer valideren en omzetten naar een data-object | Controleren of een machine vrij is |
| Controller | `app/Http/Controllers/` | HTTP vertalen naar een aanroep en terug | Query's, transacties, bedrijfsregels |
| Service | `app/Services/` | Use case uitvoeren, regels toepassen, transactie beheren | HTTP of Inertia kennen |
| Query | `app/Queries/` | Lezen voor één use case | Schrijven, beslissen |
| Repository | `app/Repositories/` | Opslaan, wijzigen en vergrendelen | Beslissen |
| Data | `app/Data/` | Getypeerde gegevens dragen | Gedrag bevatten |
| Support | `app/Support/` | Kleine hulpmiddelen zonder database, zoals werkdagen | Andere lagen kennen |

Een losse bedrijfsregel zonder database krijgt een eigen class naast de service die hem gebruikt. Zie [Classes en flows](../architecture/application-design.md#regelclasses).

## Basis

- Begin elk bestand met `declare(strict_types=1);`. Pint bewaakt dit.
- Geef parameters, properties en returnwaarden een type.
- Maak classes `final`. Laravel-modellen zijn de uitzondering.
- Maak services en data-objecten `readonly`.
- Injecteer afhankelijkheden via de constructor.
- Schrijf namen uit en gebruik de Engelse termen uit de [begrippenlijst](../product/glossary.md).
- Maak alleen een interface bij een echte grens, zoals een externe dienst.

## Naamgeving

| Soort | Vorm | Voorbeeld |
| --- | --- | --- |
| Controller | `<Onderwerp>Controller` | `ReservationController` |
| Form Request | `<Actie><Onderwerp>Request` | `StoreReservationRequest` |
| Service | `<Onderwerp>Service` | `ReservationService` |
| Query | `<Get of Find><UseCase>Query` | `GetMachineOverviewQuery` |
| Repository | `<Onderwerp>Repository` | `ReservationRepository` |
| Data | `<Betekenis>Data` | `CreateReservationData` |

## Controller

```php
final class ReservationController extends Controller
{
    public function store(StoreReservationRequest $request, ReservationService $reservationService): RedirectResponse
    {
        $reservationService->reserve($request->toData());

        return to_route('machines.index')->with('success', 'De afspraak is opgeslagen.');
    }
}
```

## Service

Een service krijgt een data-object en nooit een `Request`.

- `DB::transaction()` is het enige databasegebruik dat in een service is toegestaan.
- Controleren of een machine vrij is en opslaan gebeuren in **dezelfde transactie**, nadat de machine is vergrendeld. Anders kunnen twee aanvragen tegelijk "vrij" zien.
- Prijsvoorbeeld en opslaan gebruiken dezelfde berekening.

## Query

- Eén query-class per use case. Voeg geen vlaggen toe om een tweede scherm te bedienen.
- Selecteer alleen de velden die nodig zijn en geef een data-object terug, geen model.
- Voorkom N+1-query's: haal de status van alle machines niet per machine op.
- Geef lijsten een vaste volgorde, met een unieke kolom als laatste sortering.

## Geld en datums

- Geld is een `int` in centen, nooit een `float`.
- Een dag is een `date` in de database en een `CarbonImmutable` zonder tijd in PHP.
- De tijdzone van de applicatie is `Europe/Amsterdam`. Met UTC klopt "vandaag" 's nachts niet.
- Naar de browser gaat een dag als tekst in de vorm `2027-01-04`.

## Validatie en fouten

| Situatie | Aanpak |
| --- | --- |
| Verplicht veld leeg, ongeldige datum of weekend | Form Request geeft een fout bij het veld |
| Machine is bezet | Service gooit een benoemde exception, de HTTP-rand maakt daar een melding met klant en dagen van |
| De database weigert een overlap | Zelfde soort melding, geen technische foutpagina |
| Er gaat technisch iets mis | Algemene melding, details in de log |

De database bewaakt verplichte velden, relaties en overlap ook zelf. Log nooit bedrijfsnamen of telefoonnummers, wel id's.

## Configuratie en migraties

- Lees `env()` alleen in `config/`. Elke variabele staat met een veilige waarde in `.env.example`.
- Benoem per kolom bewust of `null` mag.
- Leg foreign keys, unieke waarden en nodige indexen vast in het schema.
- Wijzig een migratie niet meer nadat hij op `main` staat. Maak een nieuwe.
