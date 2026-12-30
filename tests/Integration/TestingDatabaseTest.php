<?php

declare(strict_types=1);

namespace Tests\Integration;

use Illuminate\Support\Facades\DB;
use Tests\TestCase;

final class TestingDatabaseTest extends TestCase
{
    /**
     * Tests empty their database. Running them on the demo database would erase it.
     */
    public function test_it_uses_the_separate_testing_database(): void
    {
        $this->assertSame('vandijk_testing', DB::scalar('select current_database()'));
    }

    /**
     * The overlap rule depends on PostgreSQL, so another database would make later tests meaningless.
     */
    public function test_it_runs_on_postgresql_18(): void
    {
        $this->assertStringStartsWith('18', (string) DB::scalar('show server_version'));
    }
}
