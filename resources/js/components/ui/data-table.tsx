import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type Column<Row> = {
    key: string;
    header: string;
    render: (row: Row) => ReactNode;
    align?: 'start' | 'end';
};

type DataTableProps<Row> = {
    /** Read aloud by a screen reader, not visible. */
    caption: string;
    columns: Column<Row>[];
    rows: Row[];
    getRowKey: (row: Row) => string | number;
    emptyState: ReactNode;
    /** Greys out rows that no longer count, while they stay readable. */
    isRowMuted?: (row: Row) => boolean;
};

/**
 * Use this for rows of the same kind. TypeScript checks through Row that the columns fit the data.
 * On a phone every row becomes a block. The explicit roles keep it a table for screen readers,
 * because browsers drop that meaning once the display of a table changes.
 */
export function DataTable<Row>({
    caption,
    columns,
    rows,
    getRowKey,
    emptyState,
    isRowMuted = () => false,
}: DataTableProps<Row>) {
    if (rows.length === 0) {
        return emptyState;
    }

    return (
        <table role="table" className="w-full border-collapse max-md:block">
            <caption className="sr-only">{caption}</caption>
            <thead role="rowgroup" className="max-md:sr-only">
                <tr role="row">
                    {columns.map((column) => (
                        <th
                            key={column.key}
                            role="columnheader"
                            scope="col"
                            className={cn(
                                'px-3 py-2 text-sm whitespace-nowrap text-muted first:pl-0 last:pr-0',
                                column.align === 'end'
                                    ? 'text-right'
                                    : 'text-left',
                            )}
                        >
                            {column.header}
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody role="rowgroup" className="max-md:block">
                {rows.map((row) => (
                    <tr
                        key={getRowKey(row)}
                        role="row"
                        className={cn(
                            'border-t border-hair max-md:grid max-md:gap-2 max-md:py-4',
                            isRowMuted(row) && 'text-muted',
                        )}
                    >
                        {columns.map((column) => (
                            <td
                                key={column.key}
                                role="cell"
                                className={cn(
                                    'align-middle md:px-3 md:py-3 md:first:pl-0 md:last:pr-0',
                                    column.align === 'end' && 'md:text-right',
                                )}
                            >
                                {column.render(row)}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
