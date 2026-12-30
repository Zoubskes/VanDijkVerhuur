/**
 * A day without a time, such as 2027-01-04. As text it sorts and compares in the right order.
 */
export type Day = string;

/**
 * Reads and formats in UTC. A local midnight could show the day before or after.
 */
const toDate = (day: Day) => new Date(`${day}T00:00:00Z`);

const formatter = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('nl-NL', { ...options, timeZone: 'UTC' });

const weekdayFormat = formatter({ weekday: 'short' });
const longFormat = formatter({
    weekday: 'long',
    day: 'numeric',
    month: 'long',
});
const shortWeekdayFormat = formatter({
    weekday: 'short',
    day: 'numeric',
    month: 'short',
});
const shortFormat = formatter({ day: 'numeric', month: 'short' });

/** 4 */
export const dayOfMonth = (day: Day) => toDate(day).getUTCDate();

/** ma */
export const formatWeekday = (day: Day) => weekdayFormat.format(toDate(day));

/** maandag 4 januari */
export const formatLongDay = (day: Day) => longFormat.format(toDate(day));

/** ma 4 jan */
export const formatShortDay = (day: Day) =>
    shortWeekdayFormat.format(toDate(day));

/** 28 dec – 24 jan */
export const formatDayRange = (first: Day, last: Day) =>
    shortFormat.formatRange(toDate(first), toDate(last));

export function addDays(day: Day, amount: number): Day {
    const date = toDate(day);
    date.setUTCDate(date.getUTCDate() + amount);

    return date.toISOString().slice(0, 10);
}
