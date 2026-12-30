import type { Machine } from '@/features/machines/types';
import type { Day } from '@/lib/day';

export type ReservationState =
    | 'planned'
    | 'running'
    | 'late'
    | 'returned'
    | 'cancelled';

export type Reservation = {
    id: number;
    machine: Machine;
    companyName: string;
    phone: string;
    pickupOn: Day;
    returnOn: Day;
    returnedOn: Day | null;
    totalCents: number;
    state: ReservationState;
    inspectionOn: Day | null;
    barEndsOn: Day;
    canCancel: boolean;
    canRegisterReturn: boolean;
    latestReturnDay: Day;
};

export type DayMeaning =
    | 'open'
    | 'past'
    | 'closed'
    | 'occupied'
    | 'paid'
    | 'paid_return'
    | 'return'
    | 'inspection'
    | 'conflict';

export type ReservationCalendarDay = {
    date: Day;
    meaning: DayMeaning;
    companyName: string | null;
    isSelectable: boolean;
};

export type ReservationCalendar = {
    days: ReservationCalendarDay[];
    previousFrom: Day | null;
    nextFrom: Day;
};

export type ReservationQuote = {
    machineId: number;
    pickupOn: Day;
    returnOn: Day;
    price: { paidDays: number; dailyRateCents: number; totalCents: number };
    inspectionOn: Day;
    availableAgainOn: Day;
    days: ReservationCalendarDay[];
    conflictMessage: string | null;
};

export type ReservationList = {
    reservations: Reservation[];
    /** A state without reservations is left out. */
    stateCounts: Partial<Record<ReservationState, number>>;
    currentPage: number;
    lastPage: number;
};

/** An empty string means that nothing is filled in yet. */
export type ReservationFormData = {
    machineId: string;
    pickupOn: Day;
    returnOn: Day;
    companyName: string;
    phone: string;
};

export type RentalPeriod = Pick<
    ReservationFormData,
    'machineId' | 'pickupOn' | 'returnOn'
>;

export type ActionMessage = {
    tone: 'success' | 'warning' | 'danger';
    title: string;
    text: string;
};
