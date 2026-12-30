<?php

declare(strict_types=1);

namespace App\Data\Machines;

use App\Data\Reservations\ReservationData;
use App\Enums\MachineStatus;

final readonly class MachineStatusData
{
    public function __construct(
        public MachineStatus $status,
        /** The reservation that causes the status. Null when the machine is available. */
        public ?ReservationData $reservation,
    ) {}
}
