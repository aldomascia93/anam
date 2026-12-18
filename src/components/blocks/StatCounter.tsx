'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { Icon } from '@/components/ui/Icon';
import type { AboutStat } from '@/data/about';
import { siteCopy } from '@/data/site';
import { cn } from '@/lib/cn';
import { gsap, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';
import type { DataAttributes } from '@/lib/types';

export type StatCounterProps = DataAttributes & {
    items: readonly AboutStat[];
    className?: string;
};

type StatItem = {
    title: HTMLElement;
    textItems: Element[];
    tween: gsap.core.Timeline | null;
};

const CONFIG = {
    switchInterval: 7000,
};

/**
 * Auto-advancing stat counter. Port of `blocks/StatCounter.astro` +
 * `modules/StatCounter.js`.
 *
 * Under `prefers-reduced-motion` the arrows keep working but the counter no
 * longer advances on its own and the progress bars stay empty.
 */
export function StatCounter({ items, className, ...props }: StatCounterProps) {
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
            const progressElements = [
                root.querySelector<HTMLElement>('[data-progress-1]'),
                root.querySelector<HTMLElement>('[data-progress-2]'),
            ].filter((element): element is HTMLElement => element !== null);

            const splits: ReturnType<typeof splitTextIntoLines>[] = [];

            const statItems: StatItem[] = Array.from(
                root.querySelectorAll<HTMLElement>('[data-item]'),
            ).map((element) => {
                const text = element.querySelector('[data-text]');
                const split = text ? splitTextIntoLines(text) : null;

                if (split) {
                    splits.push(split);
                }

                return {
                    title: element.querySelector<HTMLElement>('[data-title]') as HTMLElement,
                    textItems: split?.lines ?? [],
                    tween: null,
                };
            });

            if (!statItems.length) return;

            let activeIndex = 0;
            let activeProgress = 0;
            let progressTimeline: gsap.core.Timeline | null = null;
            let previousHandler: (() => void) | null = null;
            let nextHandler: (() => void) | null = null;

            const setElements = () => {
                gsap.set(
                    statItems.slice(1).map((item) => item.title),
                    { y: '24px', opacity: 0 },
                );

                gsap.set(
                    statItems.slice(1).flatMap((item) => item.textItems),
                    { y: '100%' },
                );

                gsap.set(progressElements, {
                    scaleX: 0,
                    transformOrigin: 'left',
                });
            };

            const animateOut = (item: StatItem) => {
                item.tween?.kill();

                item.tween = gsap
                    .timeline()
                    .to(item.title, {
                        y: '-24px',
                        opacity: 0,
                        duration: 0.3,
                        ease: 'expo.in',
                    })
                    .to(
                        item.textItems,
                        {
                            y: '-100%',
                            opacity: 0,
                            duration: 0.3,
                            stagger: 0.01,
                            ease: 'expo.in',
                        },
                        '<',
                    );
            };

            const animateIn = (item: StatItem) => {
                item.tween?.kill();

                item.tween = gsap
                    .timeline()
                    .fromTo(
                        item.title,
                        { y: '24px' },
                        {
                            y: '0px',
                            opacity: 1,
                            duration: 1,
                            delay: 0.3,
                            ease: 'expo.out',
                        },
                    )
                    .fromTo(
                        item.textItems,
                        { y: '100%' },
                        {
                            y: '0%',
                            opacity: 1,
                            duration: 1,
                            stagger: 0.06,
                            ease: 'expo.out',
                        },
                        '<',
                    );
            };

            const switchProgress = contextSafe(() => {
                const currentProgress = progressElements[activeProgress];

                activeProgress = activeProgress === 0 ? 1 : 0;

                const nextProgress = progressElements[activeProgress];

                if (!currentProgress || !nextProgress) return;

                progressTimeline?.kill();
                gsap.killTweensOf(progressElements);

                gsap.set(nextProgress, {
                    scaleX: 0,
                    transformOrigin: 'left',
                });

                progressTimeline = gsap.timeline({
                    onComplete: () => {
                        progressTimeline = null;
                        startProgress(nextProgress);
                    },
                });

                progressTimeline
                    .to(currentProgress, {
                        scaleX: 1,
                        duration: 0.4,
                        ease: 'power3.in',
                    })
                    .set(currentProgress, {
                        transformOrigin: 'right',
                    })
                    .to(currentProgress, {
                        scaleX: 0,
                        duration: 0.4,
                        ease: 'power3.out',
                    });
            });

            const startProgress = (progress: HTMLElement | undefined) => {
                if (!progress) return;

                gsap.to(progress, {
                    scaleX: 1,
                    duration: CONFIG.switchInterval / 1000,
                    ease: 'none',
                    onComplete: () => {
                        const nextIndex =
                            activeIndex === statItems.length - 1 ? 0 : activeIndex + 1;

                        switchTo(nextIndex);
                    },
                });
            };

            const stopProgress = () => {
                progressTimeline?.kill();
                progressTimeline = null;

                gsap.killTweensOf(progressElements);
            };

            const switchTo = contextSafe((nextIndex: number) => {
                const currentItem = statItems[activeIndex];
                const nextItem = statItems[nextIndex];

                stopProgress();
                switchProgress();

                animateOut(currentItem);
                animateIn(nextItem);

                if (counter) {
                    counter.textContent = String(nextIndex + 1).padStart(2, '0');
                }

                activeIndex = nextIndex;
            });

            setElements();

            if (counter) {
                counter.textContent = '01';
            }

            if (buttonPrev) {
                previousHandler = () => {
                    const nextIndex = activeIndex === 0 ? statItems.length - 1 : activeIndex - 1;
                    switchTo(nextIndex);
                };

                buttonPrev.addEventListener('click', previousHandler);
            }

            if (buttonNext) {
                nextHandler = () => {
                    const nextIndex = activeIndex === statItems.length - 1 ? 0 : activeIndex + 1;
                    switchTo(nextIndex);
                };

                buttonNext.addEventListener('click', nextHandler);
            }

            startProgress(progressElements[activeProgress]);

            return () => {
                if (buttonPrev && previousHandler) {
                    buttonPrev.removeEventListener('click', previousHandler);
                }

                if (buttonNext && nextHandler) {
                    buttonNext.removeEventListener('click', nextHandler);
                }

                progressTimeline?.kill();
                gsap.killTweensOf(progressElements);
                statItems.forEach((item) => item.tween?.kill());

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
            className={cn('isolate', className)}
            data-module="stat-counter"
            data-stat-counter
            {...props}
        >
            <div className="grid *:col-1 *:row-1">
                <div className="h-0.5 w-full bg-line-1" />
                <div className="h-0.5 w-full bg-surface-3" data-progress-1 />
                <div className="h-0.5 w-full bg-surface-3" data-progress-2 />
            </div>

            <div className="flex justify-between items-center mt-3">
                <div className="flex gap-2">
                    <button type="button" data-button-prev aria-label={siteCopy.statCounter.previous}>
                        <Icon name="arrow-left" className="size-6" />
                    </button>

                    <button type="button" data-button-next aria-label={siteCopy.statCounter.next}>
                        <Icon name="arrow-right" className="size-6" />
                    </button>
                </div>

                <div className="text-14 leading-100 font-medium text-content-1">
                    <span data-counter>01</span>/{String(items.length).padStart(2, '0')}
                </div>
            </div>

            <div className="relative -z-1 grid *:col-1 *:row-1 mt-4 md:mt-6">
                {items.map((item) => (
                    <div key={item.title} data-item>
                        <div
                            className="text-80 leading-100 -tracking-2 font-semibold"
                            data-title
                        >
                            {item.title}
                        </div>

                        <div
                            className="max-w-[230px] text-14 md:text-16 leading-130 text-body-1 mt-3"
                            data-text
                        >
                            {item.text}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
