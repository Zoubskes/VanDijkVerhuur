<?php

declare(strict_types=1);

namespace App\Data\Machines;

use App\Enums\MachineKind;

final readonly class MachineData
{
    public function __construct(
        public int $id,
        public string $name,
        public string $number,
        public MachineKind $kind,
        public int $dailyRateCents,
    ) {}
}
