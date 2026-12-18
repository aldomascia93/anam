'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Image } from '@/components/ui/Image';
import { siteCopy } from '@/data/site';
import { testimonialsFull } from '@/data/testimonials';
import { cn } from '@/lib/cn';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';

import { Icon } from '../../ui/Icon';

export type TestimonialFull2Props = {
    items?: typeof testimonialsFull;
    className?: string;
};

type Item = {
    textItems: Element[];
    author: HTMLElement | null;
    image: HTMLElement | null;
    tween: gsap.core.Animation | null;
};

/**
 * Image + quote slider with a text counter.
 * Port of `blocks/testimonials/TestimonialFull2.astro` + `modules/Testimonials.js` (`Testimonials2`).
 */
export function TestimonialFull2({
    items = testimonialsFull,
    className,
}: TestimonialFull2Props) {
    const rootRef = useRef<HTMLDivElement>(null);
    const counterRef = useRef<HTMLSpanElement>(null);
    const switchRef = useRef<(index: number) => void>(() => {});
    const { contextSafe } = useGSAP({ scope: rootRef });

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const splits: SplitText[] = [];
            const images = Array.from(root.querySelectorAll<HTMLElement>('[data-image]'));

            const entries: Item[] = Array.from(
                root.querySelectorAll<HTMLElement>('[data-item]'),
            ).map((element, index) => {
                const text = element.querySelector<HTMLElement>('[data-text]');
                const split = text ? splitTextIntoLines(text) : null;

                if (split) splits.push(split);

                return {
                    textItems: split?.lines ?? [],
                    author: element.querySelector<HTMLElement>('[data-author]'),
                    image: images[index] ?? null,
                    tween: null,
                };
            });

            if (!entries.length) return;

            const counter = counterRef.current;
            let activeIndex = 0;

            const setCounter = (index: number) => {
                if (!counter) return;

                counter.textContent = String(index + 1).padStart(2, '0');
            };

            gsap.set(entries.slice(1).flatMap((entry) => entry.textItems), { y: '100%' });
            gsap.set(
                entries
                    .slice(1)
                    .map((entry) => entry.image)
                    .filter(Boolean),
                { clipPath: 'inset(50% round 24px)' },
            );
            gsap.set(
                entries
                    .slice(1)
                    .map((entry) => entry.author)
                    .filter(Boolean),
                { opacity: 0, y: '24px' },
            );

            const animateOut = (entry: Item) => {
                entry.tween?.kill();

                entry.tween = gsap
                    .timeline()
                    .to(entry.image, {
                        clipPath: 'inset(10% round 24px)',
                        opacity: 0,
                        duration: 0.4,
                        delay: -0.2,
                        ease: 'power4.in',
                    })
                    .to(
                        entry.textItems,
                        {
                            y: '-100%',
                            opacity: 0,
                            duration: 0.4,
                            stagger: 0.02,
                            ease: 'power4.in',
                        },
                        '<',
                    )
                    .to(
                        entry.author,
                        {
                            y: '-24px',
                            opacity: 0,
                            duration: 0.4,
                            ease: 'power4.in',
                        },
                        `<+=${entry.textItems.length * 0.02 + 0.02}`,
                    );
            };

            const animateIn = (entry: Item) => {
                entry.tween?.kill();

                entry.tween = gsap
                    .timeline()
                    .to(entry.image, {
                        clipPath: 'inset(0% round 24px)',
                        opacity: 1,
                        duration: 1.0,
                        delay: 0.15,
                        ease: 'power4.out',
                    })
                    .fromTo(
                        entry.textItems,
                        { y: '100%' },
                        {
                            y: '0%',
                            opacity: 1,
                            duration: 1.0,
                            stagger: 0.06,
                            ease: 'power4.out',
                        },
                        '<',
                    )
                    .fromTo(
                        entry.author,
                        { y: '24px', opacity: 0 },
                        {
                            y: '0px',
                            opacity: 1,
                            duration: 0.6,
                            ease: 'power4.out',
                        },
                        `<+=${entry.textItems.length * 0.06 + 0.06}`,
                    );
            };

            switchRef.current = contextSafe((nextIndex: number) => {
                if (nextIndex === activeIndex) return;

                const currentEntry = entries[activeIndex];
                const nextEntry = entries[nextIndex];

                if (!currentEntry || !nextEntry) return;

                animateOut(currentEntry);
                animateIn(nextEntry);

                setCounter(nextIndex);
                activeIndex = nextIndex;
            });

            const onPrev = () =>
                switchRef.current(activeIndex === 0 ? entries.length - 1 : activeIndex - 1);
            const onNext = () =>
                switchRef.current(activeIndex === entries.length - 1 ? 0 : activeIndex + 1);

            const prevButton = root.querySelector<HTMLElement>('[data-button-prev]');
            const nextButton = root.querySelector<HTMLElement>('[data-button-next]');

            prevButton?.addEventListener('click', onPrev);
            nextButton?.addEventListener('click', onNext);

            return () => {
                prevButton?.removeEventListener('click', onPrev);
                nextButton?.removeEventListener('click', onNext);

                entries.forEach((entry) => entry.tween?.kill());

                splits.forEach((split) => {
                    if (split.elements?.[0]?.isConnected) {
                        split.revert();
                    }
                });
            };
        },
        { scope: rootRef, dependencies: [], revertOnUpdate: true },
    );

    return (
        <div
            ref={rootRef}
            className={cn('grid-main gap-y-8', className)}
            data-module="testimonials-2"
            data-testimonials-2
        >
            <div className="col-span-full md:col-span-4 xl:col-span-3">
                <div className="overflow-clip grid *:col-1 *:row-1 max-sm:max-w-[200px] w-full aspect-2/3 md:aspect-3/5 rounded-24">
                    {items.map((item) => (
                        <div key={item.name} className="relative size-full" data-image>
                            <Image
                                src={item.img.portrait}
                                alt={item.alt}
                                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 200px"
                                className="size-full object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="col-span-full md:col-[7/-1]">
                <div className="flex flex-wrap justify-between items-center">
                    <div className="flex gap-4">
                        <button
                            type="button"
                            className="relative flex justify-center items-center"
                            data-button-prev
                            aria-label={siteCopy.testimonials.previous}
                        >
                            <span className="absolute -inset-2" />
                            <Icon name="arrow-left" className="size-5 md:size-6 lg:size-7" />
                        </button>

                        <button
                            type="button"
                            className="relative flex justify-center items-center"
                            data-button-next
                            aria-label={siteCopy.testimonials.next}
                        >
                            <span className="absolute -inset-2" />
                            <Icon name="arrow-right" className="size-5 md:size-6 lg:size-7" />
                        </button>
                    </div>

                    <div className="text-14 md:text-16 leading-100 font-medium">
                        <span ref={counterRef} data-counter>
                            01
                        </span>{' '}
                        / <span>{String(items.length).padStart(2, '0')}</span>
                    </div>
                </div>

                <div className="relative z-0 mt-10 sm:mt-12 lg:mt-25">
                    {items.map((item) => (
                        <div
                            key={item.name}
                            className="not-first:absolute first:relative top-0 left-0 w-full"
                            data-item
                        >
                            <div
                                className="text-24 md:text-28 lg:text-40 xl:text-48 leading-110 -tracking-2 font-semibold"
                                data-text
                            >
                                <span className="hidden md:inline-block w-[4ch]" />“{item.text}”
                            </div>

                            <div className="mt-8 md:mt-8 xl:mt-15" data-author>
                                <h3 className="text-14 md:text-18 lg:text-20 leading-100 font-medium">
                                    {item.name}
                                </h3>

                                <div className="text-12 md:text-14 leading-100 uppercase tracking-2 font-medium text-content-1 mt-1 md:mt-2">
                                    {item.position}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
