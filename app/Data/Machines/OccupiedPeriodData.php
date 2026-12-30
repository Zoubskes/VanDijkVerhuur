<?php

declare(strict_types=1);

namespace App\Data\Machines;

use Carbon\CarbonImmutable;

final readonly class OccupiedPeriodData
{
    public function __construct(
        public string $companyName,
        public CarbonImmutable $from,
        /** Includes the inspection day. */
        public CarbonImmutable $until,
    ) {}
}
