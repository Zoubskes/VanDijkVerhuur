<?php

declare(strict_types=1);

namespace App\Data\Reservations;

use App\Data\Machines\MachineData;
use App\Enums\ReservationState;
use Carbon\CarbonImmutable;

/**
 * A reservation as it stands today. State and occupiedUntil depend on the current day.
 */
final readonly class ReservationData
{
    public function __construct(
        public int $id,
        public MachineData $machine,
        public string $companyName,
        public string $phone,
        public CarbonImmutable $pickupOn,
        public CarbonImmutable $returnOn,
        /** The inspection day that follows from the agreed or actual return. */
        public CarbonImmutable $blockedUntil,
        /** Later than blockedUntil when the machine is overdue. */
        public CarbonImmutable $occupiedUntil,
        public ?CarbonImmutable $returnedOn,
        public int $totalCents,
        public ReservationState $state,
    ) {}
}
