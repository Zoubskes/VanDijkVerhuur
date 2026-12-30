import { useId, type ReactNode } from 'react';

/**
 * What an input needs to be connected to its label, hint and error.
 */
export type FieldControlProps = {
    id: string;
    'aria-describedby': string | undefined;
    'aria-invalid': boolean;
};

type FormFieldProps = {
    label: string;
    hint?: string;
    error?: string;
    children: (control: FieldControlProps) => ReactNode;
};

/**
 * Groups a label, input, hint and error message so screen readers announce them together.
 * Use this for every form field. Spread the given control props on the input inside it.
 */
export function FormField({ label, hint, error, children }: FormFieldProps) {
    const id = useId();
    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const describedBy = [hint && hintId, error && errorId]
        .filter(Boolean)
        .join(' ');

    return (
        <div className="grid content-start gap-1.5">
            <label htmlFor={id} className="font-bold">
                {label}
            </label>
            {children({
                id,
                'aria-describedby': describedBy || undefined,
                'aria-invalid': Boolean(error),
            })}
            {hint && (
                <p id={hintId} className="text-sm text-muted">
                    {hint}
                </p>
            )}
            {error && (
                <p id={errorId} className="font-bold text-danger">
                    {error}
                </p>
            )}
        </div>
    );
}
