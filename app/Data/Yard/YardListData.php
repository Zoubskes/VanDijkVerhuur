<?php

declare(strict_types=1);

namespace App\Data\Yard;

use App\Data\Reservations\ReservationDetailsData;

final readonly class YardListData
{
    /**
     * @param  list<ReservationDetailsData>  $pickups
     * @param  list<ReservationDetailsData>  $returns
     * @param  list<ReservationDetailsData>  $late
     * @param  list<int>  $notReturnedMachineIds  Must leave today, but the previous customer still has them.
     * @param  list<int>  $inInspectionMachineIds  Must leave today, but the inspection is not finished.
     */
    public function __construct(
        public string $today,
        public bool $isClosed,
        public array $pickups,
        public array $returns,
        public array $late,
        public array $notReturnedMachineIds,
        public array $inInspectionMachineIds,
    ) {}
}
