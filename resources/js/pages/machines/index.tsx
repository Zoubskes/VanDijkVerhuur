import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button-link';
import { EmptyState } from '@/components/ui/empty-state';
import { FilterTabs } from '@/components/ui/filter-tabs';
import { SearchField } from '@/components/ui/search-field';
import {
    machineStatusPresentation,
    machineStatuses,
} from '@/features/machines/machine-status';
import { PlanningBoard } from '@/features/machines/planning-board';
import type { MachineOverview, MachineStatus } from '@/features/machines/types';
import { YardScene } from '@/features/machines/yard-scene';
import { ActionMessages } from '@/features/reservations/action-messages';
import {
    ReservationDialogs,
    type OpenDialog,
} from '@/features/reservations/reservation-dialogs';
import type { Day } from '@/lib/day';
import { index } from '@/routes/machines';

type MachinesIndexProps = {
    overview: MachineOverview;
    filters: { search: string; status: MachineStatus | null; from: Day | null };
};

export default function MachinesIndex({
    overview,
    filters,
}: MachinesIndexProps) {
    const { newReservationId } = usePage().flash;
    const [openDialog, setOpenDialog] = useState<OpenDialog | null>(null);

    const pageUrl = (change: {
        search?: string;
        status?: MachineStatus | null;
        from?: Day | null;
    }) => {
        const { search, status, from } = { ...filters, ...change };

        return index({
            query: {
                zoek: search || undefined,
                status: status ?? undefined,
                vanaf: from ?? undefined,
            },
        });
    };

    const visibleItems = overview.machines.filter(({ machine }) =>
        overview.visibleMachineIds.includes(machine.id),
    );

    return (
        <>
            <Head title="Machines" />
            <YardScene overview={overview} />
            <section
                aria-labelledby="planning-board-title"
                className="page-width grid gap-5 py-[clamp(36px,5vw,64px)]"
            >
                <ActionMessages />
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 id="planning-board-title">Planbord</h2>
                    <div className="flex flex-wrap gap-2">
                        {[
                            {
                                label: 'Week terug',
                                from: overview.previousFrom,
                            },
                            { label: 'Vandaag', from: null },
                            { label: 'Week verder', from: overview.nextFrom },
                        ].map(({ label, from }) => (
                            <ButtonLink
                                key={label}
                                href={pageUrl({ from })}
                                preserveScroll
                                preserveState
                            >
                                {label}
                            </ButtonLink>
                        ))}
                    </div>
                </div>
                <p className="text-muted">
                    Klik op een lege dag om een afspraak te maken, of op een
                    balk om de afspraak te zien.
                </p>
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <FilterTabs
                        label="Filter op status"
                        options={[
                            {
                                label: 'Alle',
                                count: overview.machines.length,
                                href: pageUrl({ status: null }),
                                isCurrent: filters.status === null,
                            },
                            ...machineStatuses.map((status) => ({
                                label: machineStatusPresentation[status].label,
                                count: overview.statusCounts[status] ?? 0,
                                href: pageUrl({ status }),
                                isCurrent: filters.status === status,
                            })),
                        ]}
                    />
                    <div className="w-full sm:w-80">
                        <SearchField
                            label="Zoek op naam of nummer"
                            initialValue={filters.search}
                            onSearch={(search) =>
                                router.visit(pageUrl({ search }), {
                                    preserveState: true,
                                    preserveScroll: true,
                                    replace: true,
                                })
                            }
                        />
                    </div>
                </div>
                {visibleItems.length > 0 ? (
                    <PlanningBoard
                        items={visibleItems}
                        days={overview.days}
                        highlightedReservationId={newReservationId ?? null}
                        onReservationSelect={(reservation) =>
                            setOpenDialog({ type: 'details', reservation })
                        }
                    />
                ) : (
                    <EmptyState
                        title="Geen machines gevonden"
                        action={
                            <ButtonLink
                                href={pageUrl({ search: '', status: null })}
                                preserveScroll
                            >
                                Alles tonen
                            </ButtonLink>
                        }
                    >
                        Er past niets bij deze zoekterm en dit filter.
                    </EmptyState>
                )}
            </section>
            <ReservationDialogs
                openDialog={openDialog}
                onChange={setOpenDialog}
            />
        </>
    );
}
