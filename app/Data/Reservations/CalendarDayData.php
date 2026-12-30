<?php

declare(strict_types=1);

namespace App\Data\Reservations;

use App\Enums\DayMeaning;

final readonly class CalendarDayData
{
    public function __construct(
        public string $date,
        public DayMeaning $meaning,
        /** Who has the machine on this day, if anyone. */
        public ?string $companyName,
        public bool $isSelectable,
    ) {}
}
