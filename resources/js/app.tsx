import { createInertiaApp } from '@inertiajs/react';
import { AppLayout } from '@/layouts/app-layout';

const appName = import.meta.env.VITE_APP_NAME || 'Van Dijk Verhuur';

void createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    layout: () => AppLayout,
    progress: {
        color: '#ffc914',
    },
});
