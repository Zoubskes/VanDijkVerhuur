import { useEffect, useRef, useState } from 'react';
import { FormField } from '@/components/ui/form-field';
import { TextInput } from '@/components/ui/text-input';

type SearchFieldProps = {
    label: string;
    /** The term that belongs to the current results. */
    initialValue: string;
    onSearch: (value: string) => void;
};

const delayInMilliseconds = 300;

/**
 * Use this to search a list on the server while typing. It waits until typing pauses, so not every
 * letter becomes a request.
 */
export function SearchField({
    label,
    initialValue,
    onSearch,
}: SearchFieldProps) {
    const [text, setText] = useState(initialValue);
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    return (
        <FormField label={label}>
            {(control) => (
                <TextInput
                    {...control}
                    type="search"
                    value={text}
                    onValueChange={(value) => {
                        setText(value);
                        window.clearTimeout(timer.current);
                        timer.current = window.setTimeout(
                            () => onSearch(value.trim()),
                            delayInMilliseconds,
                        );
                    }}
                />
            )}
        </FormField>
    );
}
