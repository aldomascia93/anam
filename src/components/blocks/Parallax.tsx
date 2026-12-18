'use client';

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';

import { initParallax } from '@/lib/animations';
import { cn } from '@/lib/cn';
import type { DataAttributes } from '@/lib/types';

export type ParallaxProps = DataAttributes &
    Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
        children?: ReactNode;
        /** Parallax strength; mirrors `data-parallax` in the reference. */
        factor?: number;
    };

/**
 * Parallax wrapper. The Astro version activated `modules/Parallax.js` through
 * `data-module="parallax"`; in React the behaviour is bound to the element ref.
 */
export function Parallax({ children, className, factor = 0.4, ...props }: ParallaxProps) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        return initParallax(element, { parallax: factor });
    }, [factor]);

    return (
        <div
            ref={ref}
            className={cn(className)}
            data-module="parallax"
            data-parallax={String(factor)}
            {...props}
        >
            {children}
        </div>
    );
}
