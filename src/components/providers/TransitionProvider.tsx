'use client';

import { usePathname, useRouter } from 'next/navigation';
import type { Route } from 'next';
import { useCallback, useEffect, useRef, type ReactNode } from 'react';

import { useCursor } from '@/components/providers/CursorProvider';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';
import { ScrollTrigger } from '@/lib/gsap';
import { BASE_PATH } from '@/lib/routes';

/**
 * Replaces Barba/PJAX with a curtain over Next's client-side navigation.
 *
 * Flow: click -> cover -> router.push -> wait for the new pathname -> reset
 * scroll -> reveal.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const smoothScroll = useSmoothScroll();
    const preloader = usePreloader();
    const cursor = useCursor();

    const transitioning = useRef(false);
    const firstRender = useRef(true);
    const resolveRoute = useRef<(() => void) | null>(null);

    const navigate = useCallback(
        async (href: string) => {
            if (transitioning.current) {
                return;
            }

            const current = `${window.location.pathname.slice(BASE_PATH.length) || '/'}${window.location.search}`;

            if (href === current) {
                return;
            }

            transitioning.current = true;
            document.documentElement.classList.add('is-transitioning');

            smoothScroll.stop();
            cursor.reset();

            try {
                await preloader.cover();

                const routePromise = new Promise<void>((resolve) => {
                    resolveRoute.current = resolve;
                });

                router.push(href as Route);
                await routePromise;

                // Let React commit the new page and measure it before revealing.
                await new Promise<void>((resolve) => {
                    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
                });

                await preloader.reveal();
            } finally {
                smoothScroll.start();
                smoothScroll.resize();
                ScrollTrigger.sort();
                ScrollTrigger.refresh();

                document.documentElement.classList.remove('is-transitioning');
                transitioning.current = false;
            }
        },
        [cursor, preloader, router, smoothScroll],
    );

    useEffect(() => {
        const onClick = (event: MouseEvent) => {
            if (
                event.defaultPrevented ||
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
            ) {
                return;
            }

            const anchor = (event.target as Element | null)?.closest('a');

            if (!anchor) return;

            const href = anchor.getAttribute('href');

            if (
                !href ||
                href.startsWith('#') ||
                href.startsWith('mailto:') ||
                href.startsWith('tel:') ||
                anchor.hasAttribute('download') ||
                (anchor.target && anchor.target !== '_self')
            ) {
                return;
            }

            const url = new URL(anchor.href, window.location.href);

            if (url.origin !== window.location.origin) {
                return;
            }

            const samePath =
                url.pathname === window.location.pathname &&
                url.search === window.location.search;

            if (samePath) {
                // A different hash on the same page is native anchor navigation.
                if (url.hash === window.location.hash) {
                    event.preventDefault();
                }

                return;
            }

            event.preventDefault();
            // `anchor.href` includes the basePath (e.g. /anam on GitHub Pages);
            // router.push adds it again, so strip it first.
            let path = url.pathname;
            if (BASE_PATH && (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`))) {
                path = path.slice(BASE_PATH.length) || '/';
            }

            void navigate(`${path}${url.search}${url.hash}`);
        };

        document.addEventListener('click', onClick, true);

        return () => {
            document.removeEventListener('click', onClick, true);
        };
    }, [navigate]);

    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }

        window.scrollTo(0, 0);
        smoothScroll.scrollTo(0, { immediate: true });
        smoothScroll.resize();
        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        resolveRoute.current?.();
        resolveRoute.current = null;
    }, [pathname, smoothScroll]);

    return <>{children}</>;
}
