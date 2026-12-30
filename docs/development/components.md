# Generieke componenten

De hele interface bestaat uit generieke componenten. Een knop, veld of tabel wordt één keer gemaakt en overal hergebruikt. Een wijziging in uiterlijk of toegankelijkheid hoeft dan maar op één plek.

::: info Status
Start de applicatie en open `/componenten` om ze te bekijken. Die pagina bestaat alleen lokaal. Het uiterlijk staat bij [Design](../design/index.md).
:::

## De regel

**Een pagina of feature bevat geen losse `<button>`, `<input>`, `<select>`, `<table>` of `<dialog>`, en geen eigen kleuren.** Die staan alleen in `resources/js/components/ui/`. Ontbreekt er iets, breid dan een generieke component uit of maak een nieuwe.

De tekeningen van machines horen bij de feature `machines`, want die kennen de verhuur. Daar mogen wel vaste kleuren in staan. De grote vlakken eromheen, zoals het terrein en de delen van de terreinlijst, gebruiken alleen de kleurtokens uit het [design](../design/index.md).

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
| `NavigationBar` | Merknaam, hoofdmenu en belangrijkste actie | `AppLayout` |
| `Button` | Een actie, met varianten en een bezig-staat | Opslaan, afzeggen |
| `ButtonLink` | Een link die eruitziet als een knop | Nieuwe afspraak |
| `PageHeader` | Gekleurde paginakop met titel | Afspraken, foutpagina |
| `FormField` | Label, uitleg, veld en fout als één geheel | Elk formulier |
| `TextInput` | Tekst en telefoonnummer | Afspraak maken |
| `SearchField` | Zoeken op de server zodra iemand even stopt met typen | Machines, afspraken |
| `SelectInput` | Keuze uit een lijst | Machine kiezen |
| `DateInput` | Een dag kiezen, met het datumveld van de browser | Ophalen, terugbrengen |
| `DataTable` | Rijen en kolommen met lege staat | Machines, afspraken |
| `DescriptionList` | Een paar gegevens over één ding | Venster van een afspraak, prijs |
| `FilterTabs` | Snel filteren met links, zodat het filter in de URL staat. Met het aantal per keuze | Machines, afspraken |
| `RangeCalendar` | Twee dagen kiezen en per dag tonen wat die betekent | Afspraak maken |
| `TimelineBoard` | Rijen met balken over een aantal dagen | Planbord |
| `Legend` | Kleuren uitleggen waar geen ruimte is voor tekst | `RangeCalendar`, `TimelineBoard` |
| `StatusBadge` | Status met tekst en kleur | Machinestatus |
| `Alert` | Melding op de pagina | Machine bezet, opgeslagen |
| `Dialog` | Venster voor een korte taak of bevestiging | Afzeggen, terugkomst |
| `Pagination` | Bladeren door een lange lijst | Afspraken |
| `EmptyState` | Uitleg als er niets is | Lege terreinlijst |

We bouwen alleen wat een scherm nodig heeft.

## Een veld in een formulier

`FormField` koppelt label, uitleg en fout aan het veld en geeft de eigenschappen daarvoor door. Zo kan niemand die koppeling vergeten:

```tsx
<FormField label="Bedrijfsnaam" error={errors.companyName}>
    {(control) => <TextInput {...control} value={companyName} onValueChange={setCompanyName} />}
</FormField>
```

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
    isRowMuted?: (row: Row) => boolean;
};
```

## Kalender en planbord

`RangeCalendar` en `TimelineBoard` weten niet wat een keuring of een klant is. Ze krijgen per dag of balk een toon en een tekst, en plaatsen die alleen. De server bepaalt de betekenis, zie [ADR 0008](../architecture/decisions/0008-own-calendar-and-planning-board.md).

| Verhuur | `RangeCalendar` | `TimelineBoard` |
| --- | --- | --- |
| Betaalde dag | `included` | |
| Terugbrengdag | `boundary` | |
| Keuring | `attention` | `closing` |
| Weekend | `closed` | `isClosed` |
| Bezet door een ander | `unavailable` | |
| Botst met de keuze | `conflict` | |
| Afspraak loopt, gepland, terug of te laat | | `active`, `upcoming`, `finished`, `problem` |

- **Kalender met het toetsenbord:** Tab gaat naar de kalender, pijltjes naar een andere dag, Home en End naar het begin en eind van de week, Enter kiest.
- **Planbord met het toetsenbord:** Tab gaat langs de balken. Klikken op een lege dag kan alleen met de muis, dus een pagina biedt die actie ook ergens anders aan.
- **Overlap:** balken die elkaar raken, komen onder elkaar te staan.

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
