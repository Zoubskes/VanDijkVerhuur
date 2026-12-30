import type { FieldControlProps } from '@/components/ui/form-field';
import { inputClasses } from '@/components/ui/input-styles';

export type SelectOption = {
    value: string;
    label: string;
};

type SelectInputProps = FieldControlProps & {
    value: string;
    onValueChange: (value: string) => void;
    options: SelectOption[];
    /** Shown while the value is empty. It cannot be chosen again afterwards. */
    placeholder: string;
    name?: string;
};

/**
 * Use this to choose one item from a list. For two to six filters on a page, use FilterTabs.
 */
export function SelectInput({
    onValueChange,
    options,
    placeholder,
    ...selectProps
}: SelectInputProps) {
    return (
        <select
            {...selectProps}
            className={inputClasses}
            onChange={(event) => onValueChange(event.target.value)}
        >
            <option value="" disabled>
                {placeholder}
            </option>
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}
