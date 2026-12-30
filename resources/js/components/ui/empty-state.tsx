import type { ReactNode } from 'react';

type EmptyStateProps = {
    title: string;
    children?: ReactNode;
    action?: ReactNode;
};

/**
 * Use this where a list would be. An empty space looks like an error, so tell why there is nothing
 * and offer a way out when there is one.
 */
export function EmptyState({ title, children, action }: EmptyStateProps) {
    return (
        <div className="grid justify-items-center gap-2 rounded-panel bg-mist px-5 py-10 text-center">
            <p className="font-display text-2xl leading-tight font-extrabold">
                {title}
            </p>
            {children && <div className="text-muted">{children}</div>}
            {action && <div className="mt-3">{action}</div>}
        </div>
    );
}
