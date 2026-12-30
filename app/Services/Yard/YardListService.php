<?php

declare(strict_types=1);

namespace App\Services\Yard;

use App\Data\Reservations\ReservationData;
use App\Data\Yard\YardListData;
use App\Queries\Yard\GetBlockedPickupsQuery;
use App\Queries\Yard\GetYardListQuery;
use App\Services\Reservations\ReservationDetailsFactory;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;

/**
 * Tells the yard what to prepare in the morning, including machines that must leave but are not ready.
 */
final readonly class YardListService
{
    public function __construct(
        private Workdays $workdays,
        private ReservationDetailsFactory $detailsFactory,
        private GetYardListQuery $getYardList,
        private GetBlockedPickupsQuery $getBlockedPickups,
    ) {}

    public function today(): YardListData
    {
        $today = CarbonImmutable::today();
        $yardDay = $this->getYardList->get($today);
        $machineId = fn (ReservationData $reservation): int => $reservation->machine->id;
        $blocking = $this->getBlockedPickups->get(array_map($machineId, $yardDay->pickups), $today);
        $notReturned = array_filter($blocking, fn (ReservationData $reservation): bool => $reservation->returnedOn === null);
        $inInspection = array_filter($blocking, fn (ReservationData $reservation): bool => $reservation->returnedOn !== null);

        return new YardListData(
            today: Day::toText($today),
            isClosed: ! $this->workdays->isWorkday($today),
            pickups: $this->detailsFactory->makeList($yardDay->pickups, $today),
            returns: $this->detailsFactory->makeList($yardDay->returns, $today),
            late: $this->detailsFactory->makeList($yardDay->late, $today),
            notReturnedMachineIds: array_values(array_map($machineId, $notReturned)),
            inInspectionMachineIds: array_values(array_map($machineId, $inInspection)),
        );
    }
}
