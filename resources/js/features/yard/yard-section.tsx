import type { ReactNode } from 'react';
import { EmptyState } from '@/components/ui/empty-state';
import { MachineDrawing } from '@/features/machines/machine-drawing';
import { PhoneLink } from '@/features/reservations/phone-link';
import type { Reservation } from '@/features/reservations/types';
import { cn } from '@/lib/utils';

type YardSectionProps = {
    title: string;
    kind: 'pickup' | 'return' | 'late';
    reservations: Reservation[];
    emptyText: string;
    renderNote: (reservation: Reservation) => ReactNode;
};

const kindClasses: Record<YardSectionProps['kind'], string> = {
    pickup: 'bg-yellow',
    return: 'bg-sky',
    late: 'bg-danger-surface',
};

/**
 * One part of the yard list. The numbers are large, because someone reads them while walking outside.
 */
export function YardSection({
    title,
    kind,
    reservations,
    emptyText,
    renderNote,
}: YardSectionProps) {
    return (
        <section
            className={cn(
                'rounded-dialog px-3.5 py-4.5 text-ink md:p-6 print:border print:bg-white',
                kindClasses[kind],
            )}
        >
            <h2 className="mb-4 flex justify-between gap-3">
                {title}
                <span>{reservations.length}</span>
            </h2>
            {reservations.length === 0 ? (
                <EmptyState title={emptyText} />
            ) : (
                <ul className="grid gap-2.5">
                    {reservations.map((reservation) => (
                        <li
                            key={reservation.id}
                            className="grid grid-cols-[78px_minmax(0,1fr)] items-center gap-3 rounded-bar bg-white p-3 md:grid-cols-[104px_minmax(0,1fr)] md:gap-4.5 print:break-inside-avoid"
                        >
                            <MachineDrawing kind={reservation.machine.kind} />
                            <div className="grid justify-items-start">
                                <p className="font-display text-4xl leading-none font-black">
                                    {reservation.machine.number}
                                </p>
                                <p>{reservation.machine.name}</p>
                                <p className="wrap-anywhere">
                                    {reservation.companyName},{' '}
                                    <PhoneLink phone={reservation.phone} />
                                </p>
                                {renderNote(reservation)}
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    );
}
