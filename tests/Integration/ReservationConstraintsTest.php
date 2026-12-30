<?php

declare(strict_types=1);

namespace Tests\Integration;

use App\Models\Machine;
use App\Models\Reservation;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

/**
 * Writes straight to the database, as a mistake in the application would.
 */
final class ReservationConstraintsTest extends TestCase
{
    use RefreshDatabase;

    public function test_the_database_refuses_two_customers_for_the_same_days(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-05')->create();

        $this->expectException(QueryException::class);
        $this->expectExceptionMessage('reservations_no_overlap');

        // Wednesday 6 January is the inspection day of the first reservation.
        Reservation::factory()->for($machine)->during('2027-01-06', '2027-01-07')->create();
    }

    public function test_the_database_allows_the_day_after_the_inspection(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-05')->create();
        Reservation::factory()->for($machine)->during('2027-01-07', '2027-01-08')->create();

        $this->assertDatabaseCount('reservations', 2);
    }

    public function test_the_database_ignores_cancelled_and_returned_reservations(): void
    {
        $machine = Machine::factory()->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-08')->cancelled()->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-05')->returnedOn('2027-01-07')->create();
        Reservation::factory()->for($machine)->during('2027-01-04', '2027-01-08')->create();

        $this->assertDatabaseCount('reservations', 3);
    }

    /**
     * @param  array<string, mixed>  $attributes
     */
    #[DataProvider('invalidReservations')]
    public function test_the_database_refuses_an_impossible_reservation(array $attributes): void
    {
        $this->expectException(QueryException::class);

        Reservation::factory()->create($attributes);
    }

    /**
     * @return array<string, array{array<string, mixed>}>
     */
    public static function invalidReservations(): array
    {
        return [
            'blank company name' => [['company_name' => '  ']],
            'blank phone' => [['phone' => '']],
            'weekend' => [['return_on' => '2027-01-09', 'blocked_until' => '2027-01-11']],
            'return before pickup' => [['return_on' => '2027-01-01']],
            'no inspection day' => [['blocked_until' => '2027-01-05']],
            'free of charge' => [['total_cents' => 0]],
            'cancelled and returned' => [['returned_on' => '2027-01-05', 'cancelled_at' => '2027-01-04 10:00:00']],
        ];
    }
}
