import type { PageProps as InertiaPageProps } from '@inertiajs/core';

declare module 'vue' {
    interface ComponentCustomProperties {
        $inertia: import('@inertiajs/core').Router;
    }
}

declare module '@inertiajs/core' {
    interface PageProps extends InertiaPageProps {
        // Extend with shared props from HandleInertiaRequests::share() as the
        // template grows. e.g. flash messages, current user, csrf, etc.
    }
}

declare module '*.vue' {
    import type { DefineComponent } from 'vue';
    const component: DefineComponent<object, object, unknown>;
    export default component;
}
