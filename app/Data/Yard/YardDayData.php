<?php

declare(strict_types=1);

namespace App\Data\Yard;

use App\Data\Reservations\ReservationData;

final readonly class YardDayData
{
    /**
     * @param  list<ReservationData>  $pickups
     * @param  list<ReservationData>  $returns
     * @param  list<ReservationData>  $late
     */
    public function __construct(
        public array $pickups,
        public array $returns,
        public array $late,
    ) {}
}
