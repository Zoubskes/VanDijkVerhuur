<?php

declare(strict_types=1);

namespace Tests\Feature\Reservations;

use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;
use PHPUnit\Framework\Attributes\TestWith;
use Symfony\Component\HttpFoundation\Response;
use Tests\TestCase;

final class RegisterReturnTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Friday.
        $this->travelTo('2027-01-08 09:00:00');
    }

    /**
     * The agreed return day is Wednesday 6 January.
     */
    #[TestWith(['2027-01-05', '2027-01-06'], 'a day early')]
    #[TestWith(['2027-01-06', '2027-01-07'], 'as agreed')]
    #[TestWith(['2027-01-08', '2027-01-11'], 'late, before a weekend')]
    public function test_the_inspection_follows_the_actual_return(string $returnedOn, string $inspectionOn): void
    {
        $reservation = Reservation::factory()->during('2027-01-04', '2027-01-06')->create();

        $this->registerReturn($reservation, $returnedOn)->assertSessionHasNoErrors();

        $this->assertDatabaseHas('reservations', [
            'id' => $reservation->id,
            'return_on' => '2027-01-06',
            'returned_on' => $returnedOn,
            'blocked_until' => $inspectionOn,
            'total_cents' => $reservation->total_cents,
        ]);
    }

    public function test_an_early_return_makes_the_machine_available_earlier(): void
    {
        $reservation = Reservation::factory()->during('2027-01-04', '2027-01-15')->create();

        $this->registerReturn($reservation, '2027-01-08');

        // The inspection is on Monday 11 January.
        $this->post('/afspraken', [
            'machineId' => $reservation->machine_id,
            'pickupOn' => '2027-01-12',
            'returnOn' => '2027-01-13',
            'companyName' => 'Dakdekkers Verhoeven',
            'phone' => '06-555 01 213',
        ])->assertSessionHasNoErrors();
        $this->assertDatabaseCount('reservations', 2);
    }

    public function test_a_late_return_is_saved_and_warns_about_the_next_customer(): void
    {
        $reservation = Reservation::factory()->during('2027-01-04', '2027-01-05')->create();
        $next = Reservation::factory()->during('2027-01-07', '2027-01-12')->create([
            'machine_id' => $reservation->machine_id,
            'company_name' => 'Rioolservice Zuid',
            'phone' => '010-555 0190',
        ]);

        $response = $this->registerReturn($reservation, '2027-01-08');

        $response->assertSessionHasNoErrors();
        $response->assertSessionHas('inertia.flash_data.messages.0.tone', 'warning');
        $response->assertSessionHas('inertia.flash_data.messages.0.title', 'Bel Rioolservice Zuid, 010-555 0190');
        $response->assertSessionHas('inertia.flash_data.messages.0.text', 'De ophaaldag van deze machine is donderdag 7 januari, maar dan is de keuring nog niet klaar.');
        $this->assertDatabaseHas('reservations', ['id' => $reservation->id, 'returned_on' => '2027-01-08']);
        $this->assertNull($next->fresh()?->returned_on);
    }

    public function test_it_gives_no_warning_when_the_next_customer_can_continue(): void
    {
        $reservation = Reservation::factory()->during('2027-01-04', '2027-01-06')->create();
        Reservation::factory()->during('2027-01-12', '2027-01-13')->create(['machine_id' => $reservation->machine_id]);

        $this->registerReturn($reservation, '2027-01-08')->assertSessionMissing('inertia.flash_data.messages.1');
    }

    #[TestWith(['', 'Vul de dag in.'])]
    #[TestWith(['2027-01-11', 'Deze dag moet nog komen.'])]
    #[TestWith(['2027-01-02', 'In het weekend zijn we dicht. Kies een werkdag.'])]
    #[TestWith(['2027-01-01', 'Dit is vóór de ophaaldag, maandag 4 januari.'])]
    public function test_it_explains_an_impossible_day(string $day, string $message): void
    {
        $reservation = Reservation::factory()->during('2027-01-04', '2027-01-06')->create();

        $this->registerReturn($reservation, $day)->assertSessionHasErrors(['returnedOn' => $message]);

        $this->assertNull($reservation->fresh()?->returned_on);
    }

    public function test_it_refuses_a_reservation_that_is_not_with_the_customer(): void
    {
        $planned = Reservation::factory()->during('2027-01-11', '2027-01-12')->create();
        $cancelled = Reservation::factory()->during('2027-01-04', '2027-01-06')->cancelled()->create();
        $returned = Reservation::factory()->during('2027-01-04', '2027-01-06')->returnedOn('2027-01-05')->create();

        $this->registerReturn($planned, '2027-01-08')->assertSessionHasErrors(['returnedOn' => 'Deze machine is nog niet opgehaald.']);
        $this->registerReturn($cancelled, '2027-01-08')->assertSessionHasErrors(['returnedOn' => 'Deze afspraak is afgezegd.']);
        $this->registerReturn($returned, '2027-01-08')->assertSessionHasErrors(['returnedOn' => 'De terugkomst was al vastgelegd.']);
        $this->assertSame('2027-01-05', $returned->fresh()?->returned_on?->toDateString());
    }

    /**
     * @return TestResponse<Response>
     */
    private function registerReturn(Reservation $reservation, string $day): TestResponse
    {
        return $this->put("/afspraken/{$reservation->id}/terugkomst", ['returnedOn' => $day]);
    }
}
