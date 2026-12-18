'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import type { ScrollStep } from '@/data/steps';
import { cn } from '@/lib/cn';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';
import { gsapMedia } from '@/lib/media';
import type { DataAttributes } from '@/lib/types';

export type StepsScrollProps = DataAttributes & {
    className?: string;
    title: string;
    text: string;
    /** Short titles shown in the sticky column. */
    titles: readonly string[];
    items: readonly ScrollStep[];
};

/**
 * Scroll-driven process list. Port of the `steps-scroll` block in
 * `pages/home-3.astro` + `modules/StepsScroll.js`.
 */
export function StepsScroll({ className, title, text, titles, items, ...props }: StepsScrollProps) {
    const rootRef = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const titleElements = Array.from(
                root.querySelectorAll<HTMLElement>('[data-scroll-step-title]'),
            );
            const contentElements = Array.from(
                root.querySelectorAll<HTMLElement>('[data-scroll-step-content]'),
            );

            if (!titleElements.length || titleElements.length !== contentElements.length) {
                return;
            }

            const matchMedia = gsap.matchMedia();

            matchMedia.add(gsapMedia().md, () => {
                let activeIndex = -1;

                const setActive = (index: number) => {
                    if (index < 0 || activeIndex === index) return;

                    activeIndex = index;

                    gsap.to(titleElements, {
                        opacity: 0.3,
                        duration: 0.3,
                        overwrite: true,
                    });

                    gsap.to(contentElements, {
                        opacity: 0.3,
                        duration: 0.3,
                        overwrite: true,
                    });

                    gsap.to(titleElements[index], {
                        opacity: 1,
                        duration: 0.3,
                        overwrite: true,
                    });

                    gsap.to(contentElements[index], {
                        opacity: 1,
                        duration: 0.3,
                        overwrite: true,
                    });
                };

                gsap.set(titleElements, { opacity: 0.3 });
                gsap.set(contentElements, { opacity: 0.3 });

                const triggers = contentElements.map((element, index) =>
                    ScrollTrigger.create({
                        trigger: element,
                        start: 'top center',
                        onEnter: () => setActive(index),
                        onLeaveBack: () => setActive(index - 1),
                    }),
                );

                return () => {
                    triggers.forEach((trigger) => trigger.kill());

                    gsap.set(titleElements, { clearProps: 'opacity' });
                    gsap.set(contentElements, { clearProps: 'opacity' });

                    activeIndex = -1;
                };
            });

            return () => matchMedia.revert();
        },
        { scope: rootRef },
    );

    return (
        <section ref={rootRef} className={cn('pt-section-lg pb-section-md', className)} {...props}>
            <div data-anim-container className="container">
                <div data-anim="slide-up delay-1" className="grid-main md:text-center">
                    <div className="col-span-full">
                        <h2 className="max-w-[7ch] text-48 sm:text-60 xl:text-120 leading-90 -trakcing-3 md:mx-auto">
                            {title}
                        </h2>
                    </div>

                    <div className="col-span-full">
                        <div className="size-1.5 mx-auto rounded-full bg-surface-3 hidden md:block mt-12" />

                        <p className="max-w-[44ch] mt-5 md:mt-8 md:mx-auto">{text}</p>
                    </div>
                </div>

                <div
                    data-anim="line delay-1"
                    className="h-px w-full bg-line-1 mt-10 md:mt-15 lg:mt-30"
                />

                <div
                    data-anim="slide-up delay-2"
                    className="grid-main gap-y-12 mt-8 lg:mt-15"
                    data-module="steps-scroll"
                    data-scroll-step
                >
                    <div className="col-span-full md:col-span-6">
                        <div className="sticky top-12 space-y-2 leading-100 font-medium">
                            {titles.map((item) => (
                                <div key={item} data-scroll-step-title>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="col-span-full md:col-span-6">
                        <div className="space-y-8 md:space-y-12 lg:space-y-15">
                            {items.map((item) => (
                                <div
                                    key={item.title}
                                    className="relative max-w-[22ch] text-24 md:text-32 lg:text-48 leading-110 -tracking-3 font-semibold medium"
                                    data-scroll-step-content
                                >
                                    {item.title}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
