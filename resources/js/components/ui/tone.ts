export type Tone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

/**
 * The only place that links a tone to colours, so a badge and an alert with the same meaning always match.
 */
export const toneClasses: Record<Tone, string> = {
    success: 'bg-success-surface text-success',
    info: 'bg-info-surface text-info',
    warning: 'bg-warning-surface text-warning',
    danger: 'bg-danger-surface text-danger',
    neutral: 'bg-neutral-surface text-neutral',
};
