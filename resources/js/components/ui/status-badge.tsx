import type { ReactNode } from 'react';
import { toneClasses, type Tone } from '@/components/ui/tone';
import { cn } from '@/lib/utils';

type StatusBadgeProps = {
    tone: Tone;
    children: ReactNode;
};

/**
 * Use this for a short status. The text carries the meaning, the colour only makes it faster to spot.
 */
export function StatusBadge({ tone, children }: StatusBadgeProps) {
    return (
        <span
            className={cn(
                'inline-block rounded-badge px-2.5 py-1 text-sm font-bold whitespace-nowrap',
                toneClasses[tone],
            )}
        >
            {children}
        </span>
    );
}
