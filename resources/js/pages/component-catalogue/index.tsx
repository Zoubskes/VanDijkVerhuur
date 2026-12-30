import { Head } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { DataTable, type Column } from '@/components/ui/data-table';
import { DateInput } from '@/components/ui/date-input';
import { Dialog } from '@/components/ui/dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterTabs } from '@/components/ui/filter-tabs';
import { FormField } from '@/components/ui/form-field';
import { NavigationBar } from '@/components/ui/navigation-bar';
import { PageHeader } from '@/components/ui/page-header';
import { Pagination } from '@/components/ui/pagination';
import { SelectInput } from '@/components/ui/select-input';
import { StatusBadge } from '@/components/ui/status-badge';
import { TextInput } from '@/components/ui/text-input';
import { RangeCalendarExample } from '@/features/component-catalogue/range-calendar-example';
import { TimelineBoardExample } from '@/features/component-catalogue/timeline-board-example';

type ExampleRow = {
    id: number;
    name: string;
    amount: string;
    isOld: boolean;
};

const exampleRows: ExampleRow[] = [
    { id: 1, name: 'Eerste rij', amount: '€ 120', isOld: false },
    { id: 2, name: 'Tweede rij', amount: '€ 85', isOld: false },
    { id: 3, name: 'Vervallen rij', amount: '€ 40', isOld: true },
];

const exampleColumns: Column<ExampleRow>[] = [
    { key: 'name', header: 'Naam', render: (row) => row.name },
    {
        key: 'state',
        header: 'Stand',
        render: (row) => (
            <StatusBadge tone={row.isOld ? 'neutral' : 'success'}>
                {row.isOld ? 'Vervallen' : 'Actief'}
            </StatusBadge>
        ),
    },
    {
        key: 'amount',
        header: 'Bedrag',
        align: 'end',
        render: (row) => row.amount,
    },
];

type ExampleProps = {
    name: string;
    children: ReactNode;
};

function Example({ name, children }: ExampleProps) {
    return (
        <section className="grid content-start gap-4">
            <h2>{name}</h2>
            {children}
        </section>
    );
}

/**
 * Shows every generic component with made-up content, to review them apart from the rental screens.
 * The route only exists on a local machine.
 */
