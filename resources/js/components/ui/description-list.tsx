import type { ReactNode } from 'react';

type DescriptionListProps = {
    items: { term: string; description: ReactNode }[];
};

/**
 * Use this for a few facts about one thing. Use DataTable to compare several things.
 */
export function DescriptionList({ items }: DescriptionListProps) {
    return (
        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4.5 gap-y-1">
            {items.map((item) => (
                <div key={item.term} className="contents">
                    <dt>{item.term}</dt>
                    <dd className="font-bold wrap-anywhere">
                        {item.description}
                    </dd>
                </div>
            ))}
        </dl>
    );
}
