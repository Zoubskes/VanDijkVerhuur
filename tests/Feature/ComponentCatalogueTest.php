<?php

declare(strict_types=1);

namespace Tests\Feature;

use Tests\TestCase;

final class ComponentCatalogueTest extends TestCase
{
    public function test_it_does_not_offer_the_catalogue_outside_a_local_machine(): void
    {
        $this->get('/componenten')->assertNotFound();
    }
}