export default function ComponentCatalogue() {
    const [text, setText] = useState('Ingevulde waarde');
    const [choice, setChoice] = useState('');
    const [day, setDay] = useState('2027-01-04');
    const [isBusy, setIsBusy] = useState(false);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isConfirmed, setIsConfirmed] = useState(false);

    return (
        <>
            <Head title="Componenten" />
            <PageHeader title="Componenten">
                Alle schermen bestaan uit deze bouwstenen. Geen ervan weet iets
                van verhuur.
            </PageHeader>
            <div className="page-width grid gap-14 py-14 lg:grid-cols-2">
                <Example name="Button">
                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="primary">Hoofdactie</Button>
                        <Button>Gewoon</Button>
                        <Button variant="quiet">Rustig</Button>
                        <Button variant="danger">Definitief</Button>
                        <Button disabled>Uitgeschakeld</Button>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button
                            variant="primary"
                            size="large"
                            isBusy={isBusy}
                            onClick={() => setIsBusy(true)}
                        >
                            Klik voor bezig
                        </Button>
                        <ButtonLink href="/">Link als knop</ButtonLink>
                    </div>
                </Example>
                <Example name="StatusBadge">
                    <div className="flex flex-wrap gap-2">
                        <StatusBadge tone="success">Goed</StatusBadge>
                        <StatusBadge tone="info">Bezig</StatusBadge>
                        <StatusBadge tone="warning">Let op</StatusBadge>
                        <StatusBadge tone="danger">Fout</StatusBadge>
                        <StatusBadge tone="neutral">Neutraal</StatusBadge>
                    </div>
                </Example>
                <Example name="FormField">
                    <FormField label="Tekst" hint="Korte uitleg als die helpt.">
                        {(control) => (
                            <TextInput
                                {...control}
                                value={text}
                                onValueChange={setText}
                            />
                        )}
                    </FormField>
                    <FormField label="Keuze">
                        {(control) => (
                            <SelectInput
                                {...control}
                                value={choice}
                                onValueChange={setChoice}
                                placeholder="Maak een keuze"
                                options={[
                                    { value: 'first', label: 'Eerste' },
                                    { value: 'second', label: 'Tweede' },
                                ]}
                            />
                        )}
                    </FormField>
                    <FormField label="Dag">
                        {(control) => (
                            <DateInput
                                {...control}
                                value={day}
                                onValueChange={setDay}
                            />
                        )}
                    </FormField>
                    <FormField
                        label="Met een fout"
                        error={text === '' ? undefined : 'Maak Tekst leeg.'}
                    >
                        {(control) => (
                            <TextInput
                                {...control}
                                value={text}
                                onValueChange={setText}
                            />
                        )}
                    </FormField>
                </Example>
                <Example name="Alert">
                    <Alert tone="success" title="Opgeslagen">
                        Wat er is vastgelegd.
                    </Alert>
                    <Alert tone="warning" title="Let op">
                        Wat er aan de hand is en wat je kunt doen.
                    </Alert>
                    <Alert tone="danger" title="Niet gelukt">
                        Waarom niet, en hoe je verder kunt.
                    </Alert>
                </Example>
                <Example name="DataTable">
                    <DataTable
                        caption="Voorbeeldrijen"
                        columns={exampleColumns}
                        rows={exampleRows}
                        getRowKey={(row) => row.id}
                        isRowMuted={(row) => row.isOld}
                        emptyState={null}
                    />
                    <Pagination
                        label="Voorbeeldpagina's"
                        summary="Pagina 1 van 3"
                        previous={{ label: 'Vorige', href: null }}
                        next={{ label: 'Volgende', href: '?pagina=2' }}
                    />
                </Example>
                <Example name="EmptyState">
                    <DataTable
                        caption="Lege lijst"
                        columns={exampleColumns}
                        rows={[]}
                        getRowKey={(row) => row.id}
                        emptyState={
                            <EmptyState
                                title="Niets gevonden"
                                action={
                                    <ButtonLink href="?">
                                        Alles tonen
                                    </ButtonLink>
                                }
                            >
                                Er past niets bij deze zoekterm.
                            </EmptyState>
                        }
                    />
                </Example>
                <Example name="FilterTabs">
                    <FilterTabs
                        label="Voorbeeldfilter"
                        options={[
                            {
                                label: 'Alle',
                                count: 12,
                                href: '?',
                                isCurrent: true,
                            },
                            {
                                label: 'Eerste',
                                count: 8,
                                href: '?filter=eerste',
                                isCurrent: false,
                            },
                            {
                                label: 'Tweede',
                                count: 4,
                                href: '?filter=tweede',
                                isCurrent: false,
                            },
                        ]}
                    />
                </Example>
                <Example name="Dialog">
                    <div>
                        <Button onClick={() => setIsDialogOpen(true)}>
                            Open venster
                        </Button>
                    </div>
                    {isConfirmed && <Alert tone="success" title="Bevestigd" />}
                    <Dialog
                        isOpen={isDialogOpen}
                        onClose={() => setIsDialogOpen(false)}
                        title="Weet je het zeker?"
                        closeLabel="Sluiten"
                        onSubmit={() => {
                            setIsConfirmed(true);
                            setIsDialogOpen(false);
                        }}
                        actions={
                            <Button variant="danger" type="submit">
                                Definitief
                            </Button>
                        }
                    >
                        <p>
                            Vertel wat er gebeurt en of het terug te draaien is.
                        </p>
                    </Dialog>
                </Example>
                <Example name="RangeCalendar">
                    <RangeCalendarExample />
                </Example>
                <div className="lg:col-span-2">
                    <Example name="TimelineBoard">
                        <TimelineBoardExample />
                    </Example>
                </div>
                <div className="lg:col-span-2">
                    <Example name="NavigationBar">
                        <NavigationBar
                            brand="Merknaam"
                            brandHref="/"
                            label="Voorbeeldmenu"
                            items={[
                                { label: 'Eerste', href: '/', isCurrent: true },
                                {
                                    label: 'Tweede',
                                    href: '/',
                                    isCurrent: false,
                                },
                            ]}
                            action={
                                <ButtonLink href="/" variant="primary">
                                    Hoofdactie
                                </ButtonLink>
                            }
                        />
                    </Example>
                </div>
            </div>
        </>
    );
}
