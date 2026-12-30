<?php

declare(strict_types=1);

namespace Tests\Feature;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class YardListTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Wednesday.
        $this->travelTo('2027-01-06 09:00:00');
    }

    public function test_it_tells_what_leaves_and_returns_today_and_what_is_late(): void
    {
        $this->create('Weg', '2027-01-06', '2027-01-08');
        $this->create('Terug', '2027-01-04', '2027-01-06');
        $this->create('Zelfde dag', '2027-01-06', '2027-01-06');
        $this->create('Te laat', '2027-01-04', '2027-01-05');
        $this->create('Morgen', '2027-01-07', '2027-01-08');
        Reservation::factory()->during('2027-01-06', '2027-01-06')->cancelled()->create(['company_name' => 'Afgezegd']);
        Reservation::factory()->during('2027-01-04', '2027-01-05')->returnedOn('2027-01-05')->create(['company_name' => 'Al terug']);

        $list = $this->get('/terrein')->inertiaProps('list');

        $this->assertEqualsCanonicalizing(['Weg', 'Zelfde dag'], array_column($list['pickups'], 'companyName'));
        $this->assertEqualsCanonicalizing(['Terug', 'Zelfde dag'], array_column($list['returns'], 'companyName'));
        $this->assertSame(['Te laat'], array_column($list['late'], 'companyName'));
        $this->assertFalse($list['isClosed']);
    }

    public function test_it_warns_about_a_machine_that_must_leave_but_is_not_ready(): void
    {
        [$away, $inspection, $ready] = Machine::factory()->count(3)->create()->all();
        Reservation::factory()->for($away)->during('2026-12-30', '2027-01-04')->create();
        Reservation::factory()->for($inspection)->during('2026-12-30', '2027-01-04')->returnedOn('2027-01-05')->create();
        foreach ([$away, $inspection, $ready] as $machine) {
            Reservation::factory()->for($machine)->during('2027-01-06', '2027-01-07')->create();
        }

        $list = $this->get('/terrein')->inertiaProps('list');

        $this->assertSame([$away->id], $list['notReturnedMachineIds']);
        $this->assertSame([$inspection->id], $list['inInspectionMachineIds']);
    }

    public function test_late_machines_stay_visible_in_the_weekend(): void
    {
        $this->create('Te laat', '2027-01-04', '2027-01-05');
        $this->travelTo('2027-01-09 09:00:00');

        $list = $this->get('/terrein')->inertiaProps('list');

        $this->assertTrue($list['isClosed']);
        $this->assertCount(1, $list['late']);
    }

    private function create(string $companyName, string $pickupOn, string $returnOn): void
    {
        Reservation::factory()->during($pickupOn, $returnOn)->create(['company_name' => $companyName]);
    }
}
