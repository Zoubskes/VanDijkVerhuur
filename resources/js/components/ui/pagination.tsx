import type { InertiaLinkProps } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { ButtonLink } from '@/components/ui/button-link';

type PageStep = {
    label: string;
    /** Null on the first or last page. */
    href: NonNullable<InertiaLinkProps['href']> | null;
};

type PaginationProps = {
    label: string;
    /** For example "Pagina 2 van 5". */
    summary: string;
    previous: PageStep;
    next: PageStep;
};

function PageStepButton({ step }: { step: PageStep }) {
    return step.href === null ? (
        <Button disabled>{step.label}</Button>
    ) : (
        <ButtonLink href={step.href}>{step.label}</ButtonLink>
    );
}

/**
 * Use this below a list that the server returns in pages. A step that is not possible stays visible
 * but disabled, so the other button does not move while someone clicks through.
 */
export function Pagination({
    label,
    summary,
    previous,
    next,
}: PaginationProps) {
    return (
        <nav
            aria-label={label}
            className="flex flex-wrap items-center justify-between gap-3"
        >
            <PageStepButton step={previous} />
            <span className="max-md:order-first max-md:w-full max-md:text-center">
                {summary}
            </span>
            <PageStepButton step={next} />
        </nav>
    );
}
