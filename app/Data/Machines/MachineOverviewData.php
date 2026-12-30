<?php

declare(strict_types=1);

namespace App\Data\Machines;

final readonly class MachineOverviewData
{
    /**
     * @param  list<MachineOverviewItemData>  $machines  Every machine, for the yard.
     * @param  list<int>  $visibleMachineIds  The machines that match the search term and filter.
     * @param  array<string, int>  $statusCounts
     * @param  list<BoardDayData>  $days
     */
    public function __construct(
        public string $today,
        public int $pickupCount,
        public int $returnCount,
        public int $lateCount,
        public array $machines,
        public array $visibleMachineIds,
        public array $statusCounts,
        public array $days,
        public string $previousFrom,
        public string $nextFrom,
    ) {}
}
