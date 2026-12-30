<?php

declare(strict_types=1);

namespace App\Services\Machines;

use App\Data\Machines\MachineStatusData;
use App\Data\Reservations\ReservationData;
use App\Enums\MachineStatus;
use App\Enums\ReservationState;
use Carbon\CarbonImmutable;

/**
 * Decides the status of a machine today. Being with a customer wins from an inspection, because an
 * early next customer can already have the machine that is still marked for inspection.
 */
final readonly class MachineStatusResolver
{
    /**
     * @param  list<ReservationData>  $reservations  Of one machine, first pickup first.
     */
    public function resolve(array $reservations, CarbonImmutable $today): MachineStatusData
    {
        $rental = array_find(
            $reservations,
            fn (ReservationData $reservation): bool => in_array($reservation->state, [ReservationState::Late, ReservationState::Running], true),
        );

        if ($rental !== null) {
            return new MachineStatusData(MachineStatus::Rented, $rental);
        }

        $inspection = array_find(
            $reservations,
            fn (ReservationData $reservation): bool => $reservation->state === ReservationState::Returned
                && $reservation->blockedUntil->greaterThanOrEqualTo($today),
        );

        return new MachineStatusData(
            $inspection === null ? MachineStatus::Available : MachineStatus::InInspection,
            $inspection,
        );
    }
}
