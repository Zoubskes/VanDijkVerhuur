import type { ReactNode } from 'react';
import { toneClasses, type Tone } from '@/components/ui/tone';
import { cn } from '@/lib/utils';

type AlertProps = {
    tone: Tone;
    title: string;
    children?: ReactNode;
};

/**
 * Use this for a message about the whole page. An error about one field belongs in FormField.
 * A danger alert interrupts a screen reader, the others wait until it has finished speaking.
 */
export function Alert({ tone, title, children }: AlertProps) {
    return (
        <div
            role={tone === 'danger' ? 'alert' : 'status'}
            className={cn('rounded-alert px-5 py-4', toneClasses[tone])}
        >
            <p className="font-display text-2xl leading-tight font-extrabold">
                {title}
            </p>
            {children}
        </div>
    );
}
