import { Head, router } from '@inertiajs/react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button-link';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterTabs } from '@/components/ui/filter-tabs';
import { PageHeader } from '@/components/ui/page-header';
import { Pagination } from '@/components/ui/pagination';
import { SearchField } from '@/components/ui/search-field';
import { ActionMessages } from '@/features/reservations/action-messages';
import {
    ReservationDialogs,
    type OpenDialog,
} from '@/features/reservations/reservation-dialogs';
import {
    reservationStatePresentation,
    reservationStates,
} from '@/features/reservations/reservation-state';
import { ReservationTable } from '@/features/reservations/reservation-table';
import type {
    ReservationList,
    ReservationState,
} from '@/features/reservations/types';
import { create, index } from '@/routes/reservations';

type ReservationsIndexProps = {
    list: ReservationList;
    filters: { search: string; state: ReservationState | null };
};

export default function ReservationsIndex({
    list,
    filters,
}: ReservationsIndexProps) {
    const [openDialog, setOpenDialog] = useState<OpenDialog | null>(null);
    const { reservations, stateCounts, currentPage, lastPage } = list;
    const totalCount = reservationStates.reduce(
        (total, state) => total + (stateCounts[state] ?? 0),
        0,
    );
    const isFiltered = filters.search !== '' || filters.state !== null;

    // Another search term or filter starts at the first page again.
    const listUrl = (change: {
        search?: string;
        state?: ReservationState | null;
        page?: number;
    }) => {
        const { search, state, page } = { ...filters, page: 1, ...change };

        return index({
            query: {
                zoek: search || undefined,
                stand: state ?? undefined,
                pagina: page > 1 ? page : undefined,
            },
        });
    };

    return (
        <>
            <Head title="Afspraken" />
            <PageHeader title="Afspraken">
                <p>Ook wat is afgezegd, blijft hier staan.</p>
            </PageHeader>
            <div className="page-width grid gap-6 pt-7 pb-16">
                <ActionMessages />
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <FilterTabs
                        label="Filter op stand"
                        options={[
                            {
                                label: 'Alle',
                                count: totalCount,
                                href: listUrl({ state: null }),
                                isCurrent: filters.state === null,
                            },
                            ...reservationStates.map((state) => ({
                                label: reservationStatePresentation[state]
                                    .label,
                                count: stateCounts[state] ?? 0,
                                href: listUrl({ state }),
                                isCurrent: filters.state === state,
                            })),
                        ]}
                    />
                    <div className="w-full sm:w-80">
                        <SearchField
                            label="Zoek op klant, telefoon of machine"
                            initialValue={filters.search}
                            onSearch={(search) =>
                                router.visit(listUrl({ search }), {
                                    preserveState: true,
                                    preserveScroll: true,
                                    replace: true,
                                })
                            }
                        />
                    </div>
                </div>
                <ReservationTable
                    reservations={reservations}
                    onCancel={(reservation) =>
                        setOpenDialog({ type: 'cancel', reservation })
                    }
                    onRegisterReturn={(reservation) =>
                        setOpenDialog({ type: 'return', reservation })
                    }
                    emptyState={
                        isFiltered ? (
                            <EmptyState
                                title="Geen afspraken gevonden"
                                action={
                                    <ButtonLink href={index()}>
                                        Alles tonen
                                    </ButtonLink>
                                }
                            >
                                Er past niets bij deze zoekterm en dit filter.
                            </EmptyState>
                        ) : (
                            <EmptyState
                                title="Nog geen afspraken"
                                action={
                                    <ButtonLink href={create()}>
                                        Nieuwe afspraak
                                    </ButtonLink>
                                }
                            >
                                Zodra je een machine verhuurt, staat de afspraak
                                hier.
                            </EmptyState>
                        )
                    }
                />
                {lastPage > 1 && (
                    <Pagination
                        label="Pagina's met afspraken"
                        summary={`Pagina ${currentPage} van ${lastPage}`}
                        previous={{
                            label: 'Vorige',
                            href:
                                currentPage > 1
                                    ? listUrl({ page: currentPage - 1 })
                                    : null,
                        }}
                        next={{
                            label: 'Volgende',
                            href:
                                currentPage < lastPage
                                    ? listUrl({ page: currentPage + 1 })
                                    : null,
                        }}
                    />
                )}
            </div>
            <ReservationDialogs
                openDialog={openDialog}
                onChange={setOpenDialog}
            />
        </>
    );
}
