import { useState } from 'react';
import {
    RangeCalendar,
    type CalendarDay,
    type DayRange,
} from '@/components/ui/range-calendar';
import { addDays, type Day } from '@/lib/day';

const firstMonday = '2027-01-04';

/**
 * Made-up meanings. On a real page the server decides what a day means.
 */
function describeDay(date: Day, index: number, range: DayRange): CalendarDay {
    if (index % 7 > 4) {
        return { date, tone: 'closed', note: 'Dicht', isSelectable: false };
    }

    if (date === '2027-01-12' || date === '2027-01-13') {
        const isInRange = date >= range.start && date <= range.end;

        return {
            date,
            tone: isInRange ? 'conflict' : 'unavailable',
            note: 'Bezet',
            isSelectable: true,
        };
    }

    if (range.end && date === range.end) {
        return { date, tone: 'boundary', note: 'Einde', isSelectable: true };
    }

    if (date === range.start || (date > range.start && date < range.end)) {
        return { date, tone: 'included', note: 'Gekozen', isSelectable: true };
    }

    return { date, tone: 'open', note: null, isSelectable: true };
}

export function RangeCalendarExample() {
    const [range, setRange] = useState<DayRange>({
        start: '2027-01-05',
        end: '2027-01-07',
    });
    const [weekOffset, setWeekOffset] = useState(0);

    const days = Array.from({ length: 28 }, (_, index) =>
        describeDay(addDays(firstMonday, weekOffset * 7 + index), index, range),
    );

    return (
        <RangeCalendar
            label="Voorbeeldkalender"
            days={days}
            value={range}
            onValueChange={setRange}
            previous={{
                label: 'Eerder',
                onSelect:
                    weekOffset === 0
                        ? null
                        : () => setWeekOffset(weekOffset - 2),
            }}
            next={{
                label: 'Later',
                onSelect: () => setWeekOffset(weekOffset + 2),
            }}
            legend={[
                { tone: 'included', label: 'Gekozen' },
                { tone: 'boundary', label: 'Einde' },
                { tone: 'unavailable', label: 'Bezet' },
                { tone: 'closed', label: 'Dicht' },
            ]}
        />
    );
}
