<?php

declare(strict_types=1);

namespace App\Queries\Yard;

use App\Data\Reservations\ReservationData;
use App\Queries\Reservations\ReservationProjection;
use App\Support\Day;
use Carbon\CarbonImmutable;

/**
 * Finds earlier reservations that still occupy a machine which has to leave today. Without this
 * warning the yard would prepare a machine that is not there.
 */
final readonly class GetBlockedPickupsQuery
{
    public function __construct(private ReservationProjection $projection) {}

    /**
     * @param  list<int>  $machineIds
     * @return list<ReservationData>
     */
    public function get(array $machineIds, CarbonImmutable $today): array
    {
        return $this->projection->getData(
            $this->projection->occupying($today, $today, $today)
                ->whereIn('machine_id', $machineIds)
                ->where('pickup_on', '<', Day::toText($today))
                ->orderBy('reservations.id'),
        );
    }
}
