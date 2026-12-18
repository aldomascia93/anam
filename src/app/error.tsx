'use client';

import { useEffect } from 'react';

import { siteCopy } from '@/data/site';
import { routes, withBasePath } from '@/lib/routes';

/**
 * Route-level error boundary.
 *
 * Kept self-contained (no `PageLayout`) because this file is a client component:
 * importing the server chrome would pull Header/Footer into the client graph.
 */
export default function ErrorPage({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <main className="dark flex min-h-svh flex-col justify-center bg-dark-2 px-(--header-x) py-section-md">
            <div className="mx-auto w-full max-w-[720px]">
                <p className="text-12 md:text-14 uppercase tracking-2 font-medium text-content-1">
                    {siteCopy.error.label}
                </p>

                <h1 className="mt-6 text-40 md:text-60 lg:text-80 leading-95 -tracking-3 font-semibold">
                    {siteCopy.error.title}
                </h1>

                <p className="mt-6 max-w-[46ch]">{siteCopy.error.text}</p>

                <div className="mt-10 flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={reset}
                        className="button -md -solid -button-type-1"
                    >
                        {siteCopy.error.retry}
                    </button>

                    <a href={withBasePath(routes.home1)} className="button -md -outline -button-type-1">
                        {siteCopy.error.button}
                    </a>
                </div>
            </div>
        </main>
    );
}
