import { Head } from '@inertiajs/react';
import { Alert } from '@/components/ui/alert';
import { StatusBadge } from '@/components/ui/status-badge';
import type { Reservation } from '@/features/reservations/types';
import { YardSection } from '@/features/yard/yard-section';
import { formatLongDay, formatShortDay, type Day } from '@/lib/day';

type YardIndexProps = {
    list: {
        today: Day;
        isClosed: boolean;
        pickups: Reservation[];
        returns: Reservation[];
        late: Reservation[];
        notReturnedMachineIds: number[];
        inInspectionMachineIds: number[];
    };
};

export default function YardIndex({ list }: YardIndexProps) {
    const renderPickupNote = ({ machine }: Reservation) => {
        if (list.notReturnedMachineIds.includes(machine.id)) {
            return <StatusBadge tone="danger">Nog niet terug</StatusBadge>;
        }

        return list.inInspectionMachineIds.includes(machine.id) ? (
            <StatusBadge tone="warning">Nog in keuring</StatusBadge>
        ) : null;
    };

    return (
        <div className="min-h-screen bg-deep pb-16 text-white print:bg-white print:text-ink">
            <Head title="Terreinlijst" />
            <div className="page-width grid gap-5 pt-34 md:pt-30 print:pt-0">
                <header className="mb-2">
                    <h1 className="first-letter:uppercase">
                        {formatLongDay(list.today)}
                    </h1>
                    <p className="mt-3 text-lg">
                        Wat gaat er vandaag weg en wat komt er terug.
                    </p>
                </header>
                {list.isClosed && (
                    <Alert tone="neutral" title="Het is weekend">
                        We zijn dicht. Er wordt niets opgehaald of
                        teruggebracht.
                    </Alert>
                )}
                {list.late.length > 0 && (
                    <YardSection
                        title="Te laat"
                        kind="late"
                        reservations={list.late}
                        emptyText="Niets is te laat"
                        renderNote={({ returnOn }) => (
                            <StatusBadge tone="danger">
                                Verwacht {formatShortDay(returnOn)}
                            </StatusBadge>
                        )}
                    />
                )}
                <div className="grid items-start gap-5 lg:grid-cols-2">
                    <YardSection
                        title="Gaat vandaag weg"
                        kind="pickup"
                        reservations={list.pickups}
                        emptyText="Vandaag gaat er niets weg"
                        renderNote={renderPickupNote}
                    />
                    <YardSection
                        title="Komt vandaag terug"
                        kind="return"
                        reservations={list.returns}
                        emptyText="Vandaag komt er niets terug"
                        renderNote={({ returnedOn }) =>
                            returnedOn ? (
                                <StatusBadge tone="success">Terug</StatusBadge>
                            ) : null
                        }
                    />
                </div>
            </div>
        </div>
    );
}
