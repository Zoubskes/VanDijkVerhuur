<?php

declare(strict_types=1);

namespace App\Queries\Yard;

use App\Data\Reservations\ReservationData;
use App\Data\Yard\YardDayData;
use App\Enums\ReservationState;
use App\Queries\Reservations\ReservationProjection;
use App\Support\Day;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;

/**
 * Reads what leaves and returns today, and what should have been back already. A reservation that is
 * picked up and returned on the same day is in both lists.
 */
final readonly class GetYardListQuery
{
    public function __construct(private ReservationProjection $projection) {}

    public function get(CarbonImmutable $today): YardDayData
    {
        $day = Day::toText($today);

        $reservations = $this->projection->getData(
            $this->projection->query($today)
                ->whereNull('cancelled_at')
                ->where(fn (Builder $either) => $either
                    ->where('pickup_on', $day)
                    ->orWhere('return_on', $day)
                    ->orWhere(fn (Builder $late) => $late->where('return_on', '<', $day)->whereNull('returned_on')))
                ->orderBy('machines.number')
                ->orderBy('reservations.id'),
        );

        return new YardDayData(
            pickups: array_values(array_filter($reservations, fn (ReservationData $reservation): bool => $reservation->pickupOn->equalTo($today))),
            returns: array_values(array_filter($reservations, fn (ReservationData $reservation): bool => $reservation->returnOn->equalTo($today))),
            late: array_values(array_filter($reservations, fn (ReservationData $reservation): bool => $reservation->state === ReservationState::Late)),
        );
    }
}
