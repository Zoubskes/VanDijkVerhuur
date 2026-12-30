declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            flash: {
                success: string | null;
                warning: string | null;
            };
        };
    }
}

export {};
