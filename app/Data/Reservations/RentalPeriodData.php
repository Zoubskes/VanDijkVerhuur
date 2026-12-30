<?php

declare(strict_types=1);

namespace App\Data\Reservations;

use Carbon\CarbonImmutable;

final readonly class RentalPeriodData
{
    public function __construct(
        public int $machineId,
        public CarbonImmutable $pickupOn,
        public CarbonImmutable $returnOn,
    ) {}
}
