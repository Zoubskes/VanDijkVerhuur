# Generieke componenten

De hele interface bestaat uit generieke componenten. Een knop, veld of tabel wordt één keer gemaakt en overal hergebruikt. Een wijziging in uiterlijk of toegankelijkheid hoeft dan maar op één plek.

::: info Status
Dit is het ontwerp. De componenten worden gebouwd in fase 5 van de [roadmap](../product/roadmap.md). Het uiterlijk staat bij [Design](../design/index.md).
:::

## De regel

**Een pagina of feature bevat geen losse `<button>`, `<input>`, `<select>`, `<table>` of `<dialog>`, en geen eigen kleuren.** Die staan alleen in `resources/js/components/ui/`. Ontbreekt er iets, breid dan een generieke component uit of maak een nieuwe.

De tekeningen van machines horen bij de feature `machines`, want die kennen de verhuur. Daar mogen wel vaste kleuren in staan.

Pagina's en features mogen Tailwind wel gebruiken om onderdelen te plaatsen, zoals `grid`, `flex` en `gap`.

## Twee soorten

| Soort | Map | Kent de verhuur? | Voorbeeld |
| --- | --- | --- | --- |
| Generiek | `components/ui/` | Nee | `StatusBadge` krijgt `tone` en tekst |
| Feature | `features/<onderwerp>/` | Ja | `MachineStatusBadge` vertaalt `rented` naar "Verhuurd" |

De feature kiest de betekenis, de generieke component bepaalt hoe het eruitziet:

```tsx
const statusPresentation = {
    available: { label: 'Vrij', tone: 'success' },
    rented: { label: 'Verhuurd', tone: 'info' },
    in_inspection: { label: 'In keuring', tone: 'warning' },
} as const;

export function MachineStatusBadge({ status }: MachineStatusBadgeProps) {
    const { label, tone } = statusPresentation[status];

    return <StatusBadge tone={tone}>{label}</StatusBadge>;
}
```

## Catalogus

| Component | Waarvoor | Gebruikt bij |
| --- | --- | --- |
| `Button` | Een actie, met varianten en een bezig-staat | Opslaan, afzeggen |
| `ButtonLink` | Een link die eruitziet als een knop | Nieuwe afspraak |
| `PageHeader` | Gekleurde paginakop met titel | Afspraken, terreinlijst |
| `FormField` | Label, uitleg, veld en fout als één geheel | Elk formulier |
| `TextInput` | Tekst en telefoonnummer | Afspraak maken |
| `SelectInput` | Keuze uit een lijst | Machine kiezen |
| `DateInput` | Een dag kiezen, met het datumveld van de browser | Ophalen, terugbrengen |
| `DataTable` | Rijen en kolommen met lege staat | Machines, afspraken |
| `FilterTabs` | Snel filteren, met het aantal per keuze | Machines, afspraken |
| `RangeCalendar` | Twee dagen kiezen en per dag tonen wat die betekent | Afspraak maken |
| `TimelineBoard` | Rijen met balken over een aantal dagen | Planbord |
| `StatusBadge` | Status met tekst en kleur | Machinestatus |
| `Alert` | Melding op de pagina | Machine bezet, opgeslagen |
| `Dialog` | Venster voor een korte taak of bevestiging | Afzeggen, terugkomst |
| `Pagination` | Bladeren door een lange lijst | Afspraken |
| `EmptyState` | Uitleg als er niets is | Lege terreinlijst |

We bouwen alleen wat een scherm nodig heeft.

## Een generieke tabel

`DataTable` kent geen machines. TypeScript controleert via `Row` dat de kolommen bij de gegevens passen:

```tsx
type Column<Row> = {
    key: string;
    header: string;
    render: (row: Row) => ReactNode;
    align?: 'start' | 'end';
};

type DataTableProps<Row> = {
    caption: string;
    columns: Column<Row>[];
    rows: Row[];
    getRowKey: (row: Row) => string | number;
    emptyState: ReactNode;
};
```

## Eisen aan een generieke component

- Kent geen domeinwoorden, routes of gegevens van de server.
- Heeft een klein, getypeerd props-type. Varianten zijn vaste keuzes zoals `variant="danger"`, geen losse kleuren.
- Krijgt zichtbare tekst via props.
- Werkt met toetsenbord en schermlezer, met zichtbare focus.
- Heeft een summary die zegt wanneer je hem gebruikt.

## Nieuw of uitbreiden?

1. Bestaat er een component met hetzelfde doel? Gebruik die.
2. Mist er een variant die elders ook logisch is? Breid hem uit.
3. Is het een los bedieningselement? Maak een nieuwe generieke component en zet hem in de catalogus.
4. Hoort het gedrag alleen bij de verhuur? Maak een feature-component die generieke componenten combineert.
