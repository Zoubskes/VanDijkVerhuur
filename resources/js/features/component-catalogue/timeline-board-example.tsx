import { useState } from 'react';
import {
    TimelineBoard,
    type TimelineBar,
    type TimelineDay,
} from '@/components/ui/timeline-board';
import { addDays, formatLongDay } from '@/lib/day';

type ExampleRow = {
    id: number;
    name: string;
    bars: TimelineBar[];
};

const days: TimelineDay[] = Array.from({ length: 21 }, (_, index) => ({
    date: addDays('2027-01-04', index),
    isClosed: index % 7 > 4,
    isToday: index === 2,
}));

const rows: ExampleRow[] = [
    {
        id: 1,
        name: 'Begint eerder dan zichtbaar',
        bars: [
            {
                id: 1,
                start: '2026-12-30',
                end: '2027-01-08',
                label: 'Loopt',
                description: 'Loopt tot en met 8 januari',
                tone: 'active',
                closing: { start: '2027-01-08', label: 'K' },
            },
            {
                id: 2,
                start: '2027-01-13',
                end: '2027-01-18',
                label: 'Gepland',
                description: 'Gepland van 13 tot en met 18 januari',
                tone: 'upcoming',
                closing: { start: '2027-01-18', label: 'K' },
            },
        ],
    },
    {
        id: 2,
        name: 'Overlappende balken',
        bars: [
            {
                id: 3,
                start: '2027-01-04',
                end: '2027-01-06',
                label: 'Probleem',
                description: 'Probleem van 4 tot en met 6 januari',
                tone: 'problem',
                closing: null,
            },
            {
                id: 4,
                start: '2027-01-06',
                end: '2027-01-12',
                label: 'Net toegevoegd',
                description: 'Net toegevoegd, van 6 tot en met 12 januari',
                tone: 'active',
                closing: { start: '2027-01-12', label: 'K' },
                isHighlighted: true,
            },
        ],
    },
    {
        id: 3,
        name: 'Loopt door buiten beeld',
        bars: [
            {
                id: 5,
                start: '2027-01-21',
                end: '2027-01-27',
                label: 'Afgerond',
                description: 'Afgerond, van 21 tot en met 27 januari',
                tone: 'finished',
                closing: { start: '2027-01-27', label: 'K' },
            },
        ],
    },
    { id: 4, name: 'Leeg', bars: [] },
];

export function TimelineBoardExample() {
    const [message, setMessage] = useState(
        'Klik op een balk of een lege werkdag.',
    );

    return (
        <>
            <p aria-live="polite">{message}</p>
            <TimelineBoard
                label="Voorbeeldplanbord"
                days={days}
                rows={rows}
                getRowKey={(row) => row.id}
                renderRowHeader={(row) => <strong>{row.name}</strong>}
                getBars={(row) => row.bars}
                onBarSelect={(bar) =>
                    setMessage(`Balk gekozen: ${bar.description}.`)
                }
                onDaySelect={(row, day) =>
                    setMessage(
                        `Dag gekozen: ${row.name}, ${formatLongDay(day)}.`,
                    )
                }
                isDaySelectable={(day) => !day.isClosed}
                legend={[
                    { tone: 'active', label: 'Loopt' },
                    { tone: 'upcoming', label: 'Gepland' },
                    { tone: 'finished', label: 'Afgerond' },
                    { tone: 'problem', label: 'Probleem' },
                    { tone: 'closing', label: 'K, sluitdag' },
                ]}
            />
        </>
    );
}
