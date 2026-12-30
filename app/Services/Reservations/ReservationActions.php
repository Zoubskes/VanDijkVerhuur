<?php

declare(strict_types=1);

namespace App\Services\Reservations;

use App\Data\Reservations\ReservationData;
use App\Enums\ReservationState;
use Carbon\CarbonImmutable;

/**
 * Decides what may still be done with a reservation. The buttons on the screen and the check while
 * saving both ask this class, so they can never disagree.
 */
final readonly class ReservationActions
{
    /**
     * Cancelling is possible up to and including the pickup day, which is an assumption.
     */
    public function canCancel(ReservationData $reservation, CarbonImmutable $today): bool
    {
        return $this->isOpen($reservation) && $today->lessThanOrEqualTo($reservation->pickupOn);
    }

    public function canRegisterReturn(ReservationData $reservation, CarbonImmutable $today): bool
    {
        return $this->isOpen($reservation) && $today->greaterThanOrEqualTo($reservation->pickupOn);
    }

    private function isOpen(ReservationData $reservation): bool
    {
        return ! in_array($reservation->state, [ReservationState::Cancelled, ReservationState::Returned], true);
    }
}
