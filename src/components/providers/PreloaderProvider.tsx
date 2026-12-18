'use client';

import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
} from 'react';

import { Video } from '@/components/ui/Video';
import { general } from '@/data/general';
import { gsap, registerGsap } from '@/lib/gsap';
import { splitTextIntoChars } from '@/lib/splitText';

type PreloaderApi = {
    /** Resolves when the intro timeline has finished. */
    ready: Promise<void>;
    /**
     * Resolves when the intro curtain starts to lift. Hero timelines are added
     * to the preloader timeline at this point (with their own 0.5s offset), so
     * they animate while the page is revealed.
     */
    intro: Promise<void>;
    /** Curtain covers the page (route leave). Resolves when the cover is complete. */
    cover: () => Promise<void>;
    /** Curtain uncovers the page (route enter). Resolves when the reveal is complete. */
    reveal: () => Promise<void>;
};

const PreloaderContext = createContext<PreloaderApi | null>(null);

const CONFIG = {
    clipPathDuration: 1.0,
    bgEase: 'expo.inOut',
};

/**
 * Port of `global/Preloader.js` + `Preloader.astro`.
 *
 * The overlay doubles as the route-transition curtain (`cover` / `reveal`),
 * replacing Barba's leave/enter animations.
 */
export function PreloaderProvider({ children }: { children: ReactNode }) {
    const rootRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const mediaRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLDivElement>(null);
    const titleItems = useRef<Element[]>([]);

    const [readyDeferred] = useState(() => {
        let resolve: () => void = () => {};
        const promise = new Promise<void>((r) => {
            resolve = r;
        });

        return { promise, resolve };
    });

    const [introDeferred] = useState(() => {
        let resolve: () => void = () => {};
        const promise = new Promise<void>((r) => {
            resolve = r;
        });

        return { promise, resolve };
    });

    useEffect(() => {
        registerGsap();

        const root = rootRef.current;
        const title = titleRef.current;

        if (!root) {
            readyDeferred.resolve();
            introDeferred.resolve();
            return;
        }

        let timeline: gsap.core.Timeline | null = null;
        let split: ReturnType<typeof splitTextIntoChars> | null = null;
        let cancelled = false;

        const start = async () => {
            // Split only after fonts are ready, otherwise the measured lines shift.
            await Promise.race([
                document.fonts?.ready ?? Promise.resolve(),
                new Promise((resolve) => window.setTimeout(resolve, 1500)),
            ]);

            if (cancelled || !rootRef.current) {
                return;
            }

            if (title) {
                split = splitTextIntoChars(title);
                titleItems.current = split.chars;
            }

            timeline = buildIntro();
            timeline.eventCallback('onComplete', () => readyDeferred.resolve());
        };

        const buildIntro = () => {
            const tl = gsap.timeline();
            const progress = progressRef.current;
            const media = mediaRef.current;

            if (progress) {
                tl.fromTo(
                    progress,
                    { scaleX: 0 },
                    {
                        scaleX: 1,
                        delay: 0.3,
                        duration: 1.0,
                        ease: 'power1.out',
                        onStart: () => {
                            title?.classList.remove('opacity-0');
                        },
                    },
                );
            }

            if (titleItems.current.length) {
                tl.fromTo(
                    titleItems.current,
                    { y: '100%' },
                    {
                        y: '0%',
                        stagger: 0.06,
                        duration: 1.0,
                        ease: 'expo.out',
                    },
                    progress ? '<' : 0,
                );
            }

            if (media) {
                tl.fromTo(
                    media,
                    { opacity: 0 },
                    {
                        opacity: 1,
                        duration: 1.2,
                        ease: 'sine.out',
                        onStart: () => {
                            media.classList.remove('opacity-0');
                        },
                    },
                    progress || titleItems.current.length ? '<+=0.5' : 0,
                );
            }

            if (progress) {
                tl.to(
                    progress,
                    {
                        opacity: 0,
                        duration: 0.4,
                        ease: 'expo.out',
                    },
                    '>-=0.4',
                );
            }

            if (titleItems.current.length) {
                tl.to(
                    titleItems.current,
                    {
                        y: '-100%',
                        stagger: 0.02,
                        delay: -0.35,
                        duration: 0.7,
                        ease: 'expo.in',
                    },
                    '<',
                );
            }

            const position =
                progress || titleItems.current.length || media ? '>-=0.4' : 0;

            // Hero timelines are positioned 0.5s before the end of this timeline
            // in the reference. Resolving here (reveal start) plus that 0.5s
            // gives the same absolute timing.
            tl.call(() => introDeferred.resolve(), [], position);

            tl.to(
                root,
                {
                    clipPath: 'inset(0% 0% 100% 0%)',
                    duration: CONFIG.clipPathDuration,
                    ease: CONFIG.bgEase,
                },
                position,
            );

            return tl;
        };

        void start();

        return () => {
            cancelled = true;
            timeline?.kill();
            split?.revert();

            // Never leave the overlay covering the page after a hot reload.
            if (root) {
                root.style.display = '';
            }

            // Do not resolve `ready`/`intro` here: in StrictMode the effect runs
            // twice, and resolving would make the hero start under the curtain.
        };
    }, [introDeferred, readyDeferred]);

    const api = useMemo<PreloaderApi>(
        () => ({
            ready: readyDeferred.promise,
            intro: introDeferred.promise,

            cover: () =>
                new Promise<void>((resolve) => {
                    const root = rootRef.current;

                    if (!root) {
                        resolve();
                        return;
                    }

                    const previousDisplay = root.style.display;
                    root.style.display = '';

                    gsap.set(root, { clipPath: 'inset(100% 0% 0% 0%)' });

                    if (mediaRef.current) {
                        gsap.set(mediaRef.current, { scale: 1.6 });
                    }

                    if (titleItems.current.length) {
                        gsap.set(titleItems.current, { y: '0%' });
                    }

                    const tl = gsap.timeline({ onComplete: resolve });

                    tl.fromTo(
                        root,
                        { clipPath: 'inset(100% 0% 0% 0%)' },
                        {
                            clipPath: 'inset(0% 0% 0% 0%)',
                            duration: CONFIG.clipPathDuration,
                            ease: CONFIG.bgEase,
                        },
                    );

                    if (mediaRef.current) {
                        tl.fromTo(
                            mediaRef.current,
                            { y: '-30vh' },
                            {
                                y: '0vh',
                                duration: CONFIG.clipPathDuration,
                                ease: CONFIG.bgEase,
                            },
                            '<',
                        );
                    }

                    // Keep the overlay mounted for the next reveal.
                    tl.eventCallback('onComplete', () => {
                        root.style.display = previousDisplay;
                        resolve();
                    });
                }),

            reveal: () =>
                new Promise<void>((resolve) => {
                    const root = rootRef.current;

                    if (!root) {
                        resolve();
                        return;
                    }

                    const tl = gsap.timeline({ onComplete: resolve });

                    tl.fromTo(
                        root,
                        { clipPath: 'inset(0% 0% 0% 0%)' },
                        {
                            clipPath: 'inset(0% 0% 100% 0%)',
                            duration: CONFIG.clipPathDuration,
                            ease: CONFIG.bgEase,
                        },
                    );

                    if (mediaRef.current) {
                        tl.fromTo(
                            mediaRef.current,
                            { y: '0vh' },
                            {
                                y: '30vh',
                                duration: CONFIG.clipPathDuration,
                                ease: CONFIG.bgEase,
                            },
                            '<',
                        );
                    }
                }),
        }),
        [introDeferred, readyDeferred],
    );

    return (
        <PreloaderContext.Provider value={api}>
            <div
                ref={rootRef}
                className="overflow-clip fixed top-0 left-0 size-full z-200 bg-(--color-surface-preloader) pointer-events-none"
                data-preloader
            >
                <div
                    ref={progressRef}
                    className="w-full h-0.5 bg-white scale-x-0 origin-left"
                    data-progress
                />

                <div ref={mediaRef} className="absolute inset-0 -z-1 opacity-0" data-media>
                    <Video
                        autoPlay
                        muted
                        playsInline
                        loop
                        src="videos/bg.mp4"
                        className="brightness-90 blur-[8px] size-full object-cover"
                    />
                </div>

                <div
                    ref={titleRef}
                    className="absolute-center text-white text-20 leading-100 font-semibold opacity-0"
                    data-title
                >
                    {general.nameFancy}
                </div>
            </div>

            {children}
        </PreloaderContext.Provider>
    );
}

export function usePreloader(): PreloaderApi {
    const context = useContext(PreloaderContext);

    if (!context) {
        throw new Error('usePreloader must be used inside <PreloaderProvider>');
    }

    return context;
}
