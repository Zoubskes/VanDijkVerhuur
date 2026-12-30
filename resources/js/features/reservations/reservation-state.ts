import type { Tone } from '@/components/ui/tone';
import type { ReservationState } from '@/features/reservations/types';

/** The order is the order of the filters. */
export const reservationStates: ReservationState[] = [
    'planned',
    'running',
    'late',
    'returned',
    'cancelled',
];

export const reservationStatePresentation: Record<
    ReservationState,
    { label: string; tone: Tone }
> = {
    planned: { label: 'Gepland', tone: 'neutral' },
    running: { label: 'Loopt', tone: 'info' },
    late: { label: 'Te laat', tone: 'danger' },
    returned: { label: 'Terug', tone: 'success' },
    cancelled: { label: 'Afgezegd', tone: 'neutral' },
};
