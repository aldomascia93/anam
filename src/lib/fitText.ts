'use client';

import { useLayoutEffect, type RefObject } from 'react';

import { breakpoints } from './media';

/** Port of `plinth-html/src/js/modules/FitText.js`. */
const FIT_MAX_LINES = {
    base: 2,
    sm: 1,
} as const;

function maxLinesForViewport(): number {
    if (typeof window !== 'undefined' && window.matchMedia(`(min-width: ${breakpoints.sm}px)`).matches) {
        return FIT_MAX_LINES.sm;
    }

    return FIT_MAX_LINES.base;
}

function fit(element: HTMLElement, parent: HTMLElement, maxLines: number) {
    let min = 20;
    let max = 400;

    while (max - min > 0.5) {
        const size = (min + max) / 2;

        element.style.fontSize = `${size}px`;

        const range = document.createRange();
        range.selectNodeContents(element);

        const textWidth = range.getBoundingClientRect().width;
        const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
        const lines = Math.round(element.offsetHeight / lineHeight);

        if (textWidth > parent.clientWidth || lines > maxLines) {
            max = size;
        } else {
            min = size;
        }
    }

    const size = ((min + max) / 2) * 0.97;
    const vw = (size / window.innerWidth) * 100;

    element.style.fontSize = `${vw}vw`;
}

/**
 * Fits the referenced text to its parent width. The reference only re-fits when
 * the responsive line limit changes, not on every resize.
 */
export function useFitText(ref: RefObject<HTMLElement | null>) {
    useLayoutEffect(() => {
        const element = ref.current;
        const parent = element?.parentElement;

        if (!element || !parent) return;

        let maxLines = maxLinesForViewport();

        const apply = () => fit(element, parent, maxLines);

        apply();

        const onResize = () => {
            const next = maxLinesForViewport();

            if (next === maxLines) return;

            maxLines = next;
            apply();
        };

        window.addEventListener('resize', onResize);

        return () => window.removeEventListener('resize', onResize);
    }, [ref]);
}
