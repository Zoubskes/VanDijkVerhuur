import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'quiet' | 'danger';
export type ButtonSize = 'normal' | 'large';

const variantClasses: Record<ButtonVariant, string> = {
    primary:
        'border-yellow bg-yellow text-ink hover:border-yellow-hover hover:bg-yellow-hover',
    secondary: 'border-ink bg-white text-ink hover:bg-mist',
    quiet: 'border-transparent text-ink underline underline-offset-4 hover:bg-mist',
    danger: 'border-danger bg-danger text-white hover:border-danger-hover hover:bg-danger-hover',
};

const sizeClasses: Record<ButtonSize, string> = {
    normal: 'min-h-11.5 px-5 py-2 text-base',
    large: 'min-h-15 px-7 py-3 text-lg',
};

/**
 * Shared by Button and ButtonLink. An action and a link are different elements but should look the same.
 */
export function buttonClasses(variant: ButtonVariant, size: ButtonSize) {
    return cn(
        'inline-flex cursor-pointer items-center justify-center gap-2 rounded-control border-2 leading-tight font-bold whitespace-nowrap transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variantClasses[variant],
        sizeClasses[size],
    );
}
