import { useRef, useState, type KeyboardEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Legend } from '@/components/ui/legend';
import {
    dayOfMonth,
    formatDayRange,
    formatLongDay,
    formatWeekday,
    type Day,
} from '@/lib/day';
import { cn } from '@/lib/utils';

export type CalendarTone =
    | 'open'
    | 'included'
    | 'boundary'
    | 'attention'
    | 'unavailable'
    | 'conflict'
    | 'closed';

export type CalendarDay = {
    date: Day;
    tone: CalendarTone;
    /** What this day means, in one or two words. */
    note: string | null;
    isSelectable: boolean;
};

/** An empty string means that the day is not chosen yet, the same as in DateInput. */
export type DayRange = {
    start: Day;
    end: Day;
};

type CalendarStep = {
    label: string;
    /** Null when there is nothing to show in this direction. */
    onSelect: (() => void) | null;
};

type RangeCalendarProps = {
    label: string;
    /** Whole weeks that start on Monday. */
    days: CalendarDay[];
    value: DayRange;
    onValueChange: (value: DayRange) => void;
    previous: CalendarStep;
    next: CalendarStep;
    legend: { tone: CalendarTone; label: string }[];
};

const toneClasses: Record<CalendarTone, string> = {
    open: 'bg-white',
    included: 'bg-yellow',
    boundary: 'border-ink bg-white',
    attention: 'bg-inspection',
    unavailable: 'bg-danger-surface text-danger',
    conflict: 'bg-danger text-white',
    closed: 'hatched text-muted',
};

const daysPerWeek = 7;

/**
 * The first choice sets the start, the second the end. A third choice, or one before the start,
 * begins again.
 */
function extendRange(range: DayRange, day: Day): DayRange {
    const startsAgain = !range.start || range.end || day < range.start;

    return startsAgain
        ? { start: day, end: '' }
        : { start: range.start, end: day };
}

function targetIndex(key: string, index: number) {
    const weekday = index % daysPerWeek;

    switch (key) {
        case 'ArrowLeft':
            return index - 1;
        case 'ArrowRight':
            return index + 1;
        case 'ArrowUp':
            return index - daysPerWeek;
        case 'ArrowDown':
            return index + daysPerWeek;
        case 'Home':
            return index - weekday;
        case 'End':
            return index - weekday + daysPerWeek - 1;
        default:
            return null;
    }
}

/**
 * Use this to choose a first and last day when it matters what happens on the days in between.
 * It does not decide what a day means: the caller supplies a tone and a note per day.
 *
 * The calendar is one stop for the Tab key. Arrow keys move between days, Home and End within a week.
 * A day that cannot be chosen can still get focus, so a screen reader can tell why.
 */
export function RangeCalendar({
    label,
    days,
    value,
    onValueChange,
    previous,
    next,
    legend,
}: RangeCalendarProps) {
    const gridRef = useRef<HTMLDivElement>(null);
    const [focusedDay, setFocusedDay] = useState<Day | null>(null);

    const isVisible = (day: Day | null) =>
        days.some((candidate) => candidate.date === day);
    const tabStop =
        [focusedDay, value.start].find(isVisible) ??
        days.find((day) => day.isSelectable)?.date ??
        days[0]?.date;

    const moveFocus = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        const target = targetIndex(event.key, index);

        if (target === null) {
            return;
        }

        // Also at the edge of the calendar, because the page would scroll otherwise.
        event.preventDefault();
        gridRef.current
            ?.querySelector<HTMLButtonElement>(
                `[data-day="${days[target]?.date}"]`,
            )
            ?.focus();
    };

    if (days.length === 0) {
        return null;
    }

    return (
        <div
            role="group"
            aria-label={label}
            className="grid gap-3 rounded-panel bg-mist p-3.5"
        >
            <div className="flex items-center justify-between gap-2">
                <CalendarStepButton step={previous} />
                <p
                    aria-live="polite"
                    className="text-center font-display text-lg leading-none font-black md:text-2xl"
                >
                    {formatDayRange(days[0].date, days[days.length - 1].date)}
                </p>
                <CalendarStepButton step={next} />
            </div>
            <div ref={gridRef} className="grid grid-cols-7 gap-1.5">
                {days.slice(0, daysPerWeek).map((day) => (
                    <span
                        key={day.date}
                        aria-hidden="true"
                        className="text-center text-sm font-semibold text-muted"
                    >
                        {formatWeekday(day.date)}
                    </span>
                ))}
                {days.map((day, index) => {
                    const isChosen =
                        day.date === value.start || day.date === value.end;

                    return (
                        <button
                            key={day.date}
                            type="button"
                            data-day={day.date}
                            tabIndex={day.date === tabStop ? 0 : -1}
                            aria-label={[formatLongDay(day.date), day.note]
                                .filter(Boolean)
                                .join(', ')}
                            aria-pressed={isChosen}
                            aria-disabled={!day.isSelectable}
                            className={cn(
                                'grid min-h-13 content-between overflow-hidden rounded-control border-2 border-transparent px-1.5 py-1 text-left md:min-h-15.5',
                                toneClasses[day.tone],
                                isChosen && 'border-ink',
                                day.isSelectable
                                    ? 'cursor-pointer hover:border-ink'
                                    : 'cursor-not-allowed',
                                !day.isSelectable &&
                                    day.tone === 'open' &&
                                    'bg-transparent text-muted',
                            )}
                            onFocus={() => setFocusedDay(day.date)}
                            onKeyDown={(event) => moveFocus(event, index)}
                            onClick={() => {
                                if (day.isSelectable) {
                                    onValueChange(extendRange(value, day.date));
                                }
                            }}
                        >
                            <span className="font-display text-2xl leading-none font-black">
                                {dayOfMonth(day.date)}
                            </span>
                            <span className="truncate text-xs max-md:hidden">
                                {day.note}
                            </span>
                        </button>
                    );
                })}
            </div>
            <div className="md:hidden">
                <Legend
                    items={legend.map((item) => ({
                        label: item.label,
                        swatchClassName: toneClasses[item.tone],
                    }))}
                />
            </div>
        </div>
    );
}

function CalendarStepButton({ step }: { step: CalendarStep }) {
    return (
        <Button
            disabled={step.onSelect === null}
            onClick={() => step.onSelect?.()}
        >
            {step.label}
        </Button>
    );
}
