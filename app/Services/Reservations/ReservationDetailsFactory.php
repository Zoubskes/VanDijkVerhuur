<?php

declare(strict_types=1);

namespace App\Services\Reservations;

use App\Data\Reservations\ReservationData;
use App\Data\Reservations\ReservationDetailsData;
use App\Enums\ReservationState;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;

/**
 * Prepares a reservation for the browser, including the actions that are allowed today.
 */
final readonly class ReservationDetailsFactory
{
    public function __construct(private ReservationActions $actions, private Workdays $workdays) {}

    public function make(ReservationData $reservation, CarbonImmutable $today): ReservationDetailsData
    {
        $isLate = $reservation->state === ReservationState::Late;

        return new ReservationDetailsData(
            id: $reservation->id,
            machine: $reservation->machine,
            companyName: $reservation->companyName,
            phone: $reservation->phone,
            pickupOn: Day::toText($reservation->pickupOn),
            returnOn: Day::toText($reservation->returnOn),
            returnedOn: $reservation->returnedOn === null ? null : Day::toText($reservation->returnedOn),
            totalCents: $reservation->totalCents,
            state: $reservation->state,
            inspectionOn: $isLate ? null : Day::toText($reservation->blockedUntil),
            barEndsOn: Day::toText($isLate ? $today : $reservation->blockedUntil),
            canCancel: $this->actions->canCancel($reservation, $today),
            canRegisterReturn: $this->actions->canRegisterReturn($reservation, $today),
            latestReturnDay: Day::toText($this->workdays->latestUpTo($today)),
        );
    }

    /**
     * @param  list<ReservationData>  $reservations
     * @return list<ReservationDetailsData>
     */
    public function makeList(array $reservations, CarbonImmutable $today): array
    {
        return array_map(
            fn (ReservationData $reservation): ReservationDetailsData => $this->make($reservation, $today),
            $reservations,
        );
    }
}
