<?php

declare(strict_types=1);

namespace App\Exceptions;

use App\Enums\ReservationState;
use RuntimeException;

final class ReservationNotCancellableException extends RuntimeException
{
    public function __construct(public readonly ReservationState $state)
    {
        parent::__construct('The reservation can no longer be cancelled.');
    }
}
