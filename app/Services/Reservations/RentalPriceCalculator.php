<?php

declare(strict_types=1);

namespace App\Services\Reservations;

use App\Data\Reservations\RentalPriceData;
use App\Support\Workdays;
use Carbon\CarbonImmutable;

/**
 * Decides how many days a customer pays. The return day is free and there is a minimum of one day.
 * Both are assumptions: the customer wrote "up to and including the return day", but his own example
 * of 270 euro only fits without that day. When the answer differs, only this class changes.
 */
final readonly class RentalPriceCalculator
{
    public function __construct(private Workdays $workdays) {}

    public function calculate(int $dailyRateCents, CarbonImmutable $pickupOn, CarbonImmutable $returnOn): RentalPriceData
    {
        $paidDays = count($this->paidDays($pickupOn, $returnOn));

        return new RentalPriceData(
            paidDays: $paidDays,
            dailyRateCents: $dailyRateCents,
            totalCents: $paidDays * $dailyRateCents,
        );
    }

    /**
     * @return non-empty-list<CarbonImmutable>
     */
    public function paidDays(CarbonImmutable $pickupOn, CarbonImmutable $returnOn): array
    {
        return $this->workdays->between($pickupOn, $returnOn) ?: [$pickupOn];
    }
}
