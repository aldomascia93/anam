'use client';

import { useGSAP } from '@gsap/react';
import { useRef, type ReactNode } from 'react';

import { cn } from '@/lib/cn';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';
import type { DataAttributes } from '@/lib/types';

export type StackScrollOptions = {
    initialOffset?: number;
    stackOffset?: number;
    moveOffset?: number;
};

export type StackScrollProps = DataAttributes & {
    className?: string;
    children?: ReactNode;
    options?: StackScrollOptions;
};

/**
 * Stacked cards pinned while scrolling. Port of `layouts/sequences/sequence3`
 * + `modules/scroll/StackScroll.js`.
 *
 * Every direct `[data-content]` child is pinned; the last one stays in flow so
 * the section keeps its height (`pinSpacing: false`).
 */
export function StackScroll({ className, children, options, ...props }: StackScrollProps) {
    const rootRef = useRef<HTMLDivElement>(null);

    const {
        initialOffset = 100,
        stackOffset = 80,
        moveOffset = 140,
    } = options ?? {};

    useGSAP(
        () => {
            registerGsap();

            const root = rootRef.current;

            if (!root) return;

            const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-content]'));

            if (!cards.length) return;

            gsap.set(cards[cards.length - 1], { position: 'relative', zIndex: 5 });

            cards.forEach((card, index) => {
                if (index === cards.length - 1) return;

                const differenceStep = moveOffset / (cards.length - 1);
                const difference = differenceStep * index;
                const endDifference = differenceStep * (cards.length - 1);

                const timeline = gsap.timeline().to(card, {
                    y: -moveOffset + difference,
                    ease: 'none',
                });

                ScrollTrigger.create({
                    animation: timeline,
                    trigger: card,
                    start: `top-=${initialOffset}px top+=${index * stackOffset - difference}px`,
                    endTrigger: cards[cards.length - 1],
                    end: `top top+=${(cards.length - 1) * stackOffset + initialOffset - endDifference}px`,
                    scrub: true,
                    pin: true,
                    pinSpacing: false,
                    invalidateOnRefresh: true,
                });
            });
        },
        {
            scope: rootRef,
            dependencies: [initialOffset, stackOffset, moveOffset],
            revertOnUpdate: true,
        },
    );

    return (
        <div
            ref={rootRef}
            className={cn('overflow-clip', className)}
            data-module="stack-scroll"
            data-stack-scroll
            data-initial-offset={initialOffset}
            data-stack-offset={stackOffset}
            data-move-offset={moveOffset}
            {...props}
        >
            {children}
        </div>
    );
}
