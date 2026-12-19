'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import { usePreloader } from '@/components/providers/PreloaderProvider';
import { gsap, ScrollTrigger, SplitText, registerGsap } from '@/lib/gsap';

const GLOBAL_START = 'top bottom-=160px';

/**
 * The Next page commits a couple of frames before `preloader.reveal()`, so a
 * short lead keeps the reveals from running entirely under the opening curtain.
 * 0.5s also matches the reveal offset of the Astro PJAX transition (1.4s of a
 * 1.85s timeline).
 */
const TRANSITION_REVEAL_DELAY = 0.5;

/**
 * Port of `global/AnimationManager.js`.
 *
 * `[data-anim]` elements are revealed once they enter the viewport; elements
 * inside `[data-anim-container]` wait for the container. Split-text lines are
 * prepared before the triggers, exactly like `prepareAnimations()` does.
 *
 * On a first load the triggers wait for the preloader intro so a slow connection
 * does not reveal content under the curtain. On a client-side transition the
 * new page commits as the curtain starts to lift, so trigger creation gets a
 * short delay.
 */
export function Reveal() {
    const pathname = usePathname();
    const { intro } = usePreloader();
    const previousPathname = useRef<string | null>(null);

    useEffect(() => {
        registerGsap();

        const isRouteChange =
            previousPathname.current !== null && previousPathname.current !== pathname;

        previousPathname.current = pathname;

        const scope = document;
        const splits: SplitText[] = [];
        const triggers: ScrollTrigger[] = [];
        let startDelay: gsap.core.Tween | null = null;
        let cancelled = false;

        const splitTargets = scope.querySelectorAll('[data-anim^="split-text"]');

        splitTargets.forEach((element) => {
            const split = new SplitText(element, {
                type: 'lines',
                aria: 'none',
                linesClass: 'line-inner',
            });

            split.lines.forEach((line) => {
                const wrapper = document.createElement('div');
                wrapper.className = 'line-wrapper overflow-hidden';

                line.parentNode?.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });

            gsap.set(split.lines, { yPercent: 100 });
            splits.push(split);
        });

        const triggerAnimation = (element: Element) => {
            const animation = element.getAttribute('data-anim');

            if (!animation) return;

            const tokens = animation.split(' ');

            if (tokens.includes('split-text')) {
                const delay = tokens.find((token) => token.startsWith('delay-'));
                const seconds = delay ? Number(delay.split('-')[1]) / 10 : 0;

                gsap.to(element.querySelectorAll('.line-inner'), {
                    yPercent: 0,
                    stagger: 0.06,
                    duration: 1,
                    ease: 'power4.out',
                    delay: seconds,
                });

                return;
            }

            element.classList.add('is-animated');
        };

        const start = () => {
            if (cancelled) return;

            const containers = scope.querySelectorAll('[data-anim-container]');

            containers.forEach((container) => {
                const animatedElements = container.querySelectorAll('[data-anim]');

                if (!animatedElements.length) return;

                triggers.push(
                    ScrollTrigger.create({
                        trigger: container,
                        start: GLOBAL_START,
                        once: true,
                        onEnter: () => {
                            animatedElements.forEach((element) => triggerAnimation(element));
                        },
                    }),
                );
            });

            scope.querySelectorAll('[data-anim]').forEach((element) => {
                if (element.closest('[data-anim-container]')) return;

                triggers.push(
                    ScrollTrigger.create({
                        trigger: element,
                        start: GLOBAL_START,
                        once: true,
                        onEnter: () => triggerAnimation(element),
                    }),
                );
            });

            ScrollTrigger.sort();
            ScrollTrigger.refresh();
        };

        void intro.then(() => {
            if (cancelled) return;

            if (isRouteChange) {
                startDelay = gsap.delayedCall(TRANSITION_REVEAL_DELAY, start);
                return;
            }

            start();
        });

        const onLoad = () => ScrollTrigger.refresh();
        window.addEventListener('load', onLoad);

        return () => {
            cancelled = true;

            window.removeEventListener('load', onLoad);

            startDelay?.kill();

            triggers.forEach((trigger) => trigger.kill());

            splits.forEach((split) => {
                if (split.elements?.[0]?.isConnected) {
                    split.revert();
                }
            });
        };
    }, [pathname, intro]);

    return null;
}
