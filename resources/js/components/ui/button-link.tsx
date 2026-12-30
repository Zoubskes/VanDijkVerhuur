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
};

/**
 * Use this when a click opens another page. As a real link it can also be opened in a new tab.
 */
export function ButtonLink({
    children,
    href,
    variant = 'secondary',
    size = 'normal',
}: ButtonLinkProps) {
    return (
        <Link href={href} className={buttonClasses(variant, size)}>
            {children}
        </Link>
    );
}
