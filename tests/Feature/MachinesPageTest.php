<?php

declare(strict_types=1);

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia;
use Tests\TestCase;

final class MachinesPageTest extends TestCase
{
    public function test_it_opens_the_machines_page_as_the_start_page(): void
    {
        $response = $this->get('/');

        $response->assertOk();
        $response->assertInertia(fn (AssertableInertia $page) => $page->component('machines/index'));
    }
}
