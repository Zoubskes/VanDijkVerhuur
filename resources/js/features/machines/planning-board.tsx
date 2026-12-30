import { router } from '@inertiajs/react';
import {
    TimelineBoard,
    type TimelineBar,
    type TimelineTone,
} from '@/components/ui/timeline-board';
import { MachineDrawing } from '@/features/machines/machine-drawing';
import { MachineStatusBadge } from '@/features/machines/machine-status-badge';
import type { BoardDay, MachineOverviewItem } from '@/features/machines/types';
import { reservationStatePresentation } from '@/features/reservations/reservation-state';
import type {
    Reservation,
    ReservationState,
} from '@/features/reservations/types';
import { formatShortDay } from '@/lib/day';
import { formatEuro } from '@/lib/money';
import { create as createReservation } from '@/routes/reservations';

type PlanningBoardProps = {
    items: MachineOverviewItem[];
    days: BoardDay[];
    highlightedReservationId: number | null;
    onReservationSelect: (reservation: Reservation) => void;
};

const barTones: Record<ReservationState, TimelineTone> = {
    planned: 'upcoming',
    running: 'active',
    late: 'problem',
    returned: 'finished',
    // The server leaves cancelled reservations out.
    cancelled: 'finished',
};

function toBar(
    reservation: Reservation,
    highlightedReservationId: number | null,
): TimelineBar {
    const {
        id,
        companyName,
        pickupOn,
        returnOn,
        returnedOn,
        inspectionOn,
        state,
    } = reservation;

    return {
        id,
        start: pickupOn,
        end: reservation.barEndsOn,
        label: state === 'late' ? `${companyName}, te laat` : companyName,
        description: [
            companyName,
            `${formatShortDay(pickupOn)} tot en met ${formatShortDay(returnedOn ?? returnOn)}`,
            reservationStatePresentation[state].label,
            inspectionOn && `keuring ${formatShortDay(inspectionOn)}`,
        ]
            .filter(Boolean)
            .join(', '),
        tone: barTones[state],
        closing: inspectionOn ? { start: inspectionOn, label: 'K' } : null,
        isHighlighted: id === highlightedReservationId,
    };
}

/**
 * Three weeks of rentals per machine. An empty day starts a new reservation with the mouse. With a
 * keyboard the same is possible from the yard above it.
 */
export function PlanningBoard({
    items,
    days,
    highlightedReservationId,
    onReservationSelect,
}: PlanningBoardProps) {
    return (
        <TimelineBoard
            label="Planbord van drie weken"
            days={days}
            rows={items}
            getRowKey={(item) => item.machine.id}
            renderRowHeader={(item) => <MachineSummary item={item} />}
            getBars={(item) =>
                item.reservations.map((reservation) =>
                    toBar(reservation, highlightedReservationId),
                )
            }
            onBarSelect={(bar) => {
                const selected = items
                    .flatMap((item) => item.reservations)
                    .find((reservation) => reservation.id === bar.id);

                if (selected) {
                    onReservationSelect(selected);
                }
            }}
            onDaySelect={(item, day) =>
                router.visit(
                    createReservation({
                        query: { machine: item.machine.id, ophaaldag: day },
                    }),
                )
            }
            isDaySelectable={(day) =>
                days.some(
                    (boardDay) =>
                        boardDay.date === day.date && boardDay.isSelectable,
                )
            }
            legend={[
                { tone: 'active', label: 'Verhuurd' },
                { tone: 'upcoming', label: 'Gepland' },
                { tone: 'finished', label: 'Terug' },
                { tone: 'problem', label: 'Te laat' },
                { tone: 'closing', label: 'K, keuring' },
            ]}
        />
    );
}

function MachineSummary({
    item: { machine, status },
}: {
    item: MachineOverviewItem;
}) {
    return (
        <div className="grid items-center gap-3 md:grid-cols-[66px_minmax(0,1fr)]">
            <div className="max-md:hidden">
                <MachineDrawing kind={machine.kind} />
            </div>
            <div className="grid justify-items-start gap-0.5">
                <p className="font-display text-xl leading-none font-extrabold">
                    {machine.name}
                </p>
                <p className="text-sm text-muted">
                    {machine.number}, {formatEuro(machine.dailyRateCents)} per
                    dag
                </p>
                <MachineStatusBadge status={status} />
            </div>
        </div>
    );
}
