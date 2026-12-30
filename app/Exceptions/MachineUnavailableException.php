<?php

declare(strict_types=1);

namespace App\Exceptions;

use App\Data\Reservations\ReservationData;
use RuntimeException;

final class MachineUnavailableException extends RuntimeException
{
    /**
     * @param  ReservationData|null  $conflict  Null when only the database noticed the overlap.
     */
    public function __construct(public readonly ?ReservationData $conflict)
    {
        parent::__construct('The machine is not available in this period.');
    }
}
