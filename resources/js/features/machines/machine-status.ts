import type { Tone } from '@/components/ui/tone';
import type { MachineStatus } from '@/features/machines/types';

/** The order is the order of the filters. */
export const machineStatuses: MachineStatus[] = [
    'available',
    'rented',
    'in_inspection',
];

export const machineStatusPresentation: Record<
    MachineStatus,
    { label: string; tone: Tone }
> = {
    available: { label: 'Vrij', tone: 'success' },
    rented: { label: 'Verhuurd', tone: 'info' },
    in_inspection: { label: 'In keuring', tone: 'warning' },
};
