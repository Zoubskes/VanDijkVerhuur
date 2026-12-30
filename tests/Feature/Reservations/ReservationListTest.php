<?php

declare(strict_types=1);

namespace Tests\Feature\Reservations;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class ReservationListTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Wednesday.
        $this->travelTo('2027-01-06 09:00:00');
    }

    public function test_every_reservation_has_one_state_and_only_the_allowed_actions(): void
    {
        $this->create('Gepland', '2027-01-07', '2027-01-08');
        $this->create('Loopt vandaag', '2027-01-06', '2027-01-07');
        $this->create('Loopt langer', '2027-01-05', '2027-01-06');
        $this->create('Te laat', '2027-01-04', '2027-01-05');
        Reservation::factory()->during('2027-01-01', '2027-01-04')->returnedOn('2027-01-05')->create(['company_name' => 'Terug']);
        Reservation::factory()->during('2026-12-31', '2027-01-04')->cancelled()->create(['company_name' => 'Afgezegd']);

        $rows = $this->get('/afspraken')->inertiaProps('list.reservations');

        $this->assertSame([
            ['Gepland', 'planned', true, false],
            ['Loopt vandaag', 'running', true, true],
            ['Loopt langer', 'running', false, true],
            ['Te laat', 'late', false, true],
            ['Terug', 'returned', false, false],
            ['Afgezegd', 'cancelled', false, false],
        ], array_map(fn (array $row): array => [$row['companyName'], $row['state'], $row['canCancel'], $row['canRegisterReturn']], $rows));
        $this->assertSame('2027-01-04', $rows[4]['returnOn']);
        $this->assertSame('2027-01-05', $rows[4]['returnedOn']);
        $this->assertSame('2027-01-06', $rows[2]['latestReturnDay']);
    }

    public function test_it_searches_customer_phone_and_machine_and_filters_on_state(): void
    {
        $machine = Machine::factory()->create(['name' => 'Knikmops 1,2 ton', 'number' => 'KM-012']);
        Reservation::factory()->for($machine)->during('2027-01-07', '2027-01-08')->create(['company_name' => 'Dakdekkers Verhoeven', 'phone' => '06-555 01 213']);
        $this->create('Bouwbedrijf Jansen', '2027-01-05', '2027-01-06');

        foreach (['verhoeven', '01 213', 'knikmops', 'km-012'] as $search) {
            $this->assertSame(['Dakdekkers Verhoeven'], $this->companies(['zoek' => $search]), $search);
        }

        $this->assertSame([], $this->companies(['zoek' => '%']), 'A percent sign is ordinary text.');
        $this->assertSame(['Bouwbedrijf Jansen'], $this->companies(['stand' => 'running']));
        $this->assertSame([], $this->companies(['stand' => 'running', 'zoek' => 'verhoeven']));
        $this->assertCount(2, $this->companies(['stand' => 'onzin']));
        $this->assertEquals(['planned' => 1, 'running' => 1], $this->get('/afspraken?stand=running')->inertiaProps('list.stateCounts'));
    }

    public function test_it_shows_25_reservations_per_page(): void
    {
        Reservation::factory()->count(26)->create();

        $this->assertCount(25, $this->companies([]));
        $this->assertCount(1, $this->companies(['pagina' => 2]));
        $this->assertCount(1, $this->companies(['pagina' => 99]), 'A page that does not exist shows the last one.');
    }

    private function create(string $companyName, string $pickupOn, string $returnOn): void
    {
        Reservation::factory()->during($pickupOn, $returnOn)->create(['company_name' => $companyName]);
    }

    /**
     * @param  array<string, string|int>  $query
     * @return list<string>
     */
    private function companies(array $query): array
    {
        return array_column($this->get('/afspraken?'.http_build_query($query))->inertiaProps('list.reservations'), 'companyName');
    }
}
