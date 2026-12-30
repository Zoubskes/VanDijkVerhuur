<?php

declare(strict_types=1);

namespace App\Data\Machines;

final readonly class BoardDayData
{
    public function __construct(
        public string $date,
        public bool $isClosed,
        public bool $isToday,
        public bool $isSelectable,
    ) {}
}
