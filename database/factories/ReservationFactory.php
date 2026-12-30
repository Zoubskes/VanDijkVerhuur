<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Models\Machine;
use App\Models\Reservation;
use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Reservation>
 */
final class ReservationFactory extends Factory
{
    public function definition(): array
    {
        return [
            'machine_id' => Machine::factory(),
            'company_name' => 'Bouwbedrijf Jansen',
            'phone' => '0187-555 021',
            'pickup_on' => '2027-01-04',
            'return_on' => '2027-01-05',
            'blocked_until' => '2027-01-06',
            'daily_rate_cents' => 9000,
            'total_cents' => 9000,
        ];
    }

    /**
     * Keeps the inspection day in line with the agreed return.
     */
    public function during(string $pickupOn, string $returnOn): static
    {
        return $this->state([
            'pickup_on' => $pickupOn,
            'return_on' => $returnOn,
            'blocked_until' => $this->workdayAfter($returnOn),
        ]);
    }

    public function returnedOn(string $day): static
    {
        return $this->state(['returned_on' => $day, 'blocked_until' => $this->workdayAfter($day)]);
    }

    public function cancelled(): static
    {
        return $this->state(['cancelled_at' => '2027-01-01 10:00:00']);
    }

    private function workdayAfter(string $day): string
    {
        return Day::toText((new Workdays)->next(CarbonImmutable::parse($day)));
    }
}
