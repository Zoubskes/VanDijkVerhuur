<?php

declare(strict_types=1);

namespace App\Queries\Machines;

use App\Data\Machines\MachineData;
use App\Models\Machine;

/**
 * Reads every machine in the order in which people look for them: by name, then by number.
 */
final readonly class GetMachineOptionsQuery
{
    /**
     * @return list<MachineData>
     */
    public function get(): array
    {
        return array_values(Machine::query()
            ->orderBy('name')
            ->orderBy('number')
            ->get(['id', 'name', 'number', 'kind', 'daily_rate_cents'])
            ->map(fn (Machine $machine): MachineData => new MachineData(
                id: $machine->id,
                name: $machine->name,
                number: $machine->number,
                kind: $machine->kind,
                dailyRateCents: $machine->daily_rate_cents,
            ))
            ->all());
    }
}
