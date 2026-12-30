import { usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import { NavigationBar } from '@/components/ui/navigation-bar';
import { index as machinesIndex } from '@/routes/machines';

type AppLayoutProps = {
    children: ReactNode;
};

/**
 * Surrounds every page. Inertia keeps it in place between visits, so the navigation does not flicker.
 */
export function AppLayout({ children }: AppLayoutProps) {
    const currentPath = usePage().url.split('?')[0];
    const machines = machinesIndex();

    return (
        <>
            <div className="absolute inset-x-0 top-0 z-20 p-2 md:fixed md:px-6 md:py-3">
                <div className="mx-auto max-w-330">
                    <NavigationBar
                        brand="Van Dijk Verhuur"
                        brandHref={machines}
                        label="Hoofdmenu"
                        items={[
                            {
                                label: 'Machines',
                                href: machines,
                                isCurrent: currentPath === machines.url,
                            },
                        ]}
                    />
                </div>
            </div>
            <main>{children}</main>
        </>
    );
}
