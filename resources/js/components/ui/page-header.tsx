import type { ReactNode } from 'react';

type PageHeaderProps = {
    title: string;
    children?: ReactNode;
};

/**
 * Use this as the coloured top of a page without its own scene. It holds the only h1 of that page.
 * The top padding leaves room for the floating navigation bar.
 */
export function PageHeader({ title, children }: PageHeaderProps) {
    return (
        <header className="bg-petrol pt-34 pb-9 text-white md:pt-30">
            <div className="page-width">
                <h1>{title}</h1>
                {children && <div className="mt-3 text-lg">{children}</div>}
            </div>
        </header>
    );
}
