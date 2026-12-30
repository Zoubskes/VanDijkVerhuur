import { StatusBadge } from '@/components/ui/status-badge';
import { reservationStatePresentation } from '@/features/reservations/reservation-state';
import type { ReservationState } from '@/features/reservations/types';

type ReservationStateBadgeProps = {
    state: ReservationState;
};

export function ReservationStateBadge({ state }: ReservationStateBadgeProps) {
    const { label, tone } = reservationStatePresentation[state];

    return <StatusBadge tone={tone}>{label}</StatusBadge>;
}
