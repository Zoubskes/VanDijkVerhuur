import { Link, type InertiaLinkProps } from '@inertiajs/react';
import type { ReactNode } from 'react';
import {
    buttonClasses,
    type ButtonSize,
    type ButtonVariant,
} from '@/components/ui/button-styles';

type ButtonLinkProps = {
    children: ReactNode;
    href: NonNullable<InertiaLinkProps['href']>;
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** For a link to the same page with another filter: do not jump to the top. */
    preserveScroll?: boolean;
    /** Keeps the focus and what was typed, for a link to the same page. */
    preserveState?: boolean;
};

/**
 * Use this when a click opens another page. As a real link it can also be opened in a new tab.
 */
export function ButtonLink({
    children,
    href,
    variant = 'secondary',
    size = 'normal',
    preserveScroll = false,
    preserveState = false,
}: ButtonLinkProps) {
    return (
        <Link
            href={href}
            preserveScroll={preserveScroll}
            preserveState={preserveState}
            className={buttonClasses(variant, size)}
        >
            {children}
        </Link>
    );
}
