'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { LocalTime } from '@/components/blocks/LocalTime';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Video } from '@/components/ui/Video';
import { home7 } from '@/data/home7';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

/** Port of `sections/hero/Hero7.astro` + `modules/hero/Hero7.js`. */
export function Hero7() {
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
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const info2 = hero.querySelector<HTMLElement>('[data-info2]');
            const dot = hero.querySelector<HTMLElement>('[data-dot]');
            const char1 = hero.querySelector<HTMLElement>('[data-char-1]');
            const char2 = hero.querySelector<HTMLElement>('[data-char-2]');
            const textElements = Array.from(hero.querySelectorAll<HTMLElement>('[data-text]'));

            if (!mediaWrap || !media || !info || !info2 || !dot || !char1 || !char2) {
                return;
            }

            const splits: SplitText[] = [];

            const infoSplit = splitTextIntoLines(info);
            const info2Split = splitTextIntoLines(info2);
            const textSplits = textElements.map((element) => splitTextIntoLines(element));

            splits.push(infoSplit, info2Split, ...textSplits);

            const infoItems = infoSplit.lines;
            const info2Items = info2Split.lines;
            const textItems = textSplits.flatMap((split) => split.lines);

            gsap.set([header].filter(Boolean), { opacity: 0, y: '24px' });
            gsap.set(media, { scale: 1.8 });
            gsap.set([infoItems, info2Items, textItems], { y: '100%' });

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
                duration: 1.4,
                stagger: 0.08,
                ease: 'power4.out',
            };

            void intro.then(() => {
                if (cancelled) return;

                timeline = gsap.timeline({ delay: CONFIG.delay });
                const tl = timeline;

                tl.fromTo(
                    mediaWrap,
                    { clipPath: 'inset(25% 20% 25% 20% round 24px)', opacity: 0 },
                    {
                        clipPath: 'inset(0% 0% 0% 0% round 0px)',
                        opacity: 1,
                        duration: 1.8,
                        ease: 'expo.inOut',
                    },
                    0,
                )
                    .fromTo(media, { scale: 1.8 }, { scale: 1, duration: 1.8, ease: 'expo.inOut' }, '<')
                    .fromTo(
                        dot,
                        { scale: 0.5, opacity: 0 },
                        { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' },
                        '>-=0.9',
                    )
                    .fromTo(
                        char1,
                        { x: '0.3em', opacity: 0 },
                        { x: '0em', opacity: 1, duration: 1.2, ease: 'expo.out' },
                        '<',
                    )
                    .fromTo(
                        char2,
                        { x: '-0.3em', opacity: 0 },
                        { x: '0em', opacity: 1, duration: 1.2, ease: 'expo.out' },
                        '<',
                    );

                if (header) tl.to(header, animation, '<+=0.2');

                tl.to(textItems, animationLines, '<+=0.1')
                    .to(infoItems, animationLines, '<+=0.1')
                    .to(info2Items, animationLines, '<+=0.4');
            });

            return () => {
                cancelled = true;
                timeline?.kill();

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
        <section ref={rootRef} className="overflow-clip relative -z-1" data-hero-7>
            <div className="fixed inset-0 -z-1">
                <div className="overflow-hidden size-full opacity-0" data-media-wrap>
                    <Video
                        autoPlay
                        muted
                        playsInline
                        loop
                        src={home7.hero.video}
                        className="brightness-50 grayscale-80 blur-[8px] size-full object-cover"
                        data-media
                    />
                </div>
            </div>

            <div className="flex flex-col h-screen pt-(--header-height) px-(--header-x)">
                <div className="absolute-center w-full px-[14vw]">
                    <h1 className="relative flex max-md:flex-col justify-between items-center gap-y-[12vh] text-[32vw] sm:text-[28vw] md:text-[24vw] leading-77 -tracking-4 font-medium px-(--header-x)">
                        <span data-char-1>{home7.hero.titleFirst}</span>
                        <span
                            className="md:absolute-center size-4 md:size-6 rounded-full bg-surface-3"
                            data-dot
                        />
                        <span data-char-2>{home7.hero.titleSecond}</span>
                    </h1>
                </div>

                <div className="absolute bottom-(--header-x) left-(--header-x)">
                    <div className="text-14 lg:text-20 leading-100 font-medium" data-info2>
                        {home7.hero.years}
                    </div>
                </div>

                <div className="flex justify-between max-md:mt-3">
                    <div className="md:absolute bottom-(--header-x) left-1/2 z-0">
                        <div data-info>
                            <div className="text-12 md:text-14 leading-100 tracking-2 font-medium uppercase">
                                {home7.hero.location}
                            </div>

                            <LocalTime
                                timezone={home7.hero.timezone}
                                initial={home7.hero.localTimeInitial}
                                className="text-12 md:text-14 leading-100 tracking-2 font-medium uppercase mt-1"
                            />
                        </div>
                    </div>

                    <div className="md:absolute bottom-(--header-x) right-(--header-x) z-0 md:text-right">
                        <div className="text-14 md:text-16 leading-100 font-medium" data-text>
                            {home7.hero.availability}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
