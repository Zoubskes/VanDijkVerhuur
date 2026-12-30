<?php

declare(strict_types=1);

namespace App\Data\Reservations;

use Carbon\CarbonImmutable;

final readonly class RegisteredReturnData
{
    public function __construct(
        public string $machineName,
        public CarbonImmutable $inspectionOn,
        public CarbonImmutable $availableAgainOn,
        /** The next customer, when the inspection is not finished before their pickup. */
        public ?ReservationData $affectedReservation,
    ) {}
}
