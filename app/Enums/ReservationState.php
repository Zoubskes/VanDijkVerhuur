<?php

declare(strict_types=1);

namespace App\Enums;

enum ReservationState: string
{
    case Planned = 'planned';
    case Running = 'running';
    case Late = 'late';
    case Returned = 'returned';
    case Cancelled = 'cancelled';
}
