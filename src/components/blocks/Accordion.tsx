'use client';

import { useGSAP } from '@gsap/react';
import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { gsap, ScrollTrigger, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoLines } from '@/lib/splitText';
import type { DataAttributes } from '@/lib/types';

export type AccordionItem = {
    trigger: ReactNode;
    content: ReactNode;
};

export type AccordionProps = DataAttributes & {
    items: readonly AccordionItem[];
    className?: string;
    itemClassName?: string;
    triggerClassName?: string;
    /** Extra hooks for the trigger wrapper (`data-hover-tr`, …). */
    triggerProps?: DataAttributes;
    /**
     * `base` animates the panel only (`Faq`).
     * `list` also runs the split-text/image/tags timeline from `AccordionList1`.
     * `list2` runs the related-projects timeline from `AccordionList2`.
     */
    variant?: 'base' | 'list' | 'list2';
    /** Adds `data-anim="slide-up delay-N"` to every item (reference behaviour). */
    animateItems?: boolean;
    /** First delay step; `2` mirrors `delay-${i + 2}` markup. */
    animateDelayStart?: number;
};

const CONFIG = {
    itemsStagger: 0.04,
    multiplier: 1,
    duration: 1,
    ease: 'power4.inOut',
};

/** Port of `modules/Accordion.js` + `AccordionList1` as a single React component. */
export function Accordion({
    items,
    className,
    itemClassName,
    triggerClassName,
    triggerProps,
    variant = 'base',
    animateItems = true,
    animateDelayStart = 1,
    ...props
}: AccordionProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    const toggleRef = useRef<(index: number) => void>(() => {});
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const { contextSafe } = useGSAP({ scope: rootRef });

    // Animation entry point. Defined in an effect so `contextSafe` wraps a
    // callback that legitimately reads the DOM ref.
    useGSAP(
        () => {
            registerGsap();

            if (!rootRef.current) return;

            toggleRef.current = contextSafe((index: number) => {
                const root = rootRef.current;

                if (!root) return;

                const elements = Array.from(
                    root.querySelectorAll<HTMLElement>('[data-accordion-item]'),
                );

                const current = elements.findIndex(
                    (element) => element.dataset.accordionItem === 'open',
                );

                const closeAt = (elementIndex: number) => {
                    const element = elements[elementIndex];

                    if (!element) return;

                    const trigger = element.querySelector<HTMLElement>(
                        '[data-accordion-trigger]',
                    );
                    const content = element.querySelector<HTMLElement>(
                        '[data-accordion-content]',
                    );

                    if (!trigger || !content) return;

                    element.dataset.accordionItem = 'closed';
                    trigger.setAttribute('aria-expanded', 'false');
                    closeItem(element, trigger, content);
                };

                const openAt = (elementIndex: number) => {
                    const element = elements[elementIndex];

                    if (!element) return;

                    const trigger = element.querySelector<HTMLElement>(
                        '[data-accordion-trigger]',
                    );
                    const content = element.querySelector<HTMLElement>(
                        '[data-accordion-content]',
                    );

                    if (!trigger || !content) return;

                    element.dataset.accordionItem = 'open';
                    trigger.setAttribute('aria-expanded', 'true');
                    openItem(element, trigger, content, variant);
                };

                if (index === -1) {
                    if (current !== -1) {
                        closeAt(current);
                    }

                    setOpenIndex(null);
                    return;
                }

                if (current === index) {
                    closeAt(index);
                    setOpenIndex(null);
                    return;
                }

                if (current !== -1) {
                    closeAt(current);
                }

                openAt(index);
                setOpenIndex(index);
            });
        },
        { scope: rootRef, dependencies: [variant], revertOnUpdate: true },
    );

    // Split the list content once, after mount, exactly like `AccordionList1`.
    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root || variant === 'base') return;

            const splits: SplitText[] = [];

            root.querySelectorAll<HTMLElement>('[data-title], [data-text], [data-caption]').forEach(
                (element) => {
                    splits.push(splitTextIntoLines(element));
                },
            );

            return () => {
                splits.forEach((split) => {
                    if (split.elements?.[0]?.isConnected) {
                        split.revert();
                    }
                });
            };
        },
        { scope: rootRef, dependencies: [variant], revertOnUpdate: true },
    );

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;

        event.preventDefault();
        toggleRef.current(index);
    };

    return (
        <div
            ref={rootRef}
            className={cn(className)}
            data-accordion="single"
            onClick={(event) => {
                if ((event.target as Element).closest('[data-close]')) {
                    toggleRef.current(-1);
                }
            }}
            {...props}
        >
            {items.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                    <div
                        key={index}
                        className={itemClassName}
                        data-accordion-item={isOpen ? 'open' : 'closed'}
                        data-anim={animateItems ? `slide-up delay-${index + animateDelayStart}` : undefined}
                    >
                        <div
                            className={triggerClassName}
                            data-cursor=""
                            data-accordion-trigger
                            role="button"
                            tabIndex={0}
                            aria-expanded={isOpen}
                            {...triggerProps}
                            onClick={() => toggleRef.current(index)}
                            onKeyDown={(event) => onKeyDown(event, index)}
                        >
                            {item.trigger}
                        </div>

                        <div data-accordion-content>
                            <div>{item.content}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function refreshScrollTrigger() {
    requestAnimationFrame(() => ScrollTrigger.refresh());
}

function openItem(
    item: HTMLElement,
    trigger: HTMLElement,
    content: HTMLElement,
    variant: 'base' | 'list' | 'list2',
) {
    const timeline = gsap
        .timeline({ onComplete: refreshScrollTrigger })
        .fromTo(
            content,
            { gridTemplateRows: '0fr' },
            { gridTemplateRows: '1fr', duration: CONFIG.duration, ease: CONFIG.ease },
        )
        .fromTo(
            trigger,
            { gridTemplateRows: '1fr' },
            { gridTemplateRows: '0fr', duration: CONFIG.duration, ease: CONFIG.ease },
            '<',
        );

    if (variant === 'list') {
        addListTimeline(timeline, item);
    } else if (variant === 'list2') {
        addList2Timeline(timeline, item);
    }
}

function closeItem(item: HTMLElement, trigger: HTMLElement, content: HTMLElement) {
    gsap.timeline({ onComplete: refreshScrollTrigger })
        .to(content, {
            gridTemplateRows: '0fr',
            duration: CONFIG.duration,
            ease: CONFIG.ease,
        })
        .to(
            trigger,
            {
                gridTemplateRows: '1fr',
                duration: CONFIG.duration,
                ease: CONFIG.ease,
            },
            '<',
        );
}

/** Extra timeline from `AccordionList1.open()`. */
function addListTimeline(timeline: gsap.core.Timeline, item: HTMLElement) {
    const close = item.querySelector<HTMLElement>('[data-close]');
    const tags = item.querySelector<HTMLElement>('[data-tags]');
    const image = item.querySelector<HTMLElement>('[data-image-wrap]');

    const titleItems = item.querySelectorAll('[data-title] .line-inner');
    const textItems = item.querySelectorAll('[data-text] .line-inner');
    const captionItems = item.querySelectorAll('[data-caption] .line-inner');

    const offset = (count: number, multiplier: number) =>
        count * CONFIG.itemsStagger + CONFIG.itemsStagger * multiplier;

    if (!titleItems.length && !textItems.length && !captionItems.length && !image) return;

    if (image) {
        timeline.fromTo(
            image,
            { clipPath: 'inset(50% round 24px)' },
            {
                clipPath: 'inset(0% round 24px)',
                duration: 1,
                ease: 'expo.out',
            },
            '<+=0.4',
        );
    }

    if (close) {
        timeline.fromTo(
            close,
            { y: '12px', opacity: 0 },
            { y: '0px', opacity: 1, duration: 0.8, ease: 'power4.out' },
            '<+=0.1',
        );
    }

    timeline
        .fromTo(
            titleItems,
            { y: '100%' },
            {
                y: '0%',
                duration: 0.8,
                stagger: CONFIG.itemsStagger,
                ease: 'power4.out',
            },
            '<+=0.05',
        )
        .fromTo(
            textItems,
            { y: '100%' },
            {
                y: '0%',
                duration: 0.8,
                stagger: CONFIG.itemsStagger,
                ease: 'power4.out',
            },
            `<+=${offset(titleItems.length, CONFIG.multiplier)}`,
        )
        .fromTo(
            captionItems,
            { y: '100%' },
            {
                y: '0%',
                duration: 0.8,
                stagger: CONFIG.itemsStagger,
                ease: 'power4.out',
            },
            `<+=${offset(textItems.length, CONFIG.multiplier)}`,
        );

    if (tags) {
        timeline.fromTo(
            tags,
            { y: '12px', opacity: 0 },
            { y: '0px', opacity: 1, duration: 0.8, ease: 'power4.out' },
            `<+=${offset(captionItems.length, CONFIG.multiplier)}`,
        );
    }
}

/** Extra timeline from `AccordionList2.open()`. */
function addList2Timeline(timeline: gsap.core.Timeline, item: HTMLElement) {
    const titleItems = item.querySelectorAll('[data-title] .line-inner');
    const textItems = item.querySelectorAll('[data-text] .line-inner');
    const projects = item.querySelector<HTMLElement>('[data-projects]');
    const captionItems = item.querySelectorAll('[data-caption] .line-inner');
    const tags = item.querySelector<HTMLElement>('[data-tags]');

    const stagger = 0.06;

    const offset = (count: number) => count * stagger + stagger;

    const animEl = [
        { y: '12px', opacity: 0 },
        { y: '0px', opacity: 1, duration: 0.8, ease: 'power4.out' },
    ] as const;

    timeline
        .fromTo(
            titleItems,
            { y: '100%' },
            { y: '0%', duration: 0.8, stagger, ease: 'power4.out' },
            '<+=0.5',
        )
        .fromTo(
            textItems,
            { y: '100%' },
            { y: '0%', duration: 0.8, stagger, ease: 'power4.out' },
            `<+=${offset(titleItems.length)}`,
        )
        .fromTo(projects, animEl[0], animEl[1], `<+=${offset(textItems.length)}`)
        .fromTo(
            captionItems,
            { y: '100%' },
            { y: '0%', duration: 0.8, stagger, ease: 'power4.out' },
            0.5 + offset(textItems.length),
        );

    if (tags) {
        timeline.fromTo(tags, animEl[0], animEl[1], `<+=${offset(captionItems.length)}`);
    }
}
