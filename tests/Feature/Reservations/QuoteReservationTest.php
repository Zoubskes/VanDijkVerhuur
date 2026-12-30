<?php

declare(strict_types=1);

namespace Tests\Feature\Reservations;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class QuoteReservationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->travelTo('2027-01-04 09:00:00');
    }

    public function test_it_tells_the_price_and_what_every_day_means(): void
    {
        $machine = Machine::factory()->create(['daily_rate_cents' => 9000]);

        $response = $this->getJson("/afspraken/prijs?machineId={$machine->id}&pickupOn=2027-01-07&returnOn=2027-01-11");

        $response->assertOk();
        $response->assertJson([
            'machineId' => $machine->id,
            'pickupOn' => '2027-01-07',
            'returnOn' => '2027-01-11',
            'price' => ['paidDays' => 2, 'dailyRateCents' => 9000, 'totalCents' => 18000],
            'inspectionOn' => '2027-01-12',
            'availableAgainOn' => '2027-01-13',
            'conflictMessage' => null,
        ]);
        $this->assertSame(
            ['2027-01-07' => 'paid', '2027-01-08' => 'paid', '2027-01-11' => 'return', '2027-01-12' => 'inspection'],
            array_column($response->json('days'), 'meaning', 'date'),
        );
        $this->assertDatabaseCount('reservations', 0);
    }

    public function test_the_same_day_is_paid_and_the_return_day(): void
    {
        $machine = Machine::factory()->create(['daily_rate_cents' => 9000]);

        $this->getJson("/afspraken/prijs?machineId={$machine->id}&pickupOn=2027-01-06&returnOn=2027-01-06")
            ->assertJsonPath('days.0.meaning', 'paid_return')
            ->assertJsonPath('price.totalCents', 9000);
    }

    public function test_it_tells_who_has_the_machine(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-05')->create(['company_name' => 'Bouwbedrijf Jansen']);

        $response = $this->getJson("/afspraken/prijs?machineId={$machine->id}&pickupOn=2027-01-06&returnOn=2027-01-07");

        $response->assertOk();
        $this->assertStringContainsString('Bouwbedrijf Jansen', $response->json('conflictMessage'));
        $this->assertSame('conflict', $response->json('days.0.meaning'));
        $this->assertSame('return', $response->json('days.1.meaning'));
    }

    public function test_it_refuses_a_weekend_day(): void
    {
        $machine = Machine::factory()->create();

        $this->getJson("/afspraken/prijs?machineId={$machine->id}&pickupOn=2027-01-09&returnOn=2027-01-11")
            ->assertJsonValidationErrors('pickupOn');
    }
}
