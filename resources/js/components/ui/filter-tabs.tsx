import { Link, type InertiaLinkProps } from '@inertiajs/react';
import { cn } from '@/lib/utils';

export type FilterOption = {
    label: string;
    count: number;
    href: NonNullable<InertiaLinkProps['href']>;
    isCurrent: boolean;
};

type FilterTabsProps = {
    label: string;
    options: FilterOption[];
};

/**
 * Use this to filter a list on one property. Every option is a link, because the filter belongs in
 * the URL: it then survives a refresh and can be shared. The visit keeps the scroll position and
 * what was typed elsewhere on the page.
 */
export function FilterTabs({ label, options }: FilterTabsProps) {
    return (
        <nav aria-label={label}>
            <ul className="flex flex-wrap gap-2">
                {options.map((option) => (
                    <li key={option.label}>
                        <Link
                            href={option.href}
                            preserveScroll
                            preserveState
                            aria-current={option.isCurrent ? 'true' : undefined}
                            className={cn(
                                'flex min-h-11.5 items-center gap-2 rounded-control px-4 font-semibold transition-colors',
                                option.isCurrent
                                    ? 'bg-petrol text-white'
                                    : 'bg-mist hover:bg-mist-hover',
                            )}
                        >
                            <span className="font-display text-2xl leading-none font-black">
                                {option.count}
                            </span>
                            {option.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
