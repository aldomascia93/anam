'use client';

import { useGSAP } from '@gsap/react';
import Link from 'next/link';
import type { Route } from 'next';
import { useRef } from 'react';

import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Video } from '@/components/ui/Video';
import { home8 } from '@/data/home8';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { gsapMedia } from '@/lib/media';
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

/** Port of `sections/hero/Hero8.astro` + `modules/hero/Hero8.js`. */
export function Hero8() {
    const rootRef = useRef<HTMLElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const mediaWrap = hero.querySelector<HTMLElement>('[data-media-wrap]');
            const media = hero.querySelector<HTMLElement>('[data-media]');
            const line = hero.querySelector<HTMLElement>('[data-line]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const info2 = hero.querySelector<HTMLElement>('[data-info2]');
            const title = hero.querySelector<HTMLElement>('[data-title]');
            const text = hero.querySelector<HTMLElement>('[data-text]');
            const buttons = hero.querySelector<HTMLElement>('[data-buttons]');

            if (!mediaWrap || !media || !line || !info || !info2 || !title || !text || !buttons) {
                return;
            }

            const infoSplit = splitTextIntoLines(info);
            const info2Split = splitTextIntoLines(info2);
            const textSplit = splitTextIntoLines(text);
            const titleSplit = splitTextIntoChars(title);

            const splits: SplitText[] = [infoSplit, info2Split, textSplit, titleSplit];

            const infoItems = infoSplit.lines;
            const info2Items = info2Split.lines;
            const textItems = textSplit.lines;
            const titleItems = titleSplit.chars;

            gsap.set([header, buttons].filter(Boolean), { opacity: 0, y: '24px' });
            gsap.set(mediaWrap, { clipPath: 'inset(50% 50% 50% 50% round 24px)' });
            gsap.set(media, { scale: 1.8 });
            gsap.set(line, { scaleX: 0, transformOrigin: 'left' });
            gsap.set([...titleItems, ...infoItems, ...info2Items, ...textItems], { y: '100%' });

            let timeline: gsap.core.Timeline | null = null;
            let matchMedia: ReturnType<typeof gsap.matchMedia> | null = null;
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
                stagger: 0.06,
                ease: 'power4.out',
            };

            void intro.then(() => {
                if (cancelled) return;

                timeline = gsap.timeline({ delay: CONFIG.delay });
                const tl = timeline;

                matchMedia = gsap.matchMedia();
                matchMedia.add(gsapMedia(), (context) => {
                    const conditions = context.conditions as Record<string, boolean>;

                    tl.fromTo(
                        mediaWrap,
                        { clipPath: 'inset(50% 50% 50% 50% round 24px)' },
                        {
                            clipPath: conditions.md
                                ? CONFIG.bgClipPath.md
                                : CONFIG.bgClipPath.base,
                            duration: 1.2,
                            ease: 'expo.inOut',
                            onStart: () => {
                                gsap.set(mediaWrap, { opacity: 1 });
                            },
                        },
                    )
                        .fromTo(
                            mediaWrap,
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
                        .to(
                            media,
                            {
                                scale: 1,
                                duration: 1.0,
                                ease: 'expo.inOut',
                            },
                            '<',
                        );

                    if (header) tl.to(header, animation, '<+=0.5');

                    tl.to(
                        titleItems,
                        {
                            y: '0%',
                            duration: 1.2,
                            stagger: 0.01,
                            ease: 'expo.out',
                        },
                        '<',
                    )
                        .to(
                            line,
                            {
                                scaleX: 1,
                                duration: 0.8,
                                ease: 'power4.inOut',
                            },
                            '<',
                        )
                        .to(textItems, animationLines, '<+=0.4')
                        .to(buttons, animation, '<+=0.3')
                        .to(infoItems, animationLines, '<+=0.1')
                        .to(info2Items, animationLines, '<');
                });
            });

            return () => {
                cancelled = true;
                timeline?.kill();
                matchMedia?.revert();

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
        <section ref={rootRef} className="relative -z-1 h-screen" data-hero-8>
            <div className="overflow-clip fixed inset-0 -z-1">
                <div className="size-full opacity-0" data-media-wrap>
                    <Video
                        autoPlay
                        muted
                        playsInline
                        loop
                        src={home8.hero.video}
                        className="grayscale-100 brightness-90 blur-[8px] size-full object-cover"
                        data-media
                    />
                </div>
            </div>

            <div className="h-full pt-(--header-height)">
                <div className="h-px w-full bg-line-1" data-line />

                <div className="container h-full">
                    <div className="flex flex-col sm:justify-center sm:items-center h-full sm:text-center max-sm:pt-[15vh] lg:pb-15">
                        <h1
                            className="md:max-w-[18ch] text-[7.6vh] sm:text-[8.4vw] md:text-[7.6vw] lg:text-[7.2vw] leading-90 -tracking-4"
                            data-title
                        >
                            {home8.hero.title[0]}{' '}
                            {home8.hero.title[1]}
                        </h1>

                        <div className="md:absolute left-1/2 bottom-(--header-x) md:-translate-x-1/2 mt-8 sm:mt-10">
                            <p className="max-w-[40ch] sm:mx-auto" data-text>
                                {home8.hero.text}
                            </p>
                        </div>

                        <div
                            className="flex items-center gap-6 mt-8 sm:mt-12 lg:mt-15"
                            data-buttons
                        >
                            {home8.hero.buttons.map((button) => (
                                <Link
                                    key={button.label}
                                    href={button.href as Route}
                                    className="text-14 md:text-18 leading-100 font-semibold"
                                >
                                    {button.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div className="absolute bottom-(--header-x) left-(--header-x)">
                        <div
                            className="text-10 md:text-12 leading-130 tracking-3 font-medium uppercase text-content-1"
                            data-info
                        >
                            {home8.hero.location[0]}
                            <br /> {home8.hero.location[1]}
                        </div>
                    </div>

                    <div className="absolute bottom-(--header-x) right-(--header-x)">
                        <div className="text-14 sm:text-20 leading-100 font-medium" data-info2>
                            {home8.hero.years}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
