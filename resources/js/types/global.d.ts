import type { ActionMessage } from '@/features/reservations/types';

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        /** Shown once after an action. Inertia does not keep it when someone goes back. */
        flashDataType: {
            messages?: ActionMessage[];
            newReservationId?: number;
        };
    }
}
