<?php

declare(strict_types=1);

namespace App\Data\Machines;

use App\Data\Reservations\ReservationDetailsData;
use App\Enums\MachineStatus;

final readonly class MachineOverviewItemData
{
    /**
     * @param  list<ReservationDetailsData>  $reservations  Everything that is visible on the planning board.
     */
    public function __construct(
        public MachineData $machine,
        public MachineStatus $status,
        /** Only filled while the machine is rented. */
        public ?ReservationDetailsData $currentRental,
        public array $reservations,
    ) {}
}
