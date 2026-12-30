import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';

type DialogProps = {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    closeLabel: string;
    children: ReactNode;
    /** An illustration across the full width, above the title. */
    media?: ReactNode;
    /** Buttons next to the close button. A submit button triggers onSubmit. */
    actions?: ReactNode;
    onSubmit?: () => void;
};

/**
 * Use this for a short task or a confirmation. The native dialog element keeps the focus inside,
 * closes with Escape and returns the focus afterwards. The close button comes first, so pressing
 * Enter by accident never confirms something that cannot be undone.
 */
export function Dialog({
    isOpen,
    onClose,
    title,
    closeLabel,
    children,
    media,
    actions,
    onSubmit,
}: DialogProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const titleId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;

        if (isOpen && !dialog?.open) {
            dialog?.showModal();
        }

        if (!isOpen && dialog?.open) {
            dialog.close();
        }
    }, [isOpen]);

    return (
        <dialog
            ref={dialogRef}
            aria-labelledby={titleId}
            className="m-auto w-[min(500px,calc(100vw-28px))] overflow-x-hidden rounded-dialog bg-white text-ink backdrop:bg-deep/80"
            onClose={() => {
                // Closing from outside also fires this event. Only Escape still has to be reported.
                if (isOpen) {
                    onClose();
                }
            }}
            onClick={(event) => {
                // The content covers the whole dialog, so only the backdrop has the dialog as target.
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            {isOpen && (
                <>
                    {media}
                    <form
                        noValidate
                        className="grid gap-4 p-6"
                        onSubmit={(event) => {
                            event.preventDefault();
                            onSubmit?.();
                        }}
                    >
                        <h2 id={titleId}>{title}</h2>
                        {children}
                        <div className="flex flex-wrap justify-end gap-2">
                            <Button variant="quiet" onClick={onClose}>
                                {closeLabel}
                            </Button>
                            {actions}
                        </div>
                    </form>
                </>
            )}
        </dialog>
    );
}
