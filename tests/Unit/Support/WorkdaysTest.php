<?php

declare(strict_types=1);

namespace Tests\Unit\Support;

use App\Support\Day;
use App\Support\Workdays;
use Carbon\CarbonImmutable;
use PHPUnit\Framework\Attributes\DataProvider;
use PHPUnit\Framework\TestCase;

final class WorkdaysTest extends TestCase
{
    #[DataProvider('nextWorkdays')]
    public function test_it_finds_the_first_workday_after_a_day(string $day, string $expected): void
    {
        $this->assertSame($expected, Day::toText((new Workdays)->next(CarbonImmutable::parse($day))));
    }

    /**
     * @return array<string, array{string, string}>
     */
    public static function nextWorkdays(): array
    {
        return [
            'tuesday' => ['2027-01-05', '2027-01-06'],
            'friday skips the weekend' => ['2027-01-08', '2027-01-11'],
            'saturday' => ['2027-01-09', '2027-01-11'],
        ];
    }

    public function test_it_finds_the_friday_before_a_weekend(): void
    {
        $workdays = new Workdays;

        $this->assertSame('2027-01-08', Day::toText($workdays->latestUpTo(CarbonImmutable::parse('2027-01-10'))));
        $this->assertSame('2027-01-08', Day::toText($workdays->latestUpTo(CarbonImmutable::parse('2027-01-08'))));
    }
}
