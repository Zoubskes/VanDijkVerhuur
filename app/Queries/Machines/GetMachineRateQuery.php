<?php

declare(strict_types=1);

namespace App\Queries\Machines;

use App\Models\Machine;

/**
 * Reads the current daily rate for a quote. Saving reads it again, after the machine is locked.
 */
final readonly class GetMachineRateQuery
{
    public function get(int $machineId): int
    {
        return Machine::query()->findOrFail($machineId, ['id', 'daily_rate_cents'])->daily_rate_cents;
    }
}
