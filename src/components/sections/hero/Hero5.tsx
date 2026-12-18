'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { LocalTime } from '@/components/blocks/LocalTime';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Video } from '@/components/ui/Video';
import { home5 } from '@/data/home5';
import { initSectionScrollShift } from '@/lib/animations';
import { useFitText } from '@/lib/fitText';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoChars, splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

/** Port of `sections/hero/Hero5.astro` + `modules/hero/Hero5.js`. */
export function Hero5() {
    const rootRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const { intro } = usePreloader();

    useFitText(titleRef);

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;
            const title = titleRef.current;

            if (!hero || !title) return;

            const scrollShift = initSectionScrollShift(hero, { start: 'bottom bottom' });

            const header = document.querySelector<HTMLElement>('[data-header]');
            const line = hero.querySelector<HTMLElement>('[data-line]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const textElements = Array.from(hero.querySelectorAll<HTMLElement>('[data-text]'));
            const info2 = hero.querySelector<HTMLElement>('[data-info2]');
            const media = hero.querySelector<HTMLElement>('[data-media]');

            if (!line || !info || !info2 || !media || !textElements.length) {
                return () => scrollShift();
            }

            const mediaRadius = getComputedStyle(media).borderRadius;

            const splits: SplitText[] = [];

            const infoSplit = splitTextIntoLines(info);
            const info2Split = splitTextIntoLines(info2);
            const textSplits = textElements.map((element) => splitTextIntoLines(element));
            const titleSplit = splitTextIntoChars(title);

            splits.push(infoSplit, info2Split, ...textSplits, titleSplit);

            const infoItems = infoSplit.lines;
            const info2Items = info2Split.lines;
            const textItems = textSplits.flatMap((split) => split.lines);
            const titleChars = titleSplit.chars;

            gsap.set([header].filter(Boolean), { opacity: 0, y: '48px' });
            gsap.set(line, { scaleX: 0, transformOrigin: 'left' });
            gsap.set([infoItems, textItems, info2Items], { y: '100%' });
            gsap.set(media, {
                clipPath: `inset(50% 50% 50% 50% round ${mediaRadius})`,
            });

            const rect = title.getBoundingClientRect();
            const center = window.innerHeight / 2;
            const titleCenter = rect.top + rect.height / 2;

            gsap.set(title, { y: center - titleCenter });
            gsap.set(titleChars, { x: '1em' });

            let timeline: gsap.core.Timeline | null = null;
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
                stagger: 0.08,
                ease: 'power4.out',
            };

            void intro.then(() => {
                if (cancelled) return;

                timeline = gsap.timeline({ delay: CONFIG.delay });
                const tl = timeline;

                tl.to(
                    titleChars,
                    {
                        x: '0em',
                        duration: 1.4,
                        stagger: 0.04,
                        ease: 'expo.out',
                    },
                    '',
                )
                    .to(
                        title,
                        {
                            y: '0px',
                            duration: 1.4,
                            ease: 'expo.inOut',
                        },
                        '>-=0.7',
                    );

                if (header) tl.to(header, animation, '>-=0.8');

                tl.to(
                    line,
                    {
                        scaleX: 1,
                        duration: CONFIG.elementsDuration,
                    },
                    '<+=0.1',
                )
                    .to(infoItems, animationLines, '<+=0.1')
                    .to(textItems, animationLines, '<+=0.2')
                    .to(info2Items, animationLines, '<+=0.2')
                    .fromTo(
                        media,
                        {
                            clipPath: `inset(50% 50% 50% 50% round ${mediaRadius})`,
                        },
                        {
                            clipPath: `inset(0% 0% 0% 0% round ${mediaRadius})`,
                            duration: 1.2,
                            ease: 'expo.out',
                        },
                        '<+=0.2',
                    );
            });

            return () => {
                cancelled = true;
                timeline?.kill();
                scrollShift();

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
            className="overflow-clip relative z-0 h-lvh"
            data-hero-5
        >
            <div
                className="absolute inset-0 -z-1 opacity-15 dark:opacity-4 bg-linear-to-b from-surface-1 to-surface-1/0"
                data-glare
            />

            <div className="flex flex-col h-full pt-(--header-height) pb-4 lg:pb-(--header-x)">
                <div className="hidden sm:block h-px w-full bg-line-1" data-line />

                <div className="flex flex-col sm:justify-between h-full px-(--header-x)">
                    <div className="grid-main sm:pt-10 lg:pt-10">
                        <div className="col-span-6 sm:col-[1/span_6] lg:col-span-2 row-start-1 max-sm:row-start-2">
                            <div
                                className="text-12 sm:text-14 lg:text-20 leading-100 font-medium"
                                data-info
                            >
                                {home5.hero.years}
                            </div>
                        </div>

                        <div className="col-span-full sm:col-[1/span_6] lg:col-span-4 sm:max-lg:row-start-2">
                            <div className="max-sm:mt-6">
                                <div
                                    className="text-14 md:text-16 leading-100 font-medium"
                                    data-text
                                >
                                    {home5.hero.subtitle}
                                </div>

                                <p className="max-w-[36ch] mt-3 sm:mt-5" data-text>
                                    {home5.hero.text}
                                </p>

                                <div
                                    className="text-14 md:text-16 leading-100 font-medium mt-5 sm:mt-10"
                                    data-text
                                >
                                    {home5.hero.availability}
                                </div>
                            </div>
                        </div>

                        <div className="col-span-6 sm:col-[1/span_6] lg:col-span-3 max-sm:row-start-2 sm:max-lg:row-start-3">
                            <div className="max-sm:text-right" data-info2>
                                <div className="text-10 sm:text-12 leading-100 tracking-2 font-medium uppercase">
                                    {home5.hero.location}
                                </div>

                                <LocalTime
                                    timezone={home5.hero.timezone}
                                    initial={home5.hero.localTimeInitial}
                                    className="text-10 sm:text-12 leading-100 tracking-2 font-medium uppercase mt-1 md:mt-2"
                                />
                            </div>
                        </div>

                        <div className="col-span-full sm:col-span-6 lg:col-[span_3/-1] sm:row-span-3 row-start-1">
                            <div className="flex justify-end max-sm:mb-4">
                                <div
                                    className="overflow-hidden w-full lg:max-w-[400px] aspect-16/10 lg:aspect-3/2 rounded-16 md:rounded-24"
                                    data-media
                                >
                                    <Video
                                        autoPlay
                                        muted
                                        playsInline
                                        loop
                                        src={home5.hero.video}
                                        className="contrast-120 brightness-90 size-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full mt-auto">
                        <h1
                            ref={titleRef}
                            className="md:text-center text-[19vw] sm:text-[12vw] md:text-[13.8vw] leading-85 sm:leading-75 -tracking-5 font-medium uppercase mx-[-0.03em] max-sm:mt-4"
                            data-title
                        >
                            {home5.hero.title}
                        </h1>
                    </div>
                </div>
            </div>
        </section>
    );
}
