<?php

declare(strict_types=1);

namespace App\Support;

use Carbon\CarbonImmutable;

/**
 * Converts a day without a time to and from the text the browser and database use.
 */
final class Day
{
    private const string FORMAT = 'Y-m-d';

    public static function toText(CarbonImmutable $day): string
    {
        return $day->format(self::FORMAT);
    }

    /**
     * Returns null for anything that is not an existing day, because the text can come from a URL.
     */
    public static function fromText(?string $text): ?CarbonImmutable
    {
        if ($text === null || ! CarbonImmutable::hasFormat($text, self::FORMAT)) {
            return null;
        }

        $day = CarbonImmutable::createFromFormat('!'.self::FORMAT, $text);

        // PHP turns 30 February into 2 March instead of refusing it.
        return $day !== null && self::toText($day) === $text ? $day : null;
    }
}
