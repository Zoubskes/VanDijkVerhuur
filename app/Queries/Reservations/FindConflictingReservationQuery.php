<?php

declare(strict_types=1);

namespace App\Queries\Reservations;

use App\Data\Reservations\ReservationData;
use Carbon\CarbonImmutable;

/**
 * Finds the first reservation that blocks a machine. The inspection day counts as occupied, of the
 * existing reservation as well as of the new one. Pass the inspection day as the end of the period.
 */
final readonly class FindConflictingReservationQuery
{
    public function __construct(private ReservationProjection $projection) {}

    public function find(int $machineId, CarbonImmutable $pickupOn, CarbonImmutable $blockedUntil, CarbonImmutable $today): ?ReservationData
    {
        $reservation = $this->projection->occupying($pickupOn, $blockedUntil, $today)
            ->where('machine_id', $machineId)
            ->orderBy('pickup_on')
            ->orderBy('reservations.id')
            ->first();

        return $reservation === null ? null : $this->projection->toData($reservation);
    }
}
