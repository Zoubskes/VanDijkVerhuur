<?php

declare(strict_types=1);

namespace App\Rules;

use App\Support\Day;
use App\Support\Workdays;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;

final readonly class Workday implements ValidationRule
{
    public function __construct(private Workdays $workdays = new Workdays) {}

    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $day = is_string($value) ? Day::fromText($value) : null;

        if ($day === null || ! $this->workdays->isWorkday($day)) {
            $fail('In het weekend zijn we dicht. Kies een werkdag.');
        }
    }
}
