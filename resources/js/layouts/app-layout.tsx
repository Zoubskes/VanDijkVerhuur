import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { NavigationBar } from '@/components/ui/navigation-bar';
import { ButtonLink } from '@/components/ui/button-link';
import { index as machinesIndex } from '@/routes/machines';
import {
    create as createReservation,
    index as reservationsIndex,
} from '@/routes/reservations';
import { index as yardIndex } from '@/routes/yard';

type AppLayoutProps = {
    children: ReactNode;
};

/**
 * Surrounds every page. Inertia keeps it in place between visits, so the navigation does not flicker.
 */
export function AppLayout({ children }: AppLayoutProps) {
    const currentPath = usePage().url.split('?')[0];
    const items = [
        { label: 'Machines', href: machinesIndex() },
        { label: 'Afspraken', href: reservationsIndex() },
        { label: 'Terrein', href: yardIndex() },
    ];

    return (
        <>
            <div className="absolute inset-x-0 top-0 z-20 p-2 md:fixed md:px-6 md:py-3 print:hidden">
                <div className="mx-auto max-w-330">
                    <NavigationBar
                        brand="Van Dijk Verhuur"
                        brandHref={machinesIndex()}
                        label="Hoofdmenu"
                        items={items.map((item) => ({
                            ...item,
                            isCurrent: currentPath === item.href.url,
                        }))}
                        action={
                            <ButtonLink
                                href={createReservation()}
                                variant="primary"
                            >
                                Nieuwe afspraak
                            </ButtonLink>
                        }
                    />
                </div>
            </div>
            <main>{children}</main>
        </>
    );
}
