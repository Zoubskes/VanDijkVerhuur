<?php

declare(strict_types=1);

namespace Tests\Feature\Reservations;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Testing\TestResponse;
use PHPUnit\Framework\Attributes\DataProvider;
use Symfony\Component\HttpFoundation\Response;
use Tests\TestCase;

final class StoreReservationTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        // Monday.
        $this->travelTo('2027-01-04 09:00:00');
    }

    public function test_it_saves_a_reservation_with_the_agreed_price_and_inspection_day(): void
    {
        $machine = Machine::factory()->create(['daily_rate_cents' => 9000]);

        $response = $this->reserve($machine, '2027-01-04', '2027-01-07');

        $response->assertRedirectToRoute('machines.index', ['vanaf' => '2027-01-04']);
        $response->assertSessionHasNoErrors();
        $response->assertSessionHas(
            'inertia.flash_data.messages.0.text',
            "Minigraver 1,0 ton voor Dakdekkers Verhoeven, van maandag 4 januari tot en met donderdag 7 januari. Totaal €\u{A0}270.",
        );
        $this->assertDatabaseHas('reservations', [
            'machine_id' => $machine->id,
            'company_name' => 'Dakdekkers Verhoeven',
            'phone' => '06-555 01 213',
            'pickup_on' => '2027-01-04',
            'return_on' => '2027-01-07',
            'blocked_until' => '2027-01-08',
            'daily_rate_cents' => 9000,
            'total_cents' => 27000,
        ]);
    }

    #[DataProvider('periodsNextToAnotherReservation')]
    public function test_it_only_accepts_days_on_which_the_machine_is_free(string $existingPickup, string $existingReturn, string $pickupOn, string $returnOn, bool $isAllowed): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during($existingPickup, $existingReturn)->create();

        $response = $this->reserve($machine, $pickupOn, $returnOn);

        $isAllowed ? $response->assertSessionHasNoErrors() : $response->assertSessionHasErrors('machineId');
        $this->assertDatabaseCount('reservations', $isAllowed ? 2 : 1);
    }

    /**
     * @return array<string, array{string, string, string, string, bool}>
     */
    public static function periodsNextToAnotherReservation(): array
    {
        return [
            'pickup on the inspection day' => ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', false],
            'pickup on the day after the inspection' => ['2027-01-04', '2027-01-05', '2027-01-07', '2027-01-08', true],
            'pickup on monday after a friday return' => ['2027-01-07', '2027-01-08', '2027-01-11', '2027-01-12', false],
            'pickup on tuesday after a friday return' => ['2027-01-07', '2027-01-08', '2027-01-12', '2027-01-13', true],
            'own inspection on the next pickup day' => ['2027-01-13', '2027-01-14', '2027-01-11', '2027-01-12', false],
            'own inspection just before the next pickup' => ['2027-01-14', '2027-01-15', '2027-01-11', '2027-01-12', true],
            'inside a longer rental' => ['2027-01-11', '2027-01-15', '2027-01-12', '2027-01-13', false],
            'around a shorter rental' => ['2027-01-12', '2027-01-13', '2027-01-11', '2027-01-15', false],
        ];
    }

    public function test_it_tells_who_has_the_machine_and_when(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-07')->create(['company_name' => 'Bouwbedrijf Jansen']);

        $this->reserve($machine, '2027-01-05', '2027-01-06')->assertSessionHasErrors([
            'machineId' => 'Deze machine is bezet door Bouwbedrijf Jansen van maandag 4 januari tot en met donderdag 7 januari. De keuring is vrijdag 8 januari.',
        ]);
    }

    public function test_another_machine_stays_available(): void
    {
        Reservation::factory()->during('2027-01-04', '2027-01-07')->create();

        $this->reserve(Machine::factory()->create(), '2027-01-04', '2027-01-07')->assertSessionHasNoErrors();
    }

    /**
     * Returned last Thursday was agreed, but the machine is still gone on Monday.
     */
    public function test_an_overdue_machine_is_blocked_up_to_and_including_the_next_workday(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2026-12-28', '2026-12-31')->create();

        $this->reserve($machine, '2027-01-05', '2027-01-06')->assertSessionHasErrors('machineId');
        $this->reserve($machine, '2027-01-06', '2027-01-07')->assertSessionHasNoErrors();
    }

    public function test_a_machine_that_came_back_late_is_blocked_during_the_actual_inspection(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2026-12-28', '2026-12-29')->returnedOn('2027-01-04')->create();

        $this->reserve($machine, '2027-01-05', '2027-01-06')->assertSessionHasErrors('machineId');
        $this->reserve($machine, '2027-01-06', '2027-01-07')->assertSessionHasNoErrors();
    }

    public function test_a_second_click_does_not_create_a_second_reservation(): void
    {
        $machine = Machine::factory()->create();

        $this->reserve($machine, '2027-01-04', '2027-01-05')->assertSessionHasNoErrors();
        $this->reserve($machine, '2027-01-04', '2027-01-05')->assertSessionHasErrors('machineId');

        $this->assertDatabaseCount('reservations', 1);
    }

    /**
     * @param  array<string, mixed>  $input
     */
    #[DataProvider('invalidInput')]
    public function test_it_explains_invalid_input_at_the_field(array $input, string $field, string $message): void
    {
        $machine = Machine::factory()->create();

        $this->reserve($machine, '2027-01-04', '2027-01-07', $input)->assertSessionHasErrors([$field => $message]);

        $this->assertDatabaseCount('reservations', 0);
    }

    /**
     * @return array<string, array{array<string, mixed>, string, string}>
     */
    public static function invalidInput(): array
    {
        $weekend = 'In het weekend zijn we dicht. Kies een werkdag.';

        return [
            'no machine' => [['machineId' => ''], 'machineId', 'Kies een machine.'],
            'machine is a list' => [['machineId' => ['1']], 'machineId', 'Kies een machine.'],
            'no pickup day' => [['pickupOn' => ''], 'pickupOn', 'Vul de ophaaldag in.'],
            'pickup in the past' => [['pickupOn' => '2027-01-01'], 'pickupOn', 'Deze dag is al voorbij. Kies vandaag of later.'],
            'pickup on saturday' => [['pickupOn' => '2027-01-09', 'returnOn' => '2027-01-11'], 'pickupOn', $weekend],
            'return on sunday' => [['returnOn' => '2027-01-10'], 'returnOn', $weekend],
            'return before pickup' => [['pickupOn' => '2027-01-06', 'returnOn' => '2027-01-05'], 'returnOn', 'Terugbrengen kan niet vóór het ophalen.'],
            'not a day' => [['returnOn' => 'morgen'], 'returnOn', 'Vul een geldige dag in.'],
            'far future' => [['returnOn' => '9998-01-05'], 'returnOn', 'Kies een dag binnen twee jaar.'],
            'no company name' => [['companyName' => ''], 'companyName', 'Vul de bedrijfsnaam in.'],
            'only spaces' => [['companyName' => '   '], 'companyName', 'Vul de bedrijfsnaam in.'],
            'long company name' => [['companyName' => str_repeat('a', 256)], 'companyName', 'Deze bedrijfsnaam is te lang.'],
            'no phone' => [['phone' => ''], 'phone', 'Vul het telefoonnummer in.'],
        ];
    }

    public function test_a_price_increase_does_not_change_an_existing_reservation(): void
    {
        $machine = Machine::factory()->create(['daily_rate_cents' => 9000]);
        $this->reserve($machine, '2027-01-04', '2027-01-07');

        $machine->update(['daily_rate_cents' => 9900]);

        $this->assertDatabaseHas('reservations', ['daily_rate_cents' => 9000, 'total_cents' => 27000]);
    }

    public function test_an_unknown_machine_gives_a_not_found_page(): void
    {
        $machine = Machine::factory()->make(['id' => 999]);

        $this->reserve($machine, '2027-01-04', '2027-01-07')->assertNotFound();
    }

    /**
     * @param  array<string, mixed>  $input
     * @return TestResponse<Response>
     */
    private function reserve(Machine $machine, string $pickupOn, string $returnOn, array $input = []): TestResponse
    {
        return $this->post('/afspraken', [
            'machineId' => $machine->id,
            'pickupOn' => $pickupOn,
            'returnOn' => $returnOn,
            'companyName' => 'Dakdekkers Verhoeven',
            'phone' => '06-555 01 213',
            ...$input,
        ]);
    }
}
