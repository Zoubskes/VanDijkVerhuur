import type { FieldControlProps } from '@/components/ui/form-field';
import { inputClasses } from '@/components/ui/input-styles';

type TextInputProps = FieldControlProps & {
    value: string;
    onValueChange: (value: string) => void;
    type?: 'text' | 'tel' | 'search';
    name?: string;
    autoComplete?: string;
};

/**
 * Use this for one line of text. Always place it in a FormField, which supplies the label.
 */
export function TextInput({
    onValueChange,
    type = 'text',
    ...inputProps
}: TextInputProps) {
    return (
        <input
            {...inputProps}
            type={type}
            className={inputClasses}
            onChange={(event) => onValueChange(event.target.value)}
        />
    );
}
