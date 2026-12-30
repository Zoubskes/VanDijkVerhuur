<?php

declare(strict_types=1);

namespace App\Data\Reservations;

final readonly class CreateReservationData
{
    public function __construct(
        public RentalPeriodData $period,
        public string $companyName,
        public string $phone,
    ) {}
}
