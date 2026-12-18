'use client';

import { useEffect, useRef, type HTMLAttributes, type RefObject, type ReactNode } from 'react';

import { initSectionScrollShift } from '@/lib/animations';
import type { DataAttributes } from '@/lib/types';

export type SectionShiftProps = DataAttributes &
    Omit<HTMLAttributes<HTMLElement>, 'children'> & {
        children?: ReactNode;
        /** The reference uses `<div>` on `home-6` and `<section>` elsewhere. */
        as?: 'section' | 'div';
    };

/**
 * Section with the `section-shift` scroll behaviour.
 *
 * The Astro version activated modules via `data-module="section-shift"`; in
 * React the behaviour is bound to the element's ref instead.
 */
export function SectionShift({ children, as = 'section', ...props }: SectionShiftProps) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = ref.current;

        if (!element) return;

        return initSectionScrollShift(element);
    }, []);

    const Tag = as;

    return (
        <Tag ref={ref as RefObject<HTMLDivElement>} data-module="section-shift" data-section-shift {...props}>
            {children}
        </Tag>
    );
}
