'use client';

import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

import { cn } from '@/lib/cn';
import { gsap, type SplitText, registerGsap } from '@/lib/gsap';
import { splitTextIntoChars } from '@/lib/splitText';
import type { DataAttributes } from '@/lib/types';

export type HoverCharsMaskProps = DataAttributes & {
    text: string;
    className?: string;
    /** Variant from `TextHoverCharsMask.variants`; `md` is slower with a shorter offset. */
    variant?: 'default' | 'md';
    /** Selector of the element that owns the hover state (`data-hover-trigger`). */
    hoverTrigger?: string;
};

const VARIANTS = {
    default: {
        duration: 0.3,
        stagger: 0.003,
        swapMultiplier: 0.3,
        delayOffset: 0.06,
    },
    md: {
        duration: 0.4,
        stagger: 0.01,
        swapMultiplier: 0.2,
        delayOffset: 0.02,
    },
} as const;

/**
 * Port of `modules/TextHoverCharsMask.js`.
 *
 * The heading keeps its own typography; this component renders the mask body and
 * swaps the original characters for the duplicate on hover.
 */
export function HoverCharsMask({
    text,
    className,
    variant = 'default',
    hoverTrigger,
    ...props
}: HoverCharsMaskProps) {
    const rootRef = useRef<HTMLSpanElement>(null);

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const original = root.querySelector<HTMLElement>('.chars-mask-hover__text');
            const duplicate = root.querySelector<HTMLElement>(
                '.chars-mask-hover__text--duplicate',
            );

            if (!original || !duplicate) return;

            const originalSplit = splitTextIntoChars(original);
            const duplicateSplit = splitTextIntoChars(duplicate);

            const originalChars = Array.from(
                original.querySelectorAll<HTMLElement>('.char-inner'),
            );
            const duplicateChars = Array.from(
                duplicate.querySelectorAll<HTMLElement>('.char-inner'),
            );

            const config = VARIANTS[variant];

            gsap.set(duplicateChars, { yPercent: 100, rotateX: '120deg' });

            const timeline = gsap.timeline({ paused: true });

            timeline
                .to(originalChars, {
                    yPercent: -100,
                    rotateX: '120deg',
                    duration: config.duration,
                    ease: 'sine.in',
                    stagger: config.stagger,
                })
                .to(
                    duplicateChars,
                    {
                        yPercent: 0,
                        rotateX: '0deg',
                        duration: config.duration,
                        ease: 'sine.out',
                        stagger: config.stagger,
                    },
                    config.duration * config.swapMultiplier,
                );

            timeline.time(config.delayOffset);

            const hoverElement =
                (hoverTrigger ? root.closest<HTMLElement>(hoverTrigger) : null) ?? root;

            const onMouseEnter = () => {
                timeline.play();
            };

            const onMouseLeave = () => {
                timeline.reverse();
            };

            hoverElement.addEventListener('mouseenter', onMouseEnter);
            hoverElement.addEventListener('mouseleave', onMouseLeave);

            return () => {
                hoverElement.removeEventListener('mouseenter', onMouseEnter);
                hoverElement.removeEventListener('mouseleave', onMouseLeave);

                timeline.kill();

                revertSplit(duplicateSplit);
                revertSplit(originalSplit);
            };
        },
        { scope: rootRef, dependencies: [variant], revertOnUpdate: true },
    );

    return (
        <span
            ref={rootRef}
            className={cn('chars-mask-hover', className)}
            data-module="chars-mask-hover"
            data-hover-trigger={hoverTrigger}
            {...props}
        >
            <span className="chars-mask-hover__text">{text}</span>

            <span
                aria-hidden="true"
                className="chars-mask-hover__text chars-mask-hover__text--duplicate"
            >
                {text}
            </span>
        </span>
    );
}

function revertSplit(split: SplitText) {
    if (split.elements?.[0]?.isConnected) {
        split.revert();
    }
}
