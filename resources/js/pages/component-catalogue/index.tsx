import { Head } from '@inertiajs/react';
import { useState, type ReactNode } from 'react';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';
import { DateInput } from '@/components/ui/date-input';
import { FormField } from '@/components/ui/form-field';
import { NavigationBar } from '@/components/ui/navigation-bar';
import { PageHeader } from '@/components/ui/page-header';
import { SelectInput } from '@/components/ui/select-input';
import { StatusBadge } from '@/components/ui/status-badge';
import { TextInput } from '@/components/ui/text-input';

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
