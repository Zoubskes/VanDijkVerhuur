import { useHttp } from '@inertiajs/react';
import { useState } from 'react';
import type {
    RentalPeriod,
    ReservationQuote,
} from '@/features/reservations/types';
import { quote as quoteRoute } from '@/routes/reservations';

const emptyPeriod: RentalPeriod = { machineId: '', pickupOn: '', returnOn: '' };

/**
 * Asks the server for the price while someone fills in the form. Customer details are not sent,
 * because the price does not depend on them.
 *
 * Someone can change the days faster than answers arrive. That is why a new question cancels the
 * previous one, and an answer only counts for the period it belongs to.
 */
export function useReservationQuote(period: RentalPeriod) {
    const http = useHttp<RentalPeriod, ReservationQuote>(emptyPeriod);
    const [answer, setAnswer] = useState<ReservationQuote | null>(null);
    const [hasFailed, setHasFailed] = useState(false);

    const request = (nextPeriod: RentalPeriod) => {
        http.cancel();
        http.clearErrors();
        setHasFailed(false);

        if (
            !nextPeriod.machineId ||
            !nextPeriod.pickupOn ||
            !nextPeriod.returnOn
        ) {
            return;
        }

        http.transform(() => nextPeriod);
        http.get(quoteRoute.url(), {
            onSuccess: setAnswer,
            onHttpException: () => setHasFailed(true),
            onNetworkError: () => setHasFailed(true),
        }).catch(() => {
            // Handled above. A cancelled question needs no message.
        });
    };

    const isCurrent =
        answer !== null &&
        String(answer.machineId) === period.machineId &&
        answer.pickupOn === period.pickupOn &&
        answer.returnOn === period.returnOn;

    return {
        quote: isCurrent ? answer : null,
        errors: http.errors,
        hasFailed,
        request,
    };
}
