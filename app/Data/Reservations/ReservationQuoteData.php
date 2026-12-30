<?php

declare(strict_types=1);

namespace App\Data\Reservations;

/**
 * The answer to "is it free and what does it cost?". It holds the question as well, so the browser
 * can ignore an answer that belongs to an earlier choice.
 */
final readonly class ReservationQuoteData
{
    /**
     * @param  list<CalendarDayData>  $days  The workdays from pickup up to and including the inspection.
     */
    public function __construct(
        public int $machineId,
        public string $pickupOn,
        public string $returnOn,
        public RentalPriceData $price,
        public string $inspectionOn,
        public string $availableAgainOn,
        public array $days,
        public ?ReservationData $conflict,
    ) {}
}
