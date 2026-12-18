'use client';

import { useGSAP } from '@gsap/react';
import { Fragment, useRef } from 'react';

import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import { Video } from '@/components/ui/Video';
import { home4 } from '@/data/home4';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { gsapMedia } from '@/lib/media';
import { initSectionScrollShift } from '@/lib/animations';
import { splitTextIntoChars, splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    bgClipPath: {
        base: 'inset(35% 30% 35% 30% round 24px)',
        md: 'inset(37% 41% 37% 41% round 24px)',
    },
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

/** Port of `sections/hero/Hero4.astro` + `modules/hero/Hero4.js`. */
export function Hero4() {
    const rootRef = useRef<HTMLElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const wrapper = root.querySelector<HTMLElement>('[data-wrapper]');
            const media = root.querySelector<HTMLElement>('[data-media]');
            const mediaItem = root.querySelector<HTMLElement>('[data-media-item]');
            const mediaOverlay = root.querySelector<HTMLElement>('[data-media-overlay]');
            const list = root.querySelector<HTMLElement>('[data-list]');
            const title = root.querySelector<HTMLElement>('[data-title]');
            const info = root.querySelector<HTMLElement>('[data-info]');
            const text = root.querySelector<HTMLElement>('[data-text]');
            const button = root.querySelector<HTMLElement>('[data-button]');
            const icon = root.querySelector<HTMLElement>('[data-icon]');

            if (!wrapper || !media || !mediaItem || !mediaOverlay || !list || !title || !info || !text) {
                return;
            }

            const listSplit = splitTextIntoLines(list);
            const titleSplit = splitTextIntoChars(title);
            const textSplit = splitTextIntoLines(text);

            const splits: SplitText[] = [listSplit, titleSplit, textSplit];

            const listItems = listSplit.lines;
            const titleItems = titleSplit.chars;
            const textItems = textSplit.lines;

            gsap.set([header, info, icon, button].filter(Boolean), { opacity: 0, y: '24px' });
            gsap.set(media, { clipPath: 'inset(50% 50% 50% 50% round 24px)' });
            gsap.set(mediaOverlay, { opacity: 0 });
            gsap.set([listItems, titleItems, textItems], { y: '100%' });

            let timeline: gsap.core.Timeline | null = null;
            let matchMedia: ReturnType<typeof gsap.matchMedia> | null = null;
            let scrollShift: (() => void) | null = null;
            let cancelled = false;

            const animation = {
                opacity: 1,
                y: '0px',
                duration: CONFIG.elementsDuration,
                ease: CONFIG.elementsEase,
            };

            const animationLines = {
                y: '0%',
                duration: 1.0,
                stagger: 0.05,
                ease: 'expo.out',
            };

            void intro.then(() => {
                if (cancelled) return;

                // SectionScrollShift: the hero wrapper recedes while scrolling past.
                scrollShift = initSectionScrollShift(wrapper, {
                    yPercent: -40,
                    scale: 0.85,
                    start: 'bottom bottom',
                });

                timeline = gsap.timeline({ delay: CONFIG.delay });
                const tl = timeline;

                matchMedia = gsap.matchMedia();
                matchMedia.add(gsapMedia(), (context) => {
                    const conditions = context.conditions as Record<string, boolean>;

                    tl
                        .fromTo(
                            media,
                            { clipPath: 'inset(50% 50% 50% 50% round 24px)' },
                            {
                                clipPath: conditions.md
                                    ? CONFIG.bgClipPath.md
                                    : CONFIG.bgClipPath.base,
                                duration: 1.2,
                                ease: 'expo.inOut',
                                onStart: () => {
                                    gsap.set(media, { opacity: 1 });
                                },
                            },
                        )
                        .fromTo(
                            media,
                            {
                                clipPath: conditions.md
                                    ? CONFIG.bgClipPath.md
                                    : CONFIG.bgClipPath.base,
                            },
                            {
                                clipPath: 'inset(0% 0% 0% 0% round 0px)',
                                duration: 1.0,
                                ease: 'expo.inOut',
                            },
                            '>-=0.2',
                        )
                        .fromTo(
                            mediaItem,
                            { scale: 1.8 },
                            { scale: 1, duration: 1.0, ease: 'expo.inOut' },
                            '<',
                        )
                        .fromTo(
                            mediaOverlay,
                            { opacity: 0 },
                            { opacity: 1, duration: 0.8, ease: 'expo.inOut' },
                            '<+=0.4',
                        );

                    if (header) tl.to(header, animation, '>-=0.5');

                    tl
                        .to(
                            titleItems,
                            {
                                y: '0%',
                                duration: 1.4,
                                stagger: 0.02,
                                ease: 'expo.out',
                            },
                            '<-=0.2',
                        )
                        .to(listItems, animationLines, '<+=0.4')
                        .to(textItems, animationLines, '<+=0.3');

                    if (button) tl.to(button, animation, '<+=0.4');

                    tl.to(info, animation, '<+=0.1');

                    if (icon) tl.to(icon, animation, '<+=0.1');
                });
            });

            return () => {
                cancelled = true;
                timeline?.kill();
                matchMedia?.revert();
                scrollShift?.();

                splits.forEach((split) => {
                    if (split.elements?.[0]?.isConnected) {
                        split.revert();
                    }
                });
            };
        },
        { scope: rootRef, dependencies: [intro], revertOnUpdate: true },
    );

    return (
        <section
            ref={rootRef}
            className="dark overflow-clip sticky top-0 -z-1 bg-dark-2"
            data-hero-4
        >
            <div
                className="h-screen pt-18 sm:pt-30 pb-(--header-x) px-(--header-x)"
                data-wrapper
            >
                <div className="overflow-hidden absolute inset-0 -z-1">
                    <div className="size-full opacity-0" data-media>
                        <Video
                            autoPlay
                            muted
                            playsInline
                            loop
                            src={home4.hero.video}
                            className="contrast-110 size-full object-cover"
                            data-media-item
                        />

                        <div className="absolute inset-0 bg-dark-2/50" data-media-overlay />
                    </div>
                </div>

                <div className="relative flex flex-col md:justify-between h-full" data-content>
                    <div className="grid-main gap-0">
                        <div className="col-span-full md:col-span-2">
                            <div
                                className="flex flex-col gap-1 md:gap-2 text-12 md:text-14 lg:text-16 leading-100 font-medium"
                                data-list
                            >
                                {home4.hero.list.map((item) => (
                                    <div key={item}>{item}</div>
                                ))}
                            </div>
                        </div>

                        <div className="col-span-full md:col-[7/span_6] max-md:mt-10">
                            <h1
                                className="text-48 md:text-60 xl:text-100 2xl:text-100 leading-90 -tracking-3"
                                data-title
                            >
                                {home4.hero.title.map((line, index) => (
                                    <Fragment key={line}>
                                        {index > 0 ? <br /> : null}
                                        {line}
                                    </Fragment>
                                ))}
                            </h1>
                        </div>
                    </div>

                    <div className="grid-main gap-0 max-md:mt-6">
                        <div className="col-span-full md:col-[7/span_6]">
                            <p className="max-w-[32ch] leading-140 xl:font-medium" data-text>
                                {home4.hero.text}
                            </p>

                            <button
                                type="button"
                                className="button -xs -solid -button-type-1 mt-6 lg:mt-8"
                                data-button
                            >
                                <Image
                                    src={home4.hero.avatar.src}
                                    alt={home4.hero.avatar.alt}
                                    width={24}
                                    height={24}
                                    className="size-6 object-cover rounded-full"
                                    loading="eager"
                                />
                                {home4.hero.button}
                                <span className="size-1.5 rounded-full bg-current" />
                            </button>
                        </div>
                    </div>

                    <div className="absolute bottom-0 left-0">
                        <div
                            className="text-10 md:text-12 leading-130 font-medium uppercase"
                            data-info
                        >
                            {home4.hero.info[0]}
                            <br /> {home4.hero.info[1]}
                        </div>
                    </div>

                    <div className="absolute bottom-0 right-0">
                        <Plus size="xs" line="md" color="text-white" data-icon />
                    </div>
                </div>
            </div>
        </section>
    );
}
