import { StatusBadge } from '@/components/ui/status-badge';
import { machineStatusPresentation } from '@/features/machines/machine-status';
import type { MachineStatus } from '@/features/machines/types';

type MachineStatusBadgeProps = {
    status: MachineStatus;
};

export function MachineStatusBadge({ status }: MachineStatusBadgeProps) {
    const { label, tone } = machineStatusPresentation[status];

    return <StatusBadge tone={tone}>{label}</StatusBadge>;
}
