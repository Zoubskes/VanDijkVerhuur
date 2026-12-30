<?php

declare(strict_types=1);

namespace App\Exceptions;

use App\Enums\ReservationState;
use Carbon\CarbonImmutable;
use RuntimeException;

final class ReturnNotAllowedException extends RuntimeException
{
    /**
     * @param  CarbonImmutable|null  $pickupOn  Only filled when the return day lies before the pickup day.
     */
    public function __construct(
        public readonly ReservationState $state,
        public readonly ?CarbonImmutable $pickupOn = null,
    ) {
        parent::__construct('The return cannot be registered.');
    }
}
