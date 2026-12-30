import type { ReactNode } from 'react';
import {
    buttonClasses,
    type ButtonSize,
    type ButtonVariant,
} from '@/components/ui/button-styles';

type ButtonProps = {
    children: ReactNode;
    variant?: ButtonVariant;
    size?: ButtonSize;
    type?: 'button' | 'submit';
    isBusy?: boolean;
    disabled?: boolean;
    onClick?: () => void;
};

/**
 * Use this to do something. Use ButtonLink to go somewhere.
 * The type defaults to "button", because a browser would otherwise submit the surrounding form.
 */
export function Button({
    children,
    variant = 'secondary',
    size = 'normal',
    type = 'button',
    isBusy = false,
    disabled = false,
    onClick,
}: ButtonProps) {
    return (
        <button
            type={type}
            className={buttonClasses(variant, size)}
            disabled={disabled || isBusy}
            aria-busy={isBusy}
            onClick={onClick}
        >
            {isBusy && (
                <span
                    aria-hidden="true"
                    className="size-4 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin"
                />
            )}
            {children}
        </button>
    );
}
