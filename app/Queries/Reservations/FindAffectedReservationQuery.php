<?php

declare(strict_types=1);

namespace App\Queries\Reservations;

use App\Data\Reservations\ReservationData;
use App\Support\Day;
use Carbon\CarbonImmutable;

/**
 * Finds the next customer who cannot pick up the machine, because the inspection after an actual
 * return is not finished. A reservation that already started counts as well.
 */
final readonly class FindAffectedReservationQuery
{
    public function __construct(private ReservationProjection $projection) {}

    public function find(ReservationData $returned, CarbonImmutable $blockedUntil, CarbonImmutable $today): ?ReservationData
    {
        $reservation = $this->projection->query($today)
            ->where('machine_id', $returned->machine->id)
            ->where('reservations.id', '<>', $returned->id)
            ->whereNull('cancelled_at')
            ->whereNull('returned_on')
            ->whereBetween('pickup_on', [Day::toText($returned->pickupOn), Day::toText($blockedUntil)])
            ->orderBy('pickup_on')
            ->orderBy('reservations.id')
            ->first();

        return $reservation === null ? null : $this->projection->toData($reservation);
    }
}
