<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

final class MachinesPageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Wednesday.
        $this->travelTo('2027-01-06 09:00:00');
    }

    public function test_it_shows_name_number_and_daily_rate(): void
    {
        Machine::factory()->create(['name' => 'Minigraver 1,0 ton', 'number' => 'MG-010', 'daily_rate_cents' => 9000]);

        $this->get('/')->assertInertia(fn (AssertableInertia $page) => $page
            ->component('machines/index')
            ->where('overview.today', '2027-01-06')
            ->where('overview.days.0.date', '2027-01-04')
            ->count('overview.days', 21)
            ->where('overview.machines.0.machine.name', 'Minigraver 1,0 ton')
            ->where('overview.machines.0.machine.number', 'MG-010')
            ->where('overview.machines.0.machine.dailyRateCents', 9000)
            ->where('overview.machines.0.status', 'available'));
    }

    #[DataProvider('reservationsAroundToday')]
    public function test_the_status_follows_the_reservation(string $pickupOn, string $returnOn, ?string $returnedOn, bool $isCancelled, string $status): void
    {
        $factory = Reservation::factory()->during($pickupOn, $returnOn);
        $factory = $returnedOn === null ? $factory : $factory->returnedOn($returnedOn);
        ($isCancelled ? $factory->cancelled() : $factory)->create();

        $item = $this->get('/')->inertiaProps('overview.machines.0');

        $this->assertSame($status, $item['status']);
        $this->assertSame($status === 'rented', $item['currentRental'] !== null);
    }

    /**
     * @return array<string, array{string, string, string|null, bool, string}>
     */
    public static function reservationsAroundToday(): array
    {
        return [
            'picked up today' => ['2027-01-06', '2027-01-08', null, false, 'rented'],
            'agreed return is today' => ['2027-01-04', '2027-01-06', null, false, 'rented'],
            'overdue for a long time' => ['2026-12-01', '2026-12-02', null, false, 'rented'],
            'came back today' => ['2027-01-04', '2027-01-06', '2027-01-06', false, 'in_inspection'],
            'inspection is today' => ['2027-01-04', '2027-01-05', '2027-01-05', false, 'in_inspection'],
            'inspection was yesterday' => ['2026-12-31', '2027-01-04', '2027-01-04', false, 'available'],
            'starts tomorrow' => ['2027-01-07', '2027-01-08', null, false, 'available'],
            'cancelled' => ['2027-01-06', '2027-01-08', null, true, 'available'],
        ];
    }

    public function test_the_board_shows_everything_in_three_weeks_except_cancelled_reservations(): void
    {
        $machine = Machine::factory()->create();
        $create = fn (string $name, string $pickupOn, string $returnOn) => Reservation::factory()->for($machine)->during($pickupOn, $returnOn)->create(['company_name' => $name]);
        $create('Started earlier', '2026-12-30', '2027-01-05');
        $create('Last day', '2027-01-22', '2027-02-02');
        $create('After the board', '2027-02-08', '2027-02-09');
        Reservation::factory()->for($machine)->during('2027-01-11', '2027-01-12')->cancelled()->create();

        $reservations = $this->get('/')->inertiaProps('overview.machines.0.reservations');

        $this->assertSame(['Started earlier', 'Last day'], array_column($reservations, 'companyName'));
        $this->assertNull($reservations[0]['inspectionOn'], 'Overdue, so the inspection day is unknown.');
        $this->assertSame('2027-01-06', $reservations[0]['barEndsOn']);
    }

    public function test_it_searches_and_filters_while_the_yard_stays_complete(): void
    {
        $excavator = Machine::factory()->create(['name' => 'Minigraver', 'number' => 'MG-010']);
        $lift = Machine::factory()->create(['name' => 'Hoogwerker', 'number' => 'HW-012']);
        Reservation::factory()->for($lift)->during('2027-01-06', '2027-01-07')->create();

        $visible = fn (string $query): array => $this->get('/?'.$query)->inertiaProps('overview.visibleMachineIds');

        $this->assertSame([$lift->id, $excavator->id], $visible(''));
        $this->assertSame([$excavator->id], $visible('zoek=graver'));
        $this->assertSame([$lift->id], $visible('zoek=hw-0'));
        $this->assertSame([$lift->id], $visible('status=rented'));
        $this->assertSame([], $visible('status=rented&zoek=graver'));
        $this->assertCount(2, $this->get('/?status=rented')->inertiaProps('overview.machines'));
        $this->assertEquals(['available' => 1, 'rented' => 1], $this->get('/')->inertiaProps('overview.statusCounts'));
    }

    public function test_the_number_of_queries_does_not_grow_with_the_number_of_machines(): void
    {
        $countQueries = function (): int {
            DB::flushQueryLog();
            DB::enableQueryLog();
            $this->get('/')->assertOk();

            return count(DB::getQueryLog());
        };

        Reservation::factory()->during('2027-01-06', '2027-01-07')->create();
        $before = $countQueries();
        Reservation::factory()->count(10)->during('2027-01-06', '2027-01-07')->create();

        $this->assertSame($before, $countQueries());
    }
}
