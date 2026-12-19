'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

let registered = false;

/**
 * Registers the GSAP plugins exactly once, on the client.
 *
 * Never call this at module scope: client components are still pre-rendered on
 * the server, where `window` does not exist.
 */
export function registerGsap(): void {
    if (registered || typeof window === 'undefined') {
        return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);
    gsap.ticker.lagSmoothing(0);
    // Mobile browsers resize the viewport while scrolling (address bar): don't
    // recompute every trigger mid-scroll, it causes visible stutter.
    ScrollTrigger.config({ ignoreMobileResize: true });

    registered = true;
}

export { gsap, ScrollTrigger, SplitText };
