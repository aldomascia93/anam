'use client';

import Lenis from 'lenis';
import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from 'react';

import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';

type SmoothScrollApi = {
    /** Main page instance. `null` before mount. */
    lenis: Lenis | null;
    /** Registers a secondary instance (menu panel) in the shared ticker. */
    add: (instance: Lenis) => void;
    remove: (instance: Lenis) => void;
    stop: () => void;
    start: () => void;
    scrollTo: (target: number, options?: { immediate?: boolean }) => void;
    resize: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

/** Port of `global/SmoothScroll.js` (Lenis + GSAP ticker bridge). */
export function SmoothScrollProvider({ children }: { children: ReactNode }) {
    const [lenis, setLenis] = useState<Lenis | null>(null);
    const extraInstances = useRef(new Set<Lenis>());

    useEffect(() => {
        registerGsap();

        const instance = new Lenis({
            duration: 1.0,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            // Native scrolling for users who ask for less motion.
            smoothWheel: !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        });

        const onScroll = () => ScrollTrigger.update();

        const ticker = (time: number) => {
            instance.raf(time * 1000);

            extraInstances.current.forEach((extra) => {
                extra.raf(time * 1000);
            });
        };

        instance.on('scroll', onScroll);
        gsap.ticker.add(ticker);
        setLenis(instance);

        return () => {
            gsap.ticker.remove(ticker);
            instance.off('scroll', onScroll);
            instance.destroy();
            setLenis(null);
        };
    }, []);

    const api = useMemo<SmoothScrollApi>(
        () => ({
            lenis,
            add: (instance) => {
                extraInstances.current.add(instance);
            },
            remove: (instance) => {
                extraInstances.current.delete(instance);
            },
            stop: () => lenis?.stop(),
            start: () => lenis?.start(),
            scrollTo: (target, options) => lenis?.scrollTo(target, options),
            resize: () => lenis?.resize(),
        }),
        [lenis],
    );

    return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}

export function useSmoothScroll(): SmoothScrollApi {
    const context = useContext(SmoothScrollContext);

    if (!context) {
        throw new Error('useSmoothScroll must be used inside <SmoothScrollProvider>');
    }

    return context;
}
