<?php

declare(strict_types=1);

namespace Tests\Integration;

use App\Data\Reservations\CreateReservationData;
use App\Data\Reservations\RentalPeriodData;
use App\Models\Machine;
use App\Services\Reservations\ReservationService;
use Carbon\CarbonImmutable;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\DatabaseTruncation;
use Illuminate\Support\Facades\Config;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

final class ReservationLockTest extends TestCase
{
    use DatabaseTruncation;

    /**
     * This test cannot run in a transaction, so it has to clean up for the tests that do.
     */
    protected function tearDown(): void
    {
        $this->truncateDatabaseTables();

        parent::tearDown();
    }

    /**
     * A second connection plays the colleague who is saving at the same moment. Without the lock the
     * service would not wait and could overlook the reservation of that colleague.
     */
    public function test_saving_waits_while_a_colleague_has_the_machine_locked(): void
    {
        $this->travelTo('2027-01-04 09:00:00');
        $machine = Machine::factory()->create();

        Config::set('database.connections.colleague', Config::array('database.connections.pgsql'));
        $colleague = DB::connection('colleague');
        $colleague->beginTransaction();
        $colleague->table('machines')->where('id', $machine->id)->lockForUpdate()->first();
        DB::statement("SET lock_timeout = '200ms'");

        try {
            app(ReservationService::class)->reserve(new CreateReservationData(
                new RentalPeriodData($machine->id, CarbonImmutable::parse('2027-01-04'), CarbonImmutable::parse('2027-01-05')),
                'Bouwbedrijf Jansen',
                '0187-555 021',
            ));
            $this->fail('The service did not wait for the lock.');
        } catch (QueryException $exception) {
            $this->assertSame('55P03', $exception->getCode());
        } finally {
            $colleague->rollBack();
            DB::purge('colleague');
            DB::statement('SET lock_timeout = 0');
        }

        $this->assertDatabaseCount('reservations', 0);
    }
}
