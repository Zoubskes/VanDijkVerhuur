<?php

declare(strict_types=1);

namespace Tests\Feature\Reservations;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

final class CreateReservationPageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Wednesday.
        $this->travelTo('2027-01-06 09:00:00');
    }

    public function test_it_shows_who_occupies_the_machine_on_which_day(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2027-01-07', '2027-01-08')->create(['company_name' => 'Bouwbedrijf Jansen']);
        Reservation::factory()->for($machine)->during('2027-01-13', '2027-01-14')->cancelled()->create();

        $days = $this->calendarDays("/afspraken/nieuw?machine={$machine->id}");

        $this->assertCount(28, $days);
        $this->assertSame('2027-01-04', array_key_first($days));
        $this->assertSame(['past', null, false], $days['2027-01-05']);
        $this->assertSame(['open', null, true], $days['2027-01-06']);
        $this->assertSame(['occupied', 'Bouwbedrijf Jansen', true], $days['2027-01-07']);
        $this->assertSame(['closed', null, false], $days['2027-01-09']);
        $this->assertSame(['occupied', 'Bouwbedrijf Jansen', true], $days['2027-01-11'], 'Monday is the inspection day.');
        $this->assertSame(['open', null, true], $days['2027-01-12']);
        $this->assertSame(['open', null, true], $days['2027-01-13'], 'Cancelled.');
    }

    public function test_it_fills_in_the_machine_and_pickup_day_from_the_board(): void
    {
        $machine = Machine::factory()->create();

        $this->get("/afspraken/nieuw?machine={$machine->id}&ophaaldag=2027-02-10")->assertInertia(
            fn (AssertableInertia $page) => $page
                ->component('reservations/create')
                ->where('initialMachineId', $machine->id)
                ->where('initialPickupOn', '2027-02-10')
                ->where('calendar.days.0.date', '2027-02-08')
                ->where('calendar.previousFrom', '2027-01-25'),
        );
    }

    public function test_it_never_shows_weeks_that_are_over(): void
    {
        $this->get('/afspraken/nieuw?vanaf=2020-01-01')->assertInertia(
            fn (AssertableInertia $page) => $page
                ->where('calendar.days.0.date', '2027-01-04')
                ->where('calendar.previousFrom', null),
        );
    }

    public function test_it_ignores_nonsense_in_the_url(): void
    {
        $this->get('/afspraken/nieuw?machine[]=1&ophaaldag=morgen&vanaf=2027-02-30')->assertInertia(
            fn (AssertableInertia $page) => $page->where('initialMachineId', null)->where('initialPickupOn', null),
        );
        $this->get('/afspraken/nieuw?machine=999')->assertInertia(
            fn (AssertableInertia $page) => $page->where('initialMachineId', null),
        );
    }

    /**
     * @return array<string, array{string, string|null, bool}>
     */
    private function calendarDays(string $url): array
    {
        $days = $this->get($url)->inertiaProps('calendar.days');

        return array_combine(
            array_column($days, 'date'),
            array_map(fn (array $day): array => [$day['meaning'], $day['companyName'], $day['isSelectable']], $days),
        );
    }
}
