<?php

declare(strict_types=1);

namespace Tests\Integration;

use Database\Seeders\DatabaseSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\TestWith;
use Tests\TestCase;

final class DatabaseSeederTest extends TestCase
{
    use RefreshDatabase;

    /**
     * The demo can be on any day, so the made-up reservations may never overlap or fall in a weekend.
     */
    #[TestWith(['2027-01-04'])]
    #[TestWith(['2027-01-06'])]
    #[TestWith(['2027-01-08'])]
    #[TestWith(['2027-01-09'])]
    #[TestWith(['2027-01-10'])]
    public function test_the_demo_data_fits_on_any_day(string $today): void
    {
        $this->travelTo($today);

        $this->seed(DatabaseSeeder::class);

        $this->assertDatabaseCount('machines', 14);
        $this->assertDatabaseCount('reservations', 15);
    }
}
