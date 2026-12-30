<?php

declare(strict_types=1);

namespace App\Data\Reservations;

final readonly class RentalPriceData
{
    public function __construct(
        public int $paidDays,
        public int $dailyRateCents,
        public int $totalCents,
    ) {}
}
