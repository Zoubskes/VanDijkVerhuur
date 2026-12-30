<?php

declare(strict_types=1);

namespace App\Data\Reservations;

final readonly class ReservationPageData
{
    /**
     * @param  list<ReservationData>  $reservations
     * @param  array<string, int>  $stateCounts
     */
    public function __construct(
        public array $reservations,
        public array $stateCounts,
        public int $currentPage,
        public int $lastPage,
    ) {}
}
