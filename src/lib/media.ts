'use client';

/** Port of `plinth-html/src/js/global/media.js`. */
export function responsive<T>(
    values: Record<string, T | undefined>,
    conditions: Record<string, boolean>,
): T | undefined {
    const active = Object.keys(conditions)
        .reverse()
        .find((key) => conditions[key] && values[key] !== undefined);

    return values[active ?? 'base'];
}

/** Breakpoints in px, mirroring `src/styles/theme/layout.css`. */
export const breakpoints = {
    base: 0,
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1640,
} as const;

export type Breakpoint = keyof typeof breakpoints;

/** Client-only: reads the current viewport conditions for `responsive()`. */
export function mediaConditions(): Record<Breakpoint, boolean> {
    if (typeof window === 'undefined') {
        return { base: true, sm: false, md: false, lg: false, xl: false, '2xl': false };
    }

    return {
        base: true,
        sm: window.matchMedia(`(min-width: ${breakpoints.sm}px)`).matches,
        md: window.matchMedia(`(min-width: ${breakpoints.md}px)`).matches,
        lg: window.matchMedia(`(min-width: ${breakpoints.lg}px)`).matches,
        xl: window.matchMedia(`(min-width: ${breakpoints.xl}px)`).matches,
        '2xl': window.matchMedia(`(min-width: ${breakpoints['2xl']}px)`).matches,
    };
}

/** Port of the `App.media` strings used by `gsap.matchMedia()`. */
export function gsapMedia() {
    return {
        base: '(min-width: 0rem)',
        sm: `(min-width: ${breakpoints.sm / 16}rem)`,
        md: `(min-width: ${breakpoints.md / 16}rem)`,
        lg: `(min-width: ${breakpoints.lg / 16}rem)`,
        xl: `(min-width: ${breakpoints.xl / 16}rem)`,
    };
}
