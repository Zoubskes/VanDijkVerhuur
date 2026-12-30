<?php

declare(strict_types=1);

namespace Tests\Feature\Reservations;

use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

final class CancelReservationTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_cancelled_reservation_stays_and_frees_the_machine(): void
    {
        $this->travelTo('2027-01-04 09:00:00');
        $reservation = Reservation::factory()->during('2027-01-05', '2027-01-07')->create();

        $this->put("/afspraken/{$reservation->id}/afzegging")->assertSessionHas('inertia.flash_data.messages.0.tone', 'success');

        $cancelled = $reservation->fresh();
        $this->assertSame('2027-01-04 09:00:00', $cancelled?->cancelled_at?->timezone('Europe/Amsterdam')->toDateTimeString());
        $this->assertSame($reservation->total_cents, $cancelled->total_cents);

        $this->post('/afspraken', [
            'machineId' => $reservation->machine_id,
            'pickupOn' => '2027-01-05',
            'returnOn' => '2027-01-07',
            'companyName' => 'Dakdekkers Verhoeven',
            'phone' => '06-555 01 213',
        ])->assertSessionHasNoErrors();
        $this->assertDatabaseCount('reservations', 2);
    }

    public function test_cancelling_is_possible_on_the_pickup_day_but_not_a_day_later(): void
    {
        $first = Reservation::factory()->during('2027-01-05', '2027-01-07')->create();
        $second = Reservation::factory()->during('2027-01-05', '2027-01-07')->create();

        $this->travelTo('2027-01-05 23:59:00');
        $this->put("/afspraken/{$first->id}/afzegging")->assertSessionHas('inertia.flash_data.messages.0.tone', 'success');

        $this->travelTo('2027-01-06 00:01:00');
        $this->put("/afspraken/{$second->id}/afzegging")->assertSessionHas('inertia.flash_data.messages.0.tone', 'danger');
        $this->assertNull($second->fresh()?->cancelled_at);
    }

    public function test_cancelling_twice_keeps_the_first_moment(): void
    {
        $this->travelTo('2027-01-04 09:00:00');
        $reservation = Reservation::factory()->during('2027-01-05', '2027-01-07')->create();
        $this->put("/afspraken/{$reservation->id}/afzegging");
        $firstMoment = $reservation->fresh()?->cancelled_at;

        $this->travelTo('2027-01-04 11:00:00');
        $this->put("/afspraken/{$reservation->id}/afzegging")->assertSessionHas('inertia.flash_data.messages.0.text', 'Deze afspraak was al afgezegd.');

        $this->assertEquals($firstMoment, $reservation->fresh()?->cancelled_at);
    }

    public function test_a_returned_machine_cannot_be_cancelled(): void
    {
        $this->travelTo('2027-01-05 09:00:00');
        $reservation = Reservation::factory()->during('2027-01-05', '2027-01-07')->returnedOn('2027-01-05')->create();

        $this->put("/afspraken/{$reservation->id}/afzegging")->assertSessionHas('inertia.flash_data.messages.0.tone', 'danger');

        $this->assertNull($reservation->fresh()?->cancelled_at);
    }

    public function test_an_unknown_reservation_gives_a_not_found_page(): void
    {
        $this->put('/afspraken/999/afzegging')->assertNotFound();
        $this->put('/afspraken/99999999999999999999/afzegging')->assertNotFound();
    }
}
