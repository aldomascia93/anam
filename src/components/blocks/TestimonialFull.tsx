'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Icon } from '@/components/ui/Icon';
import { Image } from '@/components/ui/Image';
import { siteCopy } from '@/data/site';
import { testimonialsFull } from '@/data/testimonials';
import { gsap, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';
import type { DataAttributes } from '@/lib/types';

export type TestimonialFullProps = DataAttributes & {
    items?: typeof testimonialsFull;
    className?: string;
};

type Item = {
    element: HTMLElement;
    textItems: Element[];
    author: HTMLElement;
    tween: gsap.core.Timeline | null;
};

/** Port of `TestimonialFull.astro` + `modules/Testimonials.js`. */
export function TestimonialFull({ items = testimonialsFull, className, ...props }: TestimonialFullProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const { contextSafe } = useGSAP({ scope: rootRef });

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const counter = root.querySelector<HTMLElement>('[data-counter]');
            const buttonPrev = root.querySelector<HTMLElement>('[data-button-prev]');
            const buttonNext = root.querySelector<HTMLElement>('[data-button-next]');

            const splits: ReturnType<typeof splitTextIntoLines>[] = [];
            let activeIndex = 0;
            let previousHandler: (() => void) | null = null;
            let nextHandler: (() => void) | null = null;

            const itemElements = Array.from(root.querySelectorAll<HTMLElement>('[data-item]'));

            const list: Item[] = itemElements.map((element) => {
                const text = element.querySelector('[data-text]');
                const split = text ? splitTextIntoLines(text) : null;

                if (split) {
                    splits.push(split);
                }

                return {
                    element,
                    textItems: split?.lines ?? [],
                    author: element.querySelector<HTMLElement>('[data-author]') as HTMLElement,
                    tween: null,
                };
            });

            const setElements = () => {
                gsap.set(
                    list.slice(1).flatMap((item) => item.textItems),
                    { y: '100%' },
                );

                gsap.set(
                    list.slice(1).map((item) => item.author),
                    { opacity: 0, y: '24px' },
                );
            };

            const animateOut = (item: Item) => {
                item.tween?.kill();

                item.tween = gsap
                    .timeline()
                    .to(item.textItems, {
                        y: '-100%',
                        opacity: 0,
                        duration: 0.4,
                        stagger: 0.02,
                        delay: -0.2,
                        ease: 'power4.in',
                    })
                    .to(
                        item.author,
                        {
                            y: '-24px',
                            opacity: 0,
                            duration: 0.4,
                            ease: 'power4.in',
                        },
                        `<+=${item.textItems.length * 0.02 + 0.02}`,
                    );
            };

            const animateIn = (item: Item) => {
                item.tween?.kill();

                item.tween = gsap
                    .timeline()
                    .fromTo(
                        item.textItems,
                        { y: '100%' },
                        {
                            y: '0%',
                            opacity: 1,
                            duration: 1.0,
                            stagger: 0.06,
                            delay: 0.15,
                            ease: 'power4.out',
                        },
                    )
                    .fromTo(
                        item.author,
                        { y: '24px', opacity: 0 },
                        {
                            y: '0px',
                            opacity: 1,
                            duration: 0.6,
                            ease: 'power4.out',
                        },
                        `<+=${item.textItems.length * 0.06 + 0.06}`,
                    );
            };

            const setActiveIndexCounter = (index: number) => {
                if (counter) {
                    counter.textContent = String(index + 1).padStart(2, '0');
                }
            };

            const switchTo = contextSafe((nextIndex: number) => {
                const currentItem = list[activeIndex];
                const nextItem = list[nextIndex];

                animateOut(currentItem);
                animateIn(nextItem);
                setActiveIndexCounter(nextIndex);

                activeIndex = nextIndex;
            });

            setElements();

            if (buttonPrev) {
                previousHandler = () => {
                    const nextIndex = activeIndex === 0 ? list.length - 1 : activeIndex - 1;
                    switchTo(nextIndex);
                };

                buttonPrev.addEventListener('click', previousHandler);
            }

            if (buttonNext) {
                nextHandler = () => {
                    const nextIndex = activeIndex === list.length - 1 ? 0 : activeIndex + 1;
                    switchTo(nextIndex);
                };

                buttonNext.addEventListener('click', nextHandler);
            }

            return () => {
                if (buttonPrev && previousHandler) buttonPrev.removeEventListener('click', previousHandler);
                if (buttonNext && nextHandler) buttonNext.removeEventListener('click', nextHandler);

                list.forEach((item) => item.tween?.kill());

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
        <div ref={rootRef} className={className} data-module="testimonials" data-testimonials {...props}>
            <div data-anim="slide-up delay-1" className="grid-main items-center">
                <div className="col-span-6 md:col-span-3 row-start-1">
                    <div className="flex gap-5">
                        <button type="button" data-button-prev aria-label={siteCopy.testimonials.previous}>
                            <Icon name="arrow-left" className="size-5 md:size-6 lg:size-7" />
                        </button>

                        <button type="button" data-button-next aria-label={siteCopy.testimonials.next}>
                            <Icon name="arrow-right" className="size-5 md:size-6 lg:size-7" />
                        </button>
                    </div>
                </div>

                <div className="col-span-full md:col-span-10 lg:col-span-3">
                    <h2 className="text-14 sm:text-16 font-medium max-lg:mt-3">{siteCopy.testimonials.title}</h2>
                </div>

                <div className="col-[span_6/-1] lg:col-[span_2/-1] row-start-1 justify-items-end">
                    <div className="text-14 sm:text-20 leading-100 font-medium">
                        <span data-counter>01</span> / <span>0{items.length}</span>
                    </div>
                </div>
            </div>

            <div className="grid-main mt-8 xl:mt-20">
                <div className="col-span-full lg:col-[4/-1]">
                    <div data-anim="slide-up delay-1" className="relative z-0">
                        {items.map((item) => (
                            <div
                                key={item.name}
                                className="not-first:absolute first:relative top-0 left-0 w-full"
                                data-item
                            >
                                <div
                                    className="max-w-[36ch] text-20 md:text-32 lg:text-40 leading-120 md:leading-125 -tracking-2 font-medium"
                                    data-text
                                >
                                    <span className="inline-block w-[3ch] md:w-[5ch]" />“{item.text}”
                                </div>

                                <div className="mt-6 md:mt-10 xl:mt-14" data-author>
                                    <div className="flex items-center gap-3 md:gap-5">
                                        <Image
                                            className="size-12 md:size-15 rounded-full object-cover"
                                            src={item.img.avatar}
                                            alt={item.alt}
                                            width={80}
                                            height={80}
                                            sizes="(min-width: 768px) 60px, 48px"
                                        />

                                        <div>
                                            <h3 className="text-16 lg:text-20 leading-100 tracking-0 font-medium">
                                                {item.name}
                                            </h3>

                                            <div className="text-12 lg:text-14 leading-100 uppercase tracking-2 font-medium text-content-1 mt-1 lg:mt-2">
                                                {item.position}
                                            </div>
                                        </div>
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
