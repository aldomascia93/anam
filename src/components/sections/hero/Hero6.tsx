'use client';

import { useGSAP } from '@gsap/react';
import { Fragment, useEffect, useRef } from 'react';

import { usePreloader } from '@/components/providers/PreloaderProvider';
import { useSmoothScroll } from '@/components/providers/SmoothScrollProvider';
import { Image } from '@/components/ui/Image';
import { home6 } from '@/data/home6';
import { gsap, ScrollTrigger, type SplitText, registerGsap } from '@/lib/gsap';
import { useImageTrail } from '@/lib/imageTrail';
import { splitTextIntoChars, splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

const TRAIL_IMAGES = Array.from({ length: 8 }, (_, index) => `imageTrail/${index + 1}.webp`);

/** Port of `sections/hero/Hero6.astro` + `modules/hero/Hero6.js` + `modules/ImageTrail.js`. */
export function Hero6() {
    const rootRef = useRef<HTMLElement>(null);
    const stackRef = useRef<HTMLDivElement>(null);
    const { intro } = usePreloader();
    const smoothScroll = useSmoothScroll();
    const smoothScrollRef = useRef(smoothScroll);

    useEffect(() => {
        smoothScrollRef.current = smoothScroll;
    }, [smoothScroll]);

    useImageTrail(rootRef, stackRef, TRAIL_IMAGES);

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const line = hero.querySelector<HTMLElement>('[data-line]');
            const dot = hero.querySelector<HTMLElement>('[data-el]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const info2 = hero.querySelector<HTMLElement>('[data-info2]');
            const titleMain = hero.querySelector<HTMLElement>('[data-title-main]');
            const title = hero.querySelector<HTMLElement>('[data-title]');

            if (!line || !dot || !info || !info2 || !titleMain || !title) {
                return;
            }

            const splits: SplitText[] = [];
            const infoSplit = splitTextIntoLines(info);
            const info2Split = splitTextIntoLines(info2);
            const titleMainSplit = splitTextIntoChars(titleMain);
            const titleSplit = splitTextIntoChars(title);

            splits.push(infoSplit, info2Split, titleMainSplit, titleSplit);

            const infoItems = infoSplit.lines;
            const info2Items = info2Split.lines;
            const titleMainItems = titleMainSplit.chars;
            const titleItems = titleSplit.chars;

            // Prepare: the hero starts at the top of the page with scroll locked.
            window.scrollTo(0, 0);
            smoothScrollRef.current.stop();

            gsap.set([header, dot].filter(Boolean), { opacity: 0, y: '24px' });
            gsap.set(line, { scaleX: 0, transformOrigin: 'left' });
            gsap.set([titleItems, infoItems, info2Items], { y: '100%' });

            const animation = {
                opacity: 1,
                y: '0px',
                duration: CONFIG.elementsDuration,
                ease: CONFIG.elementsEase,
            };

            const animationLines = {
                y: '0%',
                duration: 1.0,
                stagger: 0.08,
                ease: 'power4.out',
            };

            let timeline: gsap.core.Timeline | null = null;
            let titlesTimeline: gsap.core.Timeline | null = null;
            let cancelled = false;

            // Scroll-driven title swap: the main title leaves upwards while the
            // second title comes in from below.
            titlesTimeline = gsap
                .timeline()
                .fromTo(
                    titleMainItems,
                    { y: '0%' },
                    { y: '-100%', duration: 1.0, stagger: 0.02, ease: 'power4.in' },
                )
                .fromTo(
                    titleItems,
                    { y: '100%' },
                    { y: '0%', duration: 1.4, stagger: 0.02, ease: 'power4.out' },
                );

            ScrollTrigger.create({
                animation: titlesTimeline,
                trigger: hero,
                start: 'top top',
                end: '100%',
                scrub: true,
            });

            void intro.then(() => {
                if (cancelled) return;

                smoothScrollRef.current.stop();

                timeline = gsap.timeline({ delay: CONFIG.delay });
                const tl = timeline;

                tl.fromTo(
                    titleMainItems,
                    { y: '100%', opacity: 0, rotateY: '-120deg' },
                    {
                        y: '0%',
                        opacity: 1,
                        rotateY: '0deg',
                        duration: 1.2,
                        stagger: 0.04,
                        ease: 'expo.out',
                        onStart: () => {
                            gsap.set(titleMain, { opacity: 1 });
                            gsap.set(title, { opacity: 1 });
                        },
                    },
                );

                if (header) tl.to(header, animation, '<+=0.5');

                tl.to(
                    line,
                    { scaleX: 1, duration: CONFIG.elementsDuration, ease: 'power2.out' },
                    '<+=0.1',
                )
                    .to(dot, animation, '<+=0.3')
                    .to(infoItems, animationLines, '<+=0.2')
                    .to(info2Items, animationLines, '<+=0.2')
                    .call(() => {
                        smoothScrollRef.current.start();
                    });
            });

            return () => {
                cancelled = true;
                timeline?.kill();
                titlesTimeline?.kill();
                smoothScrollRef.current.start();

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
        <section ref={rootRef} className="overflow-clip relative z-0 h-[300vh]" data-hero-6>
            <div
                className="sticky top-0 min-h-screen pt-(--header-height) pb-5 md:pb-30"
                data-module="image-trail"
            >
                <div
                    ref={stackRef}
                    className="absolute w-[280px] aspect-4/3"
                    data-image-trail-images
                >
                    {TRAIL_IMAGES.map((image) => (
                        <Image
                            key={image}
                            src={image}
                            alt=""
                            sizes="280px"
                            className="size-full object-cover hidden"
                        />
                    ))}
                </div>

                <div className="h-px w-full bg-line-1" data-line />

                <div className="grid-main pt-8 md:pt-10 px-(--header-x)">
                    <div className="col-span-full max-md:row-2 md:col-span-3">
                        <div className="size-1.5 rounded-full bg-surface-1" data-el />
                    </div>

                    <div className="col-span-6 md:col-span-7">
                        <div className="text-10 md:text-12 leading-130 uppercase text-body-1 mb-8" data-info>
                            {home6.hero.location[0]}
                            <br />
                            {home6.hero.location[1]}
                        </div>
                    </div>

                    <div className="col-span-6 md:col-[span_2/-1] place-items-end">
                        <div
                            className="text-right text-14 md:text-16 lg:text-20 font-medium leading-100"
                            data-info2
                        >
                            {home6.hero.years}
                        </div>
                    </div>
                </div>

                <div className="grid-main px-(--header-x) mt-8 md:mt-12 lg:mt-8">
                    <div className="col-span-full md:col-[4/span_9]">
                        <div className="grid *:col-1 *:row-1">
                            <div className="mt-[25vh]">
                                <h1
                                    className="text-[22vw] sm:text-[12vw] lg:text-[12vw] 2xl:text-[10vw] leading-85 -tracking-3 perspective-distant ml-[-0.077em] opacity-0"
                                    data-title-main
                                >
                                    <span className="md:ml-[-0.6em]">
                                        {home6.hero.titleMain[0]}
                                        <br />
                                    </span>
                                    {home6.hero.titleMain[1]}
                                </h1>
                            </div>

                            <div>
                                <div
                                    className="text-[17vw] sm:text-[12vw] lg:text-[10vw] leading-85 -tracking-3 font-semibold ml-[-0.077em] opacity-0"
                                    data-title
                                >
                                    {home6.hero.titleLines.map((line, index) => (
                                        <Fragment key={line}>
                                            {index > 0 ? <br /> : null}
                                            {line}
                                        </Fragment>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
