import type { ReactNode } from 'react';
import { Legend } from '@/components/ui/legend';
import { dayOfMonth, formatDayRange, formatWeekday, type Day } from '@/lib/day';
import { cn } from '@/lib/utils';

export type TimelineTone = 'active' | 'upcoming' | 'finished' | 'problem';

export type TimelineDay = {
    date: Day;
    isClosed: boolean;
    isToday: boolean;
};

export type TimelineBar = {
    id: number;
    start: Day;
    /** The last day of the bar, including the closing part. */
    end: Day;
    label: string;
    /** Everything the bar shows with its position and colour, for a screen reader and as tooltip. */
    description: string;
    tone: TimelineTone;
    /** A different part at the end of the bar, from this day up to and including the end. */
    closing: { start: Day; label: string } | null;
    /** Draws attention to a bar that was just added. */
    isHighlighted?: boolean;
};

type TimelineBoardProps<Row> = {
    label: string;
    days: TimelineDay[];
    rows: Row[];
    getRowKey: (row: Row) => string | number;
    renderRowHeader: (row: Row) => ReactNode;
    getBars: (row: Row) => TimelineBar[];
    onBarSelect: (bar: TimelineBar) => void;
    onDaySelect: (row: Row, day: Day) => void;
    isDaySelectable: (day: TimelineDay) => boolean;
    legend: { tone: TimelineTone | 'closing'; label: string }[];
};

type PlacedBar = {
    bar: TimelineBar;
    /** Zero-based positions within the visible days. */
    from: number;
    to: number;
    lane: number;
};

const toneClasses: Record<TimelineTone | 'closing', string> = {
    active: 'bg-petrol text-white',
    upcoming: 'bg-sky text-ink',
    finished: 'bg-finished text-ink',
    problem: 'bg-danger text-white',
    closing: 'bg-inspection text-ink',
};

const rowClasses =
    'grid grid-cols-[150px_minmax(0,1fr)] md:grid-cols-[272px_minmax(0,1fr)]';

/**
 * Cuts bars off at the visible days and puts bars that overlap below each other, so none is hidden.
 */
function placeBars(bars: TimelineBar[], days: TimelineDay[]): PlacedBar[] {
    const first = days[0].date;
    const last = days[days.length - 1].date;
    const position = (day: Day) =>
        days.findIndex((candidate) => candidate.date === day);
    const laneEnds: number[] = [];

    return bars
        .filter((bar) => bar.start <= last && bar.end >= first)
        .sort((a, b) => a.start.localeCompare(b.start) || a.id - b.id)
        .map((bar) => {
            const from = bar.start < first ? 0 : position(bar.start);
            const to = bar.end > last ? days.length - 1 : position(bar.end);
            const freeLane = laneEnds.findIndex((end) => end < from);
            const lane = freeLane === -1 ? laneEnds.length : freeLane;
            laneEnds[lane] = to;

            return { bar, from, to, lane };
        });
}

/**
 * Use this to show what occupies several rows over a number of days. The caller supplies the bars
 * with their meaning, this component only places them.
 *
 * Clicking an empty day is a shortcut for the mouse. Offer the same action elsewhere for the keyboard,
 * because hundreds of tab stops would make the board unusable.
 */
