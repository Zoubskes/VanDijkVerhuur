# Datamodel

Twee tabellen: machines en afspraken. De betekenis van elke kolom staat bij de [begrippen](../product/glossary.md).

::: info Status
Dit is het ontwerp. De migraties volgen in fase 6 van de [roadmap](../product/roadmap.md). De constraints zijn vooraf uitgeprobeerd op PostgreSQL 18.
:::

## Tabellen

```mermaid
erDiagram
    machines ||--o{ reservations : "wordt toegezegd in"
    machines {
        bigint id PK
        varchar name
        varchar number UK
        varchar kind
        integer daily_rate_cents
        timestamptz created_at
        timestamptz updated_at
    }
    reservations {
        bigint id PK
        bigint machine_id FK
        varchar company_name
        varchar phone
        date pickup_on
        date return_on
        date blocked_until
        integer daily_rate_cents
        integer total_cents
        date returned_on "mag leeg"
        timestamptz cancelled_at "mag leeg"
        timestamptz created_at
        timestamptz updated_at
    }
```

Een bedrijfskolom mag alleen leeg zijn als dat in het diagram staat. De tabellen van Laravel zelf staan er niet in.

- `daily_rate_cents` staat bewust twee keer. Bij de machine is het de prijs van nu, bij de afspraak de prijs die is afgesproken. [ADR 0005](./decisions/0005-agreed-price-on-reservation.md)
- `kind` bepaalt alleen de tekening: `boom_lift`, `scissor_lift`, `mini_excavator`, `plate_compactor`, `wheel_loader`, `rammer`, `concrete_mixer` of `generator`. In PHP is dit een enum. Er hangt geen bedrijfsregel aan.
- `blocked_until` is te berekenen, maar we slaan hem op. De database heeft hem nodig om overlap te weigeren.
- Status en stand hebben geen kolom. [ADR 0006](./decisions/0006-computed-status.md)
- Er is geen klantentabel. Die is een vervolgstap, zie [scope](../product/vision-and-scope.md#buiten-versie-1).

## Wat de database bewaakt

| Regel | Constraint |
| --- | --- |
| Geen overlap per machine | `reservations_no_overlap`, zie hieronder |
| Machine bestaat en verdwijnt niet zolang er afspraken zijn | Foreign key met `ON DELETE RESTRICT` |
| Uniek machinenummer | `UNIQUE` op `number` |
| Alleen bekende soorten | `CHECK` op `kind` |
| Verplichte tekst is niet leeg | `NOT NULL` en `CHECK (btrim(kolom) <> '')` |
| Bedragen zijn hoger dan nul | `CHECK` op de kolommen in centen |
| Terug op of na ophalen, afgesproken én echt | `CHECK` op `return_on` en `returned_on` |
| Keuring ligt na de terugkomst | `CHECK (blocked_until > COALESCE(returned_on, return_on))` |
| Geen weekend | `CHECK` met `extract(isodow FROM kolom) < 6` op alle dagen |
| Niet afgezegd én teruggekomen | `CHECK (returned_on IS NULL OR cancelled_at IS NULL)` |

De database controleert niet of de keuring precies de *eerstvolgende* werkdag is. Dat doet `Workdays`, met een test.

## Overlap weigeren

```sql
CREATE EXTENSION IF NOT EXISTS btree_gist;

ALTER TABLE reservations ADD CONSTRAINT reservations_no_overlap
EXCLUDE USING gist (
    machine_id WITH =,
    daterange(pickup_on, blocked_until, '[]') WITH &&
) WHERE (cancelled_at IS NULL AND returned_on IS NULL);
```

In gewone taal: twee rijen met dezelfde machine mogen geen dag delen. `'[]'` betekent dat de eerste en de laatste dag meetellen.

De regel geldt niet voor:

- **Afgezegde afspraken**, want die houden niets bezet.
- **Teruggekomen machines.** Anders kunnen we een late terugkomst niet vastleggen als de volgende afspraak al begonnen is.

De keuringsdag na een echte terugkomst, en een machine die te laat is, bewaakt dus **alleen de service**. De controle in de service mag daarom nooit weg. [ADR 0004](./decisions/0004-prevent-double-booking.md)

## Indexen

| Index | Voor |
| --- | --- |
| Hoort bij `reservations_no_overlap` | Lopende afspraken per machine |
| `machine_id, blocked_until` | Botsingen zoeken, ook met teruggekomen machines |
| `pickup_on` | Terreinlijst en volgorde van de afspraken |
