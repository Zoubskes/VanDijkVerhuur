<?php

declare(strict_types=1);

namespace App\Queries\Machines;

use App\Data\Machines\OccupiedPeriodData;
use App\Data\Reservations\ReservationData;
use App\Queries\Reservations\ReservationProjection;
use Carbon\CarbonImmutable;

/**
 * Reads when one machine is occupied and by whom. Every period includes its inspection day.
 */
final readonly class GetMachineOccupancyQuery
{
    public function __construct(private ReservationProjection $projection) {}

    /**
     * @return list<OccupiedPeriodData>
     */
    public function get(int $machineId, CarbonImmutable $from, CarbonImmutable $until, CarbonImmutable $today): array
    {
        $reservations = $this->projection->getData(
            $this->projection->occupying($from, $until, $today)
                ->where('machine_id', $machineId)
                ->orderBy('pickup_on')
                ->orderBy('reservations.id'),
        );

        return array_map(
            fn (ReservationData $reservation): OccupiedPeriodData => new OccupiedPeriodData(
                companyName: $reservation->companyName,
                from: $reservation->pickupOn,
                until: $reservation->occupiedUntil,
            ),
            $reservations,
        );
    }
}
