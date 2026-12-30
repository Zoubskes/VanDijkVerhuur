<?php

declare(strict_types=1);

namespace App\Queries\Machines;

use App\Data\Reservations\ReservationData;
use App\Queries\Reservations\ReservationProjection;
use Carbon\CarbonImmutable;

/**
 * Reads what occupies the machines today or during the days on the planning board. One query for all
 * machines together, because a query per machine would slow down with every machine that is added.
 */
final readonly class GetMachineReservationsQuery
{
    public function __construct(private ReservationProjection $projection) {}

    /**
     * @return array<int, list<ReservationData>> Per machine id, first pickup first.
     */
    public function get(CarbonImmutable $from, CarbonImmutable $until, CarbonImmutable $today): array
    {
        $firstDay = $from->min($today);
        $lastDay = $until->max($today);

        $reservations = $this->projection->getData(
            $this->projection->occupying($firstDay, $lastDay, $today)
                ->orderBy('pickup_on')
                ->orderBy('reservations.id'),
        );

        $perMachine = [];

        foreach ($reservations as $reservation) {
            $perMachine[$reservation->machine->id][] = $reservation;
        }

        return $perMachine;
    }
}
