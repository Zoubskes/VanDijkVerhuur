<?php

declare(strict_types=1);

namespace App\Support;

use Carbon\CarbonImmutable;

/**
 * Knows on which days the yard is open. Public holidays count as workdays, which is an assumption
 * until the customer answers.
 */
final readonly class Workdays
{
    public function isWorkday(CarbonImmutable $day): bool
    {
        return ! $day->isWeekend();
    }

    /**
     * The first workday after the given day, never the day itself.
     */
    public function next(CarbonImmutable $day): CarbonImmutable
    {
        do {
            $day = $day->addDay();
        } while (! $this->isWorkday($day));

        return $day;
    }

    /**
     * The given day, or the Friday before when it falls in a weekend.
     */
    public function latestUpTo(CarbonImmutable $day): CarbonImmutable
    {
        while (! $this->isWorkday($day)) {
            $day = $day->subDay();
        }

        return $day;
    }

    /**
     * All workdays from the first day up to, but not including, the last.
     *
     * @return list<CarbonImmutable>
     */
    public function between(CarbonImmutable $from, CarbonImmutable $until): array
    {
        $days = [];

        for ($day = $from; $day->lessThan($until); $day = $day->addDay()) {
            if ($this->isWorkday($day)) {
                $days[] = $day;
            }
        }

        return $days;
    }
}
