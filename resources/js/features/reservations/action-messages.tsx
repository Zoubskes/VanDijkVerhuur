import { usePage } from '@inertiajs/react';
import { useEffect, useRef } from 'react';
import { Alert } from '@/components/ui/alert';

/**
 * Tells what the last action did and scrolls to it, because the action can start anywhere on a page.
 * Submit with preserveScroll, otherwise Inertia jumps back to the top afterwards.
 */
export function ActionMessages() {
    const { messages } = usePage().flash;
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (messages) {
            listRef.current?.scrollIntoView();
        }
    }, [messages]);

    if (!messages) {
        return null;
    }

    return (
        <div ref={listRef} className="grid scroll-mt-26 gap-3.5">
            {messages.map((message) => (
                <Alert
                    key={message.title}
                    tone={message.tone}
                    title={message.title}
                >
                    {message.text}
                </Alert>
            ))}
        </div>
    );
}
