<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\MachineKind;
use App\Models\Machine;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Machine>
 */
final class MachineFactory extends Factory
{
    public function definition(): array
    {
        return [
            'name' => 'Minigraver 1,0 ton',
            'number' => fake()->unique()->bothify('MG-####'),
            'kind' => MachineKind::MiniExcavator,
            'daily_rate_cents' => 9000,
        ];
    }
}
