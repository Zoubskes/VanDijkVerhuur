import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { DataTable } from '@/components/ui/data-table';
import { MachineDrawing } from '@/features/machines/machine-drawing';
import { PhoneLink } from '@/features/reservations/phone-link';
import { ReservationStateBadge } from '@/features/reservations/reservation-state-badge';
import type { Reservation } from '@/features/reservations/types';
import { formatShortDay } from '@/lib/day';
import { formatEuro } from '@/lib/money';
import { cn } from '@/lib/utils';

type ReservationTableProps = {
    reservations: Reservation[];
    emptyState: ReactNode;
    onCancel: (reservation: Reservation) => void;
    onRegisterReturn: (reservation: Reservation) => void;
};

/**
 * Shows only the actions that the server allows today.
 */
export function ReservationTable({
    reservations,
    emptyState,
    onCancel,
    onRegisterReturn,
}: ReservationTableProps) {
    return (
        <DataTable
            caption="Afspraken, nieuwste ophaaldag eerst"
            rows={reservations}
            getRowKey={(reservation) => reservation.id}
            isRowMuted={(reservation) => reservation.state === 'cancelled'}
            emptyState={emptyState}
            columns={[
                {
                    key: 'machine',
                    header: 'Machine',
                    render: ({ machine, state }) => (
                        <div className="grid grid-cols-[74px_minmax(0,1fr)] items-center gap-3.5">
                            <div
                                className={cn(
                                    state === 'cancelled' &&
                                        'opacity-50 grayscale',
                                )}
                            >
                                <MachineDrawing kind={machine.kind} />
                            </div>
                            <TextPair title={machine.name}>
                                {machine.number}
                            </TextPair>
                        </div>
                    ),
                },
                {
                    key: 'customer',
                    header: 'Klant',
                    render: ({ companyName, phone }) => (
                        <TextPair title={companyName}>
                            <PhoneLink phone={phone} />
                        </TextPair>
                    ),
                },
                {
                    key: 'days',
                    header: 'Dagen',
                    render: ({ pickupOn, returnOn, returnedOn }) => (
                        <>
                            {formatShortDay(pickupOn)} t/m{' '}
                            {formatShortDay(returnOn)}
                            {returnedOn && (
                                <p className="text-sm text-muted">
                                    Echt terug op {formatShortDay(returnedOn)}
                                </p>
                            )}
                        </>
                    ),
                },
                {
                    key: 'total',
                    header: 'Totaal',
                    align: 'end',
                    render: ({ totalCents }) => (
                        <span className="font-display text-2xl leading-none font-black whitespace-nowrap">
                            {formatEuro(totalCents)}
                        </span>
                    ),
                },
                {
                    key: 'state',
                    header: 'Stand',
                    render: ({ state }) => (
                        <ReservationStateBadge state={state} />
                    ),
                },
                {
                    key: 'actions',
                    header: 'Actie',
                    align: 'end',
                    render: (reservation) => (
                        <div className="flex flex-wrap gap-1.5 md:justify-end">
                            {reservation.canCancel && (
                                <Button
                                    variant="quiet"
                                    onClick={() => onCancel(reservation)}
                                >
                                    Afzeggen
                                    <span className="sr-only">
                                        , {reservation.companyName}
                                    </span>
                                </Button>
                            )}
                            {reservation.canRegisterReturn && (
                                <Button
                                    onClick={() =>
                                        onRegisterReturn(reservation)
                                    }
                                >
                                    Terug
                                    <span className="sr-only">
                                        , {reservation.companyName}
                                    </span>
                                </Button>
                            )}
                        </div>
                    ),
                },
            ]}
        />
    );
}

function TextPair({ title, children }: { title: string; children: ReactNode }) {
    return (
        <div>
            <p className="font-display text-xl leading-tight font-extrabold wrap-anywhere">
                {title}
            </p>
            <div className="text-sm">{children}</div>
        </div>
    );
}
