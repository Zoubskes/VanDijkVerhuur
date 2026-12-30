import type { Reservation } from '@/features/reservations/types';
import type { Day } from '@/lib/day';

export type MachineKind =
    | 'boom_lift'
    | 'scissor_lift'
    | 'mini_excavator'
    | 'plate_compactor'
    | 'wheel_loader'
    | 'rammer'
    | 'concrete_mixer'
    | 'generator';

export type MachineStatus = 'available' | 'rented' | 'in_inspection';

export type Machine = {
    id: number;
    name: string;
    number: string;
    kind: MachineKind;
    dailyRateCents: number;
};

export type MachineOverviewItem = {
    machine: Machine;
    status: MachineStatus;
    currentRental: Reservation | null;
    reservations: Reservation[];
};

export type BoardDay = {
    date: Day;
    isClosed: boolean;
    isToday: boolean;
    isSelectable: boolean;
};

export type MachineOverview = {
    today: Day;
    pickupCount: number;
    returnCount: number;
    lateCount: number;
    machines: MachineOverviewItem[];
    visibleMachineIds: number[];
    /** A status without machines is left out. */
    statusCounts: Partial<Record<MachineStatus, number>>;
    days: BoardDay[];
    previousFrom: Day;
    nextFrom: Day;
};
