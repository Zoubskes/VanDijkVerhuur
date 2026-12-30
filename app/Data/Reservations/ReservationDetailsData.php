<?php

declare(strict_types=1);

namespace App\Data\Reservations;

use App\Data\Machines\MachineData;
use App\Enums\ReservationState;

/**
 * A reservation for the browser. Days are text such as 2027-01-04, because a date with a time
 * could shift to another day in the time zone of the browser.
 */
final readonly class ReservationDetailsData
{
    public function __construct(
        public int $id,
        public MachineData $machine,
        public string $companyName,
        public string $phone,
        public string $pickupOn,
        public string $returnOn,
        public ?string $returnedOn,
        public int $totalCents,
        public ReservationState $state,
        /** Null while the machine is overdue, because nobody knows when it can be inspected. */
        public ?string $inspectionOn,
        /** The last day of the bar on the planning board. */
        public string $barEndsOn,
        public bool $canCancel,
        public bool $canRegisterReturn,
        /** The most recent day on which the machine can have come back. */
        public string $latestReturnDay,
    ) {}
}
