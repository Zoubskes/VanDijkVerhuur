import { Head } from '@inertiajs/react';
import type { Machine } from '@/features/machines/types';
import { ReservationForm } from '@/features/reservations/reservation-form';
import type { ReservationCalendar } from '@/features/reservations/types';
import type { Day } from '@/lib/day';

type CreateReservationProps = {
    machines: Machine[];
    initialMachineId: number | null;
    initialPickupOn: Day | null;
    calendar: ReservationCalendar;
};

export default function CreateReservation(props: CreateReservationProps) {
    return (
        <>
            <Head title="Nieuwe afspraak" />
            <ReservationForm {...props} />
        </>
    );
}
