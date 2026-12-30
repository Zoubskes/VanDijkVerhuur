<?php

declare(strict_types=1);

namespace App\Data\Machines;

use App\Data\Reservations\CalendarDayData;

final readonly class MachineCalendarData
{
    /**
     * @param  list<CalendarDayData>  $days
     */
    public function __construct(
        public array $days,
        /** Null when there are only past days before this calendar. */
        public ?string $previousFrom,
        public string $nextFrom,
    ) {}
}
