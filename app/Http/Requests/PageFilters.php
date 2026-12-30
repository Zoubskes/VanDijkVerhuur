<?php

declare(strict_types=1);

namespace App\Http\Requests;

use App\Support\Day;
use Carbon\CarbonImmutable;
use Illuminate\Http\Request;

/**
 * Reads filters from the URL. Anyone can change a URL, so a value that makes no sense is ignored
 * instead of answered with an error page.
 */
final readonly class PageFilters
{
    public function __construct(private Request $request) {}

    public function text(string $name): string
    {
        $value = $this->request->query($name);

        return is_string($value) ? mb_substr(trim($value), 0, 100) : '';
    }

    public function day(string $name): ?CarbonImmutable
    {
        return Day::fromText($this->text($name));
    }

    public function number(string $name): ?int
    {
        return filter_var($this->text($name), FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]) ?: null;
    }
}
