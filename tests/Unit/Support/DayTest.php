<?php

declare(strict_types=1);

namespace Tests\Unit\Support;

use App\Support\Day;
use PHPUnit\Framework\Attributes\TestWith;
use PHPUnit\Framework\TestCase;

final class DayTest extends TestCase
{
    public function test_it_reads_a_day_without_a_time(): void
    {
        $this->assertSame('2027-01-04 00:00:00', Day::fromText('2027-01-04')?->toDateTimeString());
    }

    #[TestWith([null])]
    #[TestWith([''])]
    #[TestWith(['morgen'])]
    #[TestWith(['2027-02-30'])]
    #[TestWith(['2027-1-4'])]
    public function test_it_ignores_text_that_is_not_an_existing_day(?string $text): void
    {
        $this->assertNull(Day::fromText($text));
    }
}
