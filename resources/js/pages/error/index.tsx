import { Head } from '@inertiajs/react';
import { ButtonLink } from '@/components/ui/button-link';
import { PageHeader } from '@/components/ui/page-header';
import { index as machinesIndex } from '@/routes/machines';
import { index as reservationsIndex } from '@/routes/reservations';

type ErrorPageProps = {
    isNotFound: boolean;
};

export default function ErrorPage({ isNotFound }: ErrorPageProps) {
    const title = isNotFound ? 'Niet gevonden' : 'Er ging iets mis';

    return (
        <>
            <Head title={title} />
            <PageHeader title={title}>
                <p>
                    {isNotFound
                        ? 'Deze pagina, machine of afspraak bestaat niet.'
                        : 'Er is niets opgeslagen. Probeer het zo nog een keer.'}
                </p>
            </PageHeader>
            <div className="page-width flex flex-wrap gap-3 py-10">
                <ButtonLink href={reservationsIndex()} variant="primary">
                    Naar afspraken
                </ButtonLink>
                <ButtonLink href={machinesIndex()}>Naar machines</ButtonLink>
            </div>
        </>
    );
}
