<?php

declare(strict_types=1);

namespace App\Enums;

/**
 * What a day in the calendar means for the chosen machine and period.
 */
enum DayMeaning: string
{
    case Open = 'open';
    case Past = 'past';
    case Closed = 'closed';
    case Occupied = 'occupied';
    case Paid = 'paid';
    /** Picked up and returned on the same day, which still costs one day. */
    case PaidReturn = 'paid_return';
    case Return = 'return';
    case Inspection = 'inspection';
    /** Chosen, but occupied by another reservation. */
    case Conflict = 'conflict';
}
