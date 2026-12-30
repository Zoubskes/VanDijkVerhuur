<?php

declare(strict_types=1);

namespace Tests\Unit\Services;

use App\Services\Reservations\RentalPriceCalculator;
use App\Support\Workdays;
use Carbon\CarbonImmutable;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class RentalPriceCalculatorTest extends TestCase
{
    #[DataProvider('periods')]
    public function test_it_calculates_the_price_of_a_machine_of_90_euro(string $pickupOn, string $returnOn, int $paidDays, int $totalCents): void
    {
        $price = (new RentalPriceCalculator(new Workdays))->calculate(
            9000,
            CarbonImmutable::parse($pickupOn),
            CarbonImmutable::parse($returnOn),
        );

        $this->assertSame($paidDays, $price->paidDays);
        $this->assertSame($totalCents, $price->totalCents);
    }

    /**
     * @return array<string, array{string, string, int, int}>
     */
    public static function periods(): array
    {
        return [
            'monday to thursday, the example of the customer' => ['2027-01-04', '2027-01-07', 3, 27000],
            'friday to tuesday, the weekend is free' => ['2027-01-08', '2027-01-12', 2, 18000],
            'friday to monday' => ['2027-01-08', '2027-01-11', 1, 9000],
            'same day costs one day' => ['2027-01-06', '2027-01-06', 1, 9000],
            'two full weeks' => ['2027-01-04', '2027-01-18', 10, 90000],
        ];
    }
}
