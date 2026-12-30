import { cn } from '@/lib/utils';

type LegendProps = {
    items: { label: string; swatchClassName: string }[];
};

/**
 * Explains colours where there is no room for text. RangeCalendar and TimelineBoard use it, a page
 * does not need it by itself.
 */
export function Legend({ items }: LegendProps) {
    return (
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {items.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                    <span
                        aria-hidden="true"
                        className={cn(
                            'size-4.5 rounded-sm border border-edge',
                            item.swatchClassName,
                        )}
                    />
                    {item.label}
                </li>
            ))}
        </ul>
    );
}
