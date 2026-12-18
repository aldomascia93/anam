'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Glare } from '@/components/blocks/Glare';
import { usePreloader } from '@/components/providers/PreloaderProvider';
import { Image } from '@/components/ui/Image';
import { Plus } from '@/components/ui/Plus';
import { home3 } from '@/data/home3';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoChars, splitTextIntoLines } from '@/lib/splitText';

const CONFIG = {
    elementsDuration: 1.0,
    elementsEase: 'power4.out',
    delay: 0.5,
};

/** Port of `sections/hero/Hero3.astro` + `modules/hero/Hero3.js`. */
export function Hero3() {
    const rootRef = useRef<HTMLElement>(null);
    const { intro } = usePreloader();

    useGSAP(
        () => {
            registerGsap();

            const hero = rootRef.current;

            if (!hero) return;

            const header = document.querySelector<HTMLElement>('[data-header]');
            const glare = hero.querySelector<HTMLElement>('[data-glare]');
            const info = hero.querySelector<HTMLElement>('[data-info]');
            const list = hero.querySelector<HTMLElement>('[data-list]');
            const info2 = hero.querySelector<HTMLElement>('[data-info2]');
            const icons = hero.querySelector<HTMLElement>('[data-icons]');
            const text = hero.querySelector<HTMLElement>('[data-text]');
            const button = hero.querySelector<HTMLElement>('[data-button]');
            const titles = Array.from(hero.querySelectorAll<HTMLElement>('[data-title]'));

            if (!info || !list || !info2 || !icons || !text || !button || !titles.length) {
                return;
            }

            const splits: SplitText[] = [];
            const titleSplits = titles.map((title) => splitTextIntoChars(title));
            const titleItems = titleSplits.flatMap((split) => split.chars);

            const infoSplit = splitTextIntoLines(info);
            const listSplit = splitTextIntoLines(list);
            const info2Split = splitTextIntoLines(info2);
            const textSplit = splitTextIntoLines(text);

            splits.push(...titleSplits, infoSplit, listSplit, info2Split, textSplit);

            const infoItems = infoSplit.lines;
            const listItems = listSplit.lines;
            const info2Items = info2Split.lines;
            const textItems = textSplit.lines;

            gsap.set([header, glare, button], { opacity: 0, y: '24px' });
            gsap.set([...textItems, ...infoItems, ...info2Items, ...listItems, icons], {
                y: '100%',
            });
            gsap.set(titleItems, { x: '1em' });

            let timeline: gsap.core.Timeline | null = null;
            let cancelled = false;

            const animation = {
                opacity: 1,
                y: '0px',
                duration: CONFIG.elementsDuration,
                ease: CONFIG.elementsEase,
            };

            const animationItems = {
                y: '0%',
                duration: 1.0,
                stagger: 0.08,
                ease: 'power4.out',
            };

            void intro.then(() => {
                if (cancelled) return;

                timeline = gsap.timeline({ delay: CONFIG.delay });

                if (header) timeline.to(header, animation);

                timeline
                    .to(infoItems, animationItems, '<+=0.2')
                    .to(listItems, animationItems, '<+=0.1')
                    .to(info2Items, animationItems, '<+=0.1')
                    .to(icons, animation, '<+=0.3')
                    .to(textItems, animationItems, '<+=0.1')
                    .to(button, animation, '<+=0.3')
                    .to(
                        titleItems,
                        {
                            x: '0em',
                            duration: 1.6,
                            stagger: 0.04,
                            ease: 'expo.out',
                        },
                        '>-=1.0',
                    );

                if (glare) timeline.to(glare, animation, '<+=0.1');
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
        <section ref={rootRef} className="overflow-hidden relative z-0" data-hero-3>
            <Glare className="top-0 left-0 -translate-y-1/2 -translate-x-3/12" data-glare />

            <div className="flex flex-col min-h-screen pt-20 sm:pt-22 pb-(--header-x) px-(--header-x)">
                <div className="h-full">
                    <div className="grid-main gap-0 sm:gap-y-8">
                        <div className="col-span-6 sm:col-span-6 max-md:col-start-7 max-sm:row-2 max-sm:order-2">
                            <div
                                className="text-10 md:text-12 leading-130 tracking-2 font-medium uppercase text-content-1"
                                data-info
                            >
                                {home3.hero.info[0]}
                                <br /> {home3.hero.info[1]}
                            </div>
                        </div>

                        <div className="col-span-6 sm:col-span-3 max-sm:row-span-2 max-sm:order-1">
                            <div
                                className="flex flex-col gap-2 text-14 leading-100 font-medium"
                                data-list
                            >
                                {home3.hero.list.map((item) => (
                                    <div key={item}>{item}</div>
                                ))}
                            </div>
                        </div>

                        <div className="col-[7/span_6] sm:col-span-3 max-sm:row-1 max-sm:order-3">
                            <div className="flex max-sm:items-end md:justify-end" data-info2>
                                <div className="text-16 md:text-18 lg:text-20 font-medium">
                                    {home3.hero.years}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="overflow-clip pt-12 sm:pt-20 xl:pt-25">
                        <div className="grid-main gap-0" data-icons>
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="col-span-3">
                                    <Plus
                                        size=""
                                        line="sm"
                                        color="text-content-base/40"
                                        className="size-3 sm:size-3"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid-main gap-0 pt-12 sm:pt-15 xl:pt-20">
                        <div className="col-span-full sm:col-[7/span_5] xl:col-[7/span_3]">
                            <p className="max-w-[38ch]" data-text>
                                {home3.hero.text}
                            </p>

                            <button
                                type="button"
                                className="button -xs -solid -button-type-1 mt-6"
                                data-button
                            >
                                <Image
                                    src={home3.hero.avatar}
                                    alt="Portrait of a team member"
                                    width={24}
                                    height={24}
                                    className="size-6 object-cover rounded-full"
                                    loading="eager"
                                />
                                {home3.hero.button}
                                <span className="size-1.5 rounded-full bg-current" />
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-auto">
                    <h1 className="grid-main gap-0 text-[18vw] sm:text-[12vw] md:text-[10vw] 2xl:text-[9vw] leading-95 -tracking-4">
                        <span className="col-span-full sm:col-span-6" data-title>
                            {home3.hero.title[0]}
                        </span>

                        <span className="col-span-full sm:col-span-6" data-title>
                            {home3.hero.title[1]}
                        </span>
                    </h1>
                </div>
            </div>
        </section>
    );
}
