import type { CalendarDay, CalendarTone } from '@/components/ui/range-calendar';
import type {
    DayMeaning,
    RentalPeriod,
    ReservationCalendarDay,
    ReservationQuote,
} from '@/features/reservations/types';

const presentation: Record<
    DayMeaning,
    { tone: CalendarTone; note: string | null }
> = {
    open: { tone: 'open', note: null },
    past: { tone: 'open', note: null },
    closed: { tone: 'closed', note: 'Dicht' },
    occupied: { tone: 'unavailable', note: 'Bezet' },
    paid: { tone: 'included', note: 'Betaald' },
    paid_return: { tone: 'included', note: 'Betaald, terug' },
    return: { tone: 'boundary', note: 'Terug' },
    inspection: { tone: 'attention', note: 'Keuring' },
    conflict: { tone: 'conflict', note: 'Bezet' },
};

export const calendarLegend: { tone: CalendarTone; label: string }[] = [
    { tone: 'included', label: 'Betaald' },
    { tone: 'boundary', label: 'Terug' },
    { tone: 'attention', label: 'Keuring' },
    { tone: 'unavailable', label: 'Bezet' },
    { tone: 'conflict', label: 'Botst met je keuze' },
    { tone: 'closed', label: 'Dicht' },
];

/**
 * Lays the meaning of the chosen period over the calendar. The server decides both.
 */
export function toCalendarDays(
    days: ReservationCalendarDay[],
    quote: ReservationQuote | null,
    period: RentalPeriod,
): CalendarDay[] {
    return days.map((day) => {
        const { meaning, companyName } =
            quote?.days.find((quoted) => quoted.date === day.date) ?? day;
        const { tone, note } = presentation[meaning];
        const isOnlyPickup =
            !quote && meaning === 'open' && day.date === period.pickupOn;

        return {
            date: day.date,
            tone: isOnlyPickup ? 'included' : tone,
            note: isOnlyPickup
                ? 'Ophalen'
                : meaning === 'occupied'
                  ? companyName
                  : note,
            isSelectable: day.isSelectable,
        };
    });
}
