import { Link, type InertiaLinkProps } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type LinkTarget = NonNullable<InertiaLinkProps['href']>;

export type NavigationItem = {
    label: string;
    href: LinkTarget;
    isCurrent: boolean;
};

type NavigationBarProps = {
    brand: string;
    brandHref: LinkTarget;
    label: string;
    items: NavigationItem[];
    action?: ReactNode;
};

/**
 * Use this once per page for the main navigation. The layout decides where it floats.
 * On a phone the links move below the brand and the action.
 */
export function NavigationBar({
    brand,
    brandHref,
    label,
    items,
    action,
}: NavigationBarProps) {
    return (
        <div className="flex flex-wrap items-center gap-1.5 rounded-bar bg-white p-1.5 text-ink shadow-bar">
            <Link
                href={brandHref}
                className="mr-auto flex min-h-11.5 items-center px-2 font-display text-xl leading-none font-black whitespace-nowrap md:px-3.5 md:text-2xl"
            >
                {brand}
            </Link>
            <nav
                aria-label={label}
                className="order-last flex w-full gap-0.5 md:order-none md:w-auto"
            >
                {items.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        aria-current={item.isCurrent ? 'page' : undefined}
                        className={cn(
                            'grid min-h-11.5 flex-1 place-items-center rounded-control px-4 font-semibold',
                            item.isCurrent
                                ? 'bg-petrol text-white'
                                : 'hover:bg-mist',
                        )}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
            {action}
        </div>
    );
}
