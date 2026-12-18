'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Image } from '@/components/ui/Image';
import { testimonialsFull } from '@/data/testimonials';
import { cn } from '@/lib/cn';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';

export type TestimonialCircleProps = {
    items?: typeof testimonialsFull;
    className?: string;
};

const CONFIG = {
    switchInterval: 7000,
};

const circumference = 2 * Math.PI * 42;

type Item = {
    textItems: Element[];
    author: HTMLElement | null;
    tween: gsap.core.Animation | null;
};

type PaginationItem = {
    element: HTMLElement;
    progress: SVGCircleElement | null;
    tween: gsap.core.Animation | null;
};

/**
 * Auto-advancing testimonials with a circular progress pagination.
 * Port of `blocks/testimonials/TestimonialFull4.astro` + `modules/CircleTestimonials.js`.
 */
export function TestimonialCircle({
    items = testimonialsFull.slice(0, 3),
    className,
}: TestimonialCircleProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const splits: SplitText[] = [];
            let activeIndex = 0;

            const entries: Item[] = Array.from(
                root.querySelectorAll<HTMLElement>('[data-item]'),
            ).map((element) => {
                const text = element.querySelector<HTMLElement>('[data-text]');
                const split = text ? splitTextIntoLines(text) : null;

                if (split) splits.push(split);

                return {
                    textItems: split?.lines ?? [],
                    author: element.querySelector<HTMLElement>('[data-author]'),
                    tween: null,
                };
            });

            const pagination: PaginationItem[] = Array.from(
                root.querySelectorAll<HTMLElement>('[data-pagination-item]'),
            ).map((element) => ({
                element,
                progress: element.querySelector<SVGCircleElement>('[data-progress-circle]'),
                tween: null,
            }));

            if (!entries.length || entries.length !== pagination.length) return;

            const setElements = () => {
                gsap.set(
                    entries.slice(1).flatMap((entry) => entry.textItems),
                    { y: '100%' },
                );

                pagination.forEach((entry, index) => {
                    gsap.set(entry.progress, {
                        strokeDasharray: circumference,
                        strokeDashoffset: circumference,
                    });

                    if (index > 0) {
                        gsap.set(entry.element, { opacity: 0.4 });
                    }
                });

                gsap.set(
                    entries.slice(1).map((entry) => entry.author),
                    { y: '24px', opacity: 0 },
                );
            };

            const animateOut = (entry: Item) => {
                entry.tween?.kill();

                entry.tween = gsap
                    .timeline()
                    .to(entry.textItems, {
                        y: '-100%',
                        duration: 0.4,
                        stagger: 0.015,
                        delay: -0.2,
                        ease: 'power3.in',
                    })
                    .to(
                        entry.author,
                        {
                            y: '-24px',
                            opacity: 0,
                            duration: 0.4,
                            ease: 'power3.in',
                        },
                        `<+=${entry.textItems.length * 0.015 + 0.015}`,
                    );
            };

            const animateIn = (entry: Item) => {
                entry.tween?.kill();

                entry.tween = gsap
                    .timeline()
                    .fromTo(
                        entry.textItems,
                        { y: '100%' },
                        {
                            y: '0%',
                            duration: 0.8,
                            stagger: 0.06,
                            delay: 0.1,
                            ease: 'power3.out',
                        },
                    )
                    .fromTo(
                        entry.author,
                        { y: '24px' },
                        {
                            y: '0px',
                            opacity: 1,
                            duration: 0.6,
                            ease: 'power3.out',
                        },
                        `<+=${entry.textItems.length * 0.06 + 0.06}`,
                    );
            };

            const animatePaginationOut = (entry: PaginationItem) => {
                entry.tween?.kill();

                entry.tween = gsap
                    .timeline()
                    .to(entry.element, {
                        opacity: 0.4,
                        duration: 0.4,
                        delay: -0.2,
                        ease: 'power3.in',
                    })
                    .to(
                        entry.progress,
                        {
                            strokeDashoffset: circumference,
                            duration: 0.4,
                            ease: 'power3.in',
                            onComplete: () => {
                                entry.tween = null;

                                gsap.set(entry.progress, {
                                    strokeDashoffset: circumference,
                                });
                            },
                        },
                        '<',
                    );
            };

            const animatePaginationIn = (entry: PaginationItem) => {
                entry.tween?.kill();

                gsap.to(entry.element, {
                    opacity: 1,
                    duration: 0.4,
                    ease: 'power3.out',
                });

                gsap.set(entry.progress, { strokeDashoffset: circumference });

                entry.tween = null;
            };

            const stopProgress = () => {
                const entry = pagination[activeIndex];

                entry?.tween?.kill();
                if (entry) entry.tween = null;
            };

            const startProgress = () => {
                const entry = pagination[activeIndex];

                if (!entry) return;

                entry.tween?.kill();

                entry.tween = gsap.to(entry.progress, {
                    strokeDashoffset: 0,
                    duration: CONFIG.switchInterval / 1000,
                    ease: 'none',
                    onComplete: () => {
                        entry.tween = null;

                        const nextIndex =
                            activeIndex === entries.length - 1 ? 0 : activeIndex + 1;

                        switchTo(nextIndex);
                    },
                });
            };

            function switchTo(nextIndex: number) {
                if (nextIndex === activeIndex) return;

                const currentEntry = entries[activeIndex];
                const nextEntry = entries[nextIndex];

                if (!currentEntry || !nextEntry) return;

                stopProgress();
                animatePaginationOut(pagination[activeIndex]);
                animatePaginationIn(pagination[nextIndex]);
                animateOut(currentEntry);
                animateIn(nextEntry);

                activeIndex = nextIndex;

                startProgress();
            }

            setElements();

            const handlers = pagination.map((entry, index) => {
                const handler = () => switchTo(index);

                entry.element.addEventListener('click', handler);

                return { element: entry.element, handler };
            });

            startProgress();

            return () => {
                handlers.forEach(({ element, handler }) => {
                    element.removeEventListener('click', handler);
                });

                entries.forEach((entry) => entry.tween?.kill());
                pagination.forEach((entry) => entry.tween?.kill());

                splits.forEach((split) => {
                    if (split.elements?.[0]?.isConnected) {
                        split.revert();
                    }
                });
            };
        },
        { scope: rootRef },
    );

    return (
        <div
            ref={rootRef}
            className={cn(className)}
            data-module="circle-testimonials"
            data-circle-testimonials
        >
            <div className="grid-main justify-items-center mt-8 xl:mt-0">
                <div data-anim-container className="col-span-full xl:col-[3/span_8]">
                    <div data-anim="slide-up delay-1" className="flex justify-center gap-1">
                        {items.map((item) => (
                            <div
                                key={item.name}
                                className="w-20 md:w-25 lg:w-30"
                                data-pagination-item
                                data-cursor=""
                            >
                                <div className="relative size-5 mx-auto mb-4" data-progress>
                                    <svg
                                        className="size-full -rotate-90"
                                        viewBox="0 0 100 100"
                                        aria-hidden="true"
                                    >
                                        <circle
                                            className="stroke-surface-3"
                                            cx="50"
                                            cy="50"
                                            r="42"
                                            fill="none"
                                            strokeWidth={8}
                                            data-progress-circle
                                        />
                                    </svg>

                                    <div className="absolute inset-0 m-auto size-1.5 rounded-full bg-surface-3" />
                                </div>

                                <div className="overflow-clip relative w-full aspect-3/4 rounded-16 md:rounded-24">
                                    <Image
                                        className="size-full object-cover"
                                        src={item.project.img.portrait}
                                        alt={item.project.alt}
                                        sizes="(min-width: 1024px) 120px, (min-width: 768px) 100px, 80px"
                                    />
                                </div>

                                <div className="text-center text-14 leading-120 font-medium px-2 mt-3">
                                    {item.project.title}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div
                        data-anim="slide-up delay-2"
                        className="relative z-0 mt-10 md:mt-12 lg:mt-20"
                    >
                        {items.map((item) => (
                            <div
                                key={item.name}
                                className="not-first:absolute first:relative top-0 left-0 w-full text-center"
                                data-item
                            >
                                <div
                                    className="max-w-[25ch] text-28 md:text-40 lg:text-60 leading-110 -tracking-3 font-semibold"
                                    data-text
                                >
                                    “{item.text}”
                                </div>

                                <div className="mt-8 md:mt-10 xl:mt-20" data-author>
                                    <h4 className="text-16 md:text-20 leading-100 tracking-0 font-medium">
                                        {item.name}
                                    </h4>

                                    <div className="text-12 md:text-14 leading-100 uppercase tracking-2 font-medium text-content-1 mt-2 lg:mt-3">
                                        {item.position}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
