import type { FieldControlProps } from '@/components/ui/form-field';
import { inputClasses } from '@/components/ui/input-styles';

type DateInputProps = FieldControlProps & {
    /** A day such as 2027-01-04, or an empty string when nothing is chosen. */
    value: string;
    onValueChange: (value: string) => void;
    min?: string;
    max?: string;
    name?: string;
};

/**
 * Use this to type or pick one day. It uses the date field of the browser, which already works
 * with a keyboard, on a phone and in the language of the user.
 */
export function DateInput({ onValueChange, ...inputProps }: DateInputProps) {
    return (
        <input
            {...inputProps}
            type="date"
            className={inputClasses}
            onChange={(event) => onValueChange(event.target.value)}
        />
    );
}