export function TimelineBoard<Row>({
    label,
    days,
    rows,
    getRowKey,
    renderRowHeader,
    getBars,
    onBarSelect,
    onDaySelect,
    isDaySelectable,
    legend,
}: TimelineBoardProps<Row>) {
    if (days.length === 0) {
        return null;
    }

    const dayColumns = {
        gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
    };

    return (
        <div className="grid gap-4">
            <div
                role="region"
                aria-label={label}
                // Focusable, so the keyboard can scroll sideways.
                tabIndex={0}
                className="overflow-x-auto rounded-panel bg-mist p-2"
            >
                <div className="min-w-270">
                    <div aria-hidden="true" className={rowClasses}>
                        <div className="sticky left-0 z-10 self-center bg-mist px-3 font-bold">
                            {formatDayRange(
                                days[0].date,
                                days[days.length - 1].date,
                            )}
                        </div>
                        <div className="grid" style={dayColumns}>
                            {days.map((day) => (
                                <div
                                    key={day.date}
                                    className={cn(
                                        'grid justify-items-center gap-0.5 rounded-badge py-2 text-xs leading-none',
                                        day.isToday
                                            ? 'bg-yellow'
                                            : 'text-muted',
                                    )}
                                >
                                    {formatWeekday(day.date)}
                                    <span className="font-display text-xl leading-none font-black text-ink">
                                        {dayOfMonth(day.date)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <ul>
                        {rows.map((row) => {
                            const placedBars = placeBars(getBars(row), days);

                            return (
                                <li
                                    key={getRowKey(row)}
                                    className={cn(
                                        rowClasses,
                                        'mt-1 rounded-control bg-white',
                                    )}
                                >
                                    <div className="sticky left-0 z-10 rounded-control bg-white px-3 py-2">
                                        {renderRowHeader(row)}
                                    </div>
                                    <div
                                        className="grid auto-rows-[minmax(44px,1fr)]"
                                        style={dayColumns}
                                    >
                                        {days.map((day, index) => (
                                            <DayCell
                                                key={day.date}
                                                day={day}
                                                column={index + 1}
                                                laneCount={Math.max(
                                                    1,
                                                    ...placedBars.map(
                                                        ({ lane }) => lane + 1,
                                                    ),
                                                )}
                                                onSelect={
                                                    isDaySelectable(day)
                                                        ? () =>
                                                              onDaySelect(
                                                                  row,
                                                                  day.date,
                                                              )
                                                        : null
                                                }
                                            />
                                        ))}
                                        {placedBars.map((placedBar) => (
                                            <Bar
                                                key={placedBar.bar.id}
                                                placedBar={placedBar}
                                                days={days}
                                                onSelect={() =>
                                                    onBarSelect(placedBar.bar)
                                                }
                                            />
                                        ))}
                                    </div>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
            <Legend
                items={legend.map((item) => ({
                    label: item.label,
                    swatchClassName: toneClasses[item.tone],
                }))}
            />
        </div>
    );
}

type DayCellProps = {
    day: TimelineDay;
    column: number;
    laneCount: number;
    onSelect: (() => void) | null;
};

function DayCell({ day, column, laneCount, onSelect }: DayCellProps) {
    return (
        <span
            aria-hidden="true"
            data-timeline-day={day.date}
            style={{ gridColumn: column, gridRow: `1 / span ${laneCount}` }}
            className={cn(
                'border-l border-hair',
                day.isClosed && 'hatched',
                day.isToday && 'bg-today',
                onSelect && 'cursor-cell hover:bg-yellow',
            )}
            onClick={() => onSelect?.()}
        />
    );
}

type BarProps = {
    placedBar: PlacedBar;
    days: TimelineDay[];
    onSelect: () => void;
};

function Bar({ placedBar: { bar, from, to, lane }, days, onSelect }: BarProps) {
    const visibleDays = days.slice(from, to + 1);
    const closing = bar.closing;
    const closingLength = closing
        ? visibleDays.filter((day) => day.date >= closing.start).length
        : 0;
    const mainLength = visibleDays.length - closingLength;

    return (
        <button
            type="button"
            aria-label={bar.description}
            title={bar.description}
            style={{
                gridColumn: `${from + 1} / ${to + 2}`,
                gridRow: lane + 1,
                gridTemplateColumns: `repeat(${visibleDays.length}, minmax(0, 1fr))`,
            }}
            className={cn(
                'm-0.5 grid cursor-pointer items-stretch overflow-hidden rounded-control text-left text-sm font-bold hover:brightness-110',
                toneClasses[bar.tone],
                bar.isHighlighted && 'motion-safe:animate-highlight',
            )}
            onClick={onSelect}
        >
            {mainLength > 0 && (
                <span
                    style={{ gridColumn: `span ${mainLength}` }}
                    className="self-center truncate px-2.5"
                >
                    {bar.label}
                </span>
            )}
            {closing && closingLength > 0 && (
                <span
                    style={{ gridColumn: `span ${closingLength}` }}
                    className={cn(
                        'grid place-items-center text-xs',
                        toneClasses.closing,
                    )}
                >
                    {closing.label}
                </span>
            )}
        </button>
    );
}
